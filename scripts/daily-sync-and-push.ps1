# PC-Craft 일일 다나와 제품명·최저가 1:1 자동 동기화 및 배포 스크립트
# - Windows 작업 스케줄러에 하루 1회 등록하거나 수동으로 실행하면
#   최신 다나와 제품명과 최저가를 수집해 GitHub -> Vercel Production까지 자동 반영합니다.

$ErrorActionPreference = "Stop"
$RepoPath = "c:\AIproject\Sample\pc-craft"
Set-Location $RepoPath

Write-Host "[1/4] 원격 저장소 최신화 (git pull --rebase)..." -ForegroundColor Cyan
git pull --rebase origin main

Write-Host "[2/4] 다나와 105개 항목(부품·완본체·노트북) 제품명·최저가 동기화 실행..." -ForegroundColor Cyan
node scripts/sync-prices.mjs
if ($LASTEXITCODE -ne 0) {
  Write-Host "동기화 실패 (exit code: $LASTEXITCODE)" -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host "[3/4] 변경 사항 확인 및 커밋..." -ForegroundColor Cyan
$status = git status --porcelain data/live-prices.json
if (-not $status) {
  Write-Host "변경된 내용이 없어 커밋을 생략합니다." -ForegroundColor Yellow
  exit 0
}

$nowKst = (Get-Date).ToString("yyyy-MM-dd HH:mm")
git add data/live-prices.json
git commit -m "chore: [일일 동기화] 다나와 제품명·최저가 1:1 갱신 (KST $nowKst)"

Write-Host "[4/4] GitHub 푸시 (Vercel 자동 배포 트리거)..." -ForegroundColor Cyan
git push origin main

Write-Host "완료! 약 1분 뒤 https://pccraft.kr 에 오늘자 다나와 최저가가 자동 반영됩니다." -ForegroundColor Green
