$ErrorActionPreference = "Stop"

$RepoName = "market-events-calendar"
$Owner = "luckyzfy"
$FullRepo = "$Owner/$RepoName"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PagesUrl = "https://$Owner.github.io/$RepoName/"
$PagesBodyPath = Join-Path $env:TEMP "market-calendar-pages.json"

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
  Write-Host "Creating public GitHub repo: $FullRepo"
  gh repo create $FullRepo --public --source . --remote origin --push
}

Write-Host "Making sure the repo is public..."
gh repo edit $FullRepo --visibility public --accept-visibility-change-consequences --description "Market Catalyst Calendar for trading-relevant macro, Fed, earnings, and technical/mechanics dates." --homepage $PagesUrl

Write-Host "Publishing static site to gh-pages branch..."
git push -f origin main:gh-pages

Write-Host "Configuring GitHub Pages from gh-pages branch..."
$pagesExists = $false
try {
  gh api "repos/$FullRepo/pages" *> $null
  $pagesExists = $true
} catch {
  $pagesExists = $false
}

$pagesBody = @{
  source = @{
    branch = "gh-pages"
    path = "/"
  }
} | ConvertTo-Json -Depth 4
Set-Content -Path $PagesBodyPath -Value $pagesBody -Encoding UTF8

if ($pagesExists) {
  try {
    gh api --method PUT "repos/$FullRepo/pages" --input $PagesBodyPath *> $null
  } catch {
    Write-Host "Pages already exists; continuing with the current Pages setting."
  }
} else {
  gh api --method POST "repos/$FullRepo/pages" --input $PagesBodyPath *> $null
}

Write-Host "Checking GitHub Pages status..."
gh api "repos/$FullRepo/pages"

Write-Host ""
Write-Host "Repo: https://github.com/$FullRepo"
Write-Host "Site: $PagesUrl"
Write-Host "The site can take a minute or two to appear after GitHub publishes the gh-pages branch."
