$ErrorActionPreference = "Stop"

$RepoName = "market-events-calendar"
$Owner = "luckyzfy"
$FullRepo = "$Owner/$RepoName"
$RepoUrl = "https://github.com/$FullRepo"
$RenderDeployUrl = "https://render.com/deploy?repo=$RepoUrl"
$ExpectedRenderUrl = "https://market-catalyst-calendar.onrender.com"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Set-Location $RepoDir

Write-Host "Checking GitHub login..."
gh auth status

Write-Host "Trusting this local repo folder for Git..."
git config --global --add safe.directory $RepoDir

Write-Host "Preparing local branch..."
git branch -M main

Write-Host "Committing local changes, if any..."
git add .
$changes = git status --porcelain
if ($changes) {
  git commit -m "Add Render static site config"
} else {
  Write-Host "No local changes to commit."
}

$repoExists = $false
try {
  gh repo view $FullRepo *> $null
  $repoExists = $true
} catch {
  $repoExists = $false
}

if ($repoExists) {
  Write-Host "GitHub repo exists: $FullRepo"
  git remote remove origin 2>$null
  git remote add origin "$RepoUrl.git"
  git push -u origin main
} else {
  Write-Host "Creating public GitHub repo: $FullRepo"
  gh repo create $FullRepo --public --source . --remote origin --push
}

Write-Host "Making sure the repo is public for Render..."
gh repo edit $FullRepo --visibility public --accept-visibility-change-consequences --description "Market Catalyst Calendar for trading-relevant macro, Fed, earnings, and technical/mechanics dates."

Write-Host ""
Write-Host "Opening Render deploy page..."
Write-Host $RenderDeployUrl
Start-Process $RenderDeployUrl

Write-Host ""
Write-Host "On Render, approve the Blueprint deploy. The service name should be market-catalyst-calendar."
Write-Host "After Render says the deploy is live, verify it with:"
Write-Host "powershell -ExecutionPolicy Bypass -File `"$RepoDir\\verify-site.ps1`" -Url `"$ExpectedRenderUrl`""
