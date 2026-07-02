$ErrorActionPreference = "Stop"

$RepoName = "market-events-calendar"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Set-Location $RepoDir

Write-Host "Checking GitHub login..."
gh auth status

$Owner = gh api user --jq ".login"
$FullRepo = "$Owner/$RepoName"
$RepoUrl = "https://github.com/$FullRepo"
$RawIndexUrl = "https://raw.githubusercontent.com/$FullRepo/main/index.html"

Write-Host "Using GitHub account: $Owner"
Write-Host "Target repo: $FullRepo"

Write-Host "Trusting this local repo folder for Git..."
git config --global --add safe.directory $RepoDir

Write-Host "Preparing local branch..."
git branch -M main

Write-Host "Committing local changes, if any..."
git add .
$changes = git status --porcelain
if ($changes) {
  git commit -m "Prepare public deployment"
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
} else {
  Write-Host "Creating public GitHub repo: $FullRepo"
  gh repo create $FullRepo --public
}

Write-Host "Connecting local repo to GitHub..."
git remote remove origin 2>$null
git remote add origin "$RepoUrl.git"

Write-Host "Pushing code..."
git push -u origin main

Write-Host "Making sure repo is public..."
gh repo edit $FullRepo --visibility public --accept-visibility-change-consequences --description "Market Catalyst Calendar for trading-relevant macro, Fed, earnings, and technical/mechanics dates."

Write-Host "Verifying GitHub can read the uploaded app..."
$verified = $false
for ($i = 1; $i -le 12; $i++) {
  try {
    $response = Invoke-WebRequest -UseBasicParsing -Uri $RawIndexUrl -TimeoutSec 20
    if ($response.StatusCode -eq 200 -and $response.Content -like "*Market Catalyst Calendar*") {
      $verified = $true
      break
    }
  } catch {
    Write-Host "Attempt $i/12 waiting for GitHub repo visibility: $($_.Exception.Message)"
  }
  Start-Sleep -Seconds 5
}

if (-not $verified) {
  throw "GitHub repo was not verified. Open $RepoUrl and check whether the repo exists and is public."
}

Write-Host ""
Write-Host "Verified public GitHub repo:"
Write-Host $RepoUrl
Write-Host ""
Write-Host "Now use Render with this repo URL:"
Write-Host "https://render.com/deploy?repo=$RepoUrl"
