# Olujumi: install, build, check, then open the app on this computer.
# It does NOT use Git or GitHub unless you add -Push.
# Stops at the first problem. Nothing outside this folder is touched, and nothing is ever deleted.
param(
  [string]$Repo = "https://github.com/Olexweb01-coder/Olujumi-ecosystem.git",
  [string]$Message = "Olujumi preview",
  [switch]$Push,
  [switch]$NoOpen
)
$ErrorActionPreference = "Continue"
Set-Location -LiteralPath $PSScriptRoot
$onWindows = $env:OS -eq "Windows_NT"
$npm = if ($onWindows) { "npm.cmd" } else { "npm" }
$env:NEXT_TELEMETRY_DISABLED = "1"

function Say($t) { Write-Host ""; Write-Host "== $t" -ForegroundColor Cyan }
function Stop-Here($t) {
  Write-Host ""
  Write-Host "STOPPED: $t" -ForegroundColor Red
  Write-Host "Nothing was pushed. Copy the red and white text above and send it to Claude." -ForegroundColor Yellow
  exit 1
}
function Has($name) { return [bool](Get-Command $name -ErrorAction SilentlyContinue) }

Say "1 of 3  Looking at this computer (changes nothing)"
if (-not (Test-Path -LiteralPath "package.json") -or -not (Test-Path -LiteralPath "settings.ts")) { Stop-Here "This is not the Olujumi project folder." }
if (-not (Has "node")) { Stop-Here "Node.js is not installed. Get the LTS version from https://nodejs.org and run this again." }
if (-not (Has $npm)) { Stop-Here "npm was not found. Reinstall Node.js from https://nodejs.org." }
if ($Push -and -not (Has "git")) { Stop-Here "Git is not installed. Get it from https://git-scm.com and run this again." }
$v = [version]((node --version).Trim().TrimStart("v").Split("-")[0])
if ($v -lt [version]"20.9.0") { Stop-Here "Node.js $v is too old. Install the LTS version from https://nodejs.org." }
if ($Push -and -not (Test-Path -LiteralPath ".git")) {
  $outer = git rev-parse --show-toplevel 2>$null
  if ($LASTEXITCODE -eq 0 -and $outer) { Stop-Here "This folder is inside another Git project: $outer. Move it out first so the two do not mix." }
}
Write-Host "Folder: $PSScriptRoot"
Write-Host "Node $v is ready."

Say "2 of 3  Installing the packages (a few minutes the first time)"
& $npm ci --no-fund --no-audit
if ($LASTEXITCODE -ne 0) { Stop-Here "The packages did not install. Check your internet, then run this again." }

Say "3 of 3  Building and checking every file"
& $npm run check
if ($LASTEXITCODE -ne 0) { Stop-Here "The check found a problem, so nothing was saved or pushed." }

if ($Push) {
Say "Saving to Git"
if (-not (Test-Path -LiteralPath ".git")) {
  git init --quiet
  if ($LASTEXITCODE -ne 0) { Stop-Here "Git could not start here." }
  git symbolic-ref HEAD refs/heads/main
}
if (-not (git config user.email)) { Stop-Here "Git does not know your name yet. Run: git config --global user.name 'Your Name'   then: git config --global user.email 'you@example.com'" }
git add --all
if ($LASTEXITCODE -ne 0) { Stop-Here "Git could not add the files." }
$staged = @(git --no-pager diff --cached --name-only)
$secret = @($staged | Where-Object { $_ -match '(^|/)\.env($|\.)' -and $_ -notmatch '\.env\.example$' })
if ($secret.Count -gt 0) { Stop-Here "A private .env file was about to be saved: $($secret -join ', ')" }
if ($staged.Count -gt 0) {
  git commit --quiet -m $Message
  if ($LASTEXITCODE -ne 0) { Stop-Here "Git could not save the changes." }
  Write-Host "Saved $($staged.Count) files."
} else { Write-Host "Nothing new to save." }

Say "Pushing to GitHub"
  $current = git remote get-url origin 2>$null
  if ($LASTEXITCODE -ne 0) { git remote add origin $Repo; $current = $Repo }
  if ($current -ne $Repo) { Stop-Here "This folder already points to another repository: $current" }
  $remote = @(git ls-remote --heads origin)
  if ($LASTEXITCODE -ne 0) { Stop-Here "GitHub did not answer. Check your internet and that you are signed in to GitHub in Git or VS Code. Your work is saved on this computer, so just run this again." }
  if ($remote -match "refs/heads/main$") {
    git fetch --quiet origin main
    git merge-base --is-ancestor origin/main HEAD
    if ($LASTEXITCODE -ne 0) { Stop-Here "GitHub has changes that are not on this computer. I did not overwrite them." }
  }
  git push --quiet -u origin HEAD:main
  if ($LASTEXITCODE -ne 0) { Stop-Here "The push did not go through. Your work is saved on this computer, so sign in to GitHub and run this again." }
  Write-Host "Pushed to $Repo"
}

Write-Host ""
Write-Host "DONE. Everything passed." -ForegroundColor Green
if (-not $Push) { Write-Host "Nothing was sent to GitHub." }
if (-not $NoOpen) {
  $busy = @([System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners() | ForEach-Object { $_.Port })
  $port = 3000
  while ($busy -contains $port) { $port++ }
  Write-Host "Opening http://localhost:$port   (press Ctrl+C here to stop it)"
  if ($onWindows) { Start-Job -ArgumentList $port { param($p) Start-Sleep 4; Start-Process "http://localhost:$p" } | Out-Null }
  & $npm run start -- -p $port
}
