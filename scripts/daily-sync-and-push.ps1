# PC-Craft 일일 1회 자동 시세 동기화 & 배포 스크립트 (Windows 작업 스케줄러 전용)
# - 오늘 날짜(KST)로 이미 동기화가 완료되었으면 0.1초 만에 자동 종료 (하루 최대 1회만 실행)
# - PC 부팅(로그인) 시 조용히 백그라운드에서 40초간 실행되어 GitHub -> Vercel Production까지 자동 반영

$ErrorActionPreference = "Stop"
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

try {
  # 로컬에 작업 중인 미커밋 파일이 있으면 충돌 방지를 위해 건너뜀
  $dirty = git status --porcelain | Where-Object { $_ -notmatch "data/live-prices\.json$" }
  if ($dirty) {
    Write-Log "SKIP: 작업 중인 로컬 변경 파일이 감지되어 안전을 위해 자동 푸시를 건너뜁니다."
    exit 0
  }

  git pull --rebase origin main 2>&1 | Out-Null
  node scripts/sync-prices.mjs 2>&1 | Out-Null
  if ($LASTEXITCODE -ne 0) {
    Write-Log "ERROR: sync-prices.mjs 종료 코드 $LASTEXITCODE"
    exit $LASTEXITCODE
  }

  $changed = git status --porcelain data/live-prices.json
  if (-not $changed) {
    Write-Log "DONE: 변경 사항 없음"
    exit 0
  }

  $nowKst = (Get-Date).ToString("yyyy-MM-dd HH:mm")
  git add data/live-prices.json
  git commit -m "chore: [일일 자동화] 국내 최저가·제품명 1:1 갱신 (KST $nowKst)" 2>&1 | Out-Null
  git push origin main 2>&1 | Out-Null

  Write-Log "SUCCESS: $nowKst 동기화 및 Vercel 자동 배포 트리거 완료!"
} catch {
  Write-Log "ERROR: $($_.Exception.Message)"
  exit 1
}
