# PC-Craft 일일 1회 자동 시세 동기화 & 배포 스크립트 (Windows 작업 스케줄러 전용)
# - 매일 오전 9:00 기준 (PC가 꺼져 있었으면 켠 직후 자동 실행, 오늘 이미 갱신했으면 즉시 종료)
# - Windows PowerShell 5.1에서 git stderr 진행 메시지가 예외로 오인되지 않도록 cmd.exe 경유 + $LASTEXITCODE 검증 적용

$ErrorActionPreference = "Continue"
$RepoPath = "c:\AIproject\Sample\pc-craft"
$LogDir = Join-Path $RepoPath ".sync-logs"
$LogFile = Join-Path $LogDir "daily-sync.log"

if (-not (Test-Path $LogDir)) {
  New-Item -ItemType Directory -Path $LogDir | Out-Null
}

function Write-Log($msg) {
  $ts = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
  Add-Content -Path $LogFile -Value "[$ts] $msg" -Encoding UTF8
}

function Invoke-Native($command) {
  $output = cmd.exe /c "$command 2>&1"
  return @{
    ExitCode = $LASTEXITCODE
    Output   = ($output -join " | ")
  }
}

Set-Location $RepoPath
$today = (Get-Date).ToString("yyyy-MM-dd")
$livePricesFile = Join-Path $RepoPath "data\live-prices.json"

# 1. 오늘 이미 동기화 완료되었는지 먼저 확인 (중복 실행 방지)
if (Test-Path $livePricesFile) {
  try {
    $json = Get-Content $livePricesFile -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($json.lastSyncedAt -and $json.lastSyncedAt.StartsWith($today)) {
      Write-Log "SKIP: 오늘($today) 이미 시세 동기화가 완료되어 있습니다 ($($json.lastSyncedAt))."
      exit 0
    }
  } catch {
    Write-Log "WARN: live-prices.json 파싱 실패 -> 동기화 계속 진행"
  }
}

# 2. 부팅 직후 네트워크 연결 안정화 대기 (최대 30초)
$netReady = $false
for ($i = 0; $i -lt 6; $i++) {
  if (Test-Connection -ComputerName "github.com" -Count 1 -Quiet -ErrorAction SilentlyContinue) {
    $netReady = $true
    break
  }
  Start-Sleep -Seconds 5
}
if (-not $netReady) {
  Write-Log "SKIP: 네트워크 미연결 상태로 이번 회차를 건너뜁니다."
  exit 0
}

Write-Log "START: 일일 1회 시세·제품명 동기화 시작 ($today)"

# 로컬에 작업 중인 미커밋 파일이 있으면 충돌 방지를 위해 건너뜀
$dirty = git status --porcelain | Where-Object { $_ -notmatch "data/live-prices\.json$" }
if ($dirty) {
  Write-Log "SKIP: 작업 중인 로컬 변경 파일이 감지되어 안전을 위해 자동 푸시를 건너뜁니다."
  exit 0
}

$pullRes = Invoke-Native "git pull --rebase origin main"
if ($pullRes.ExitCode -ne 0) {
  Write-Log "ERROR: git pull 실패 (code=$($pullRes.ExitCode)): $($pullRes.Output)"
  exit 1
}

$syncRes = Invoke-Native "node scripts/sync-prices.mjs"
if ($syncRes.ExitCode -ne 0) {
  Write-Log "ERROR: sync-prices.mjs 실패 (code=$($syncRes.ExitCode))"
  exit $syncRes.ExitCode
}

$changed = git status --porcelain data/live-prices.json
if (-not $changed) {
  Write-Log "DONE: 변경 사항 없음"
  exit 0
}

$nowKst = (Get-Date).ToString("yyyy-MM-dd HH:mm")
$addRes = Invoke-Native "git add data/live-prices.json"
if ($addRes.ExitCode -ne 0) {
  Write-Log "ERROR: git add 실패 (code=$($addRes.ExitCode))"
  exit 1
}

$commitRes = Invoke-Native "git commit -m `"chore: [일일 자동화] 국내 최저가·제품명 1:1 갱신 (KST $nowKst)`""
if ($commitRes.ExitCode -ne 0) {
  Write-Log "ERROR: git commit 실패 (code=$($commitRes.ExitCode)): $($commitRes.Output)"
  exit 1
}

$pushRes = Invoke-Native "git push origin main"
if ($pushRes.ExitCode -ne 0) {
  Write-Log "ERROR: git push 실패 (code=$($pushRes.ExitCode)): $($pushRes.Output)"
  exit 1
}

Write-Log "SUCCESS: $nowKst 동기화 및 Vercel 자동 배포 트리거 완료!"
exit 0
