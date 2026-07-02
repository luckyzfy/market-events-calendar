$ErrorActionPreference = "Stop"

$RepoName = "market-events-calendar"
$Owner = "luckyzfy"
$FullRepo = "$Owner/$RepoName"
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
  git commit -m "Improve calendar event entry"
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
  git remote add origin "https://github.com/$FullRepo.git"
  git push -u origin main
} else {
  Write-Host "Creating private GitHub repo: $FullRepo"
  gh repo create $FullRepo --private --source . --remote origin --push
}

Write-Host ""
Write-Host "Done: https://github.com/$FullRepo"
