param(
  [Parameter(Mandatory = $true)]
  [string]$Url,

  [string]$ExpectedText = "Market Catalyst Calendar",
  [int]$Attempts = 30,
  [int]$DelaySeconds = 10
)

$ErrorActionPreference = "Stop"

for ($i = 1; $i -le $Attempts; $i++) {
  try {
    $response = Invoke-WebRequest -UseBasicParsing -Uri $Url -TimeoutSec 20
    if ($response.StatusCode -eq 200 -and $response.Content -like "*$ExpectedText*") {
      Write-Host "Verified live site: $Url"
      exit 0
    }
    Write-Host "Attempt $i/$Attempts reached the site, but the app text was not visible yet."
  } catch {
    Write-Host "Attempt $i/$Attempts waiting for site: $($_.Exception.Message)"
  }

  if ($i -lt $Attempts) {
    Start-Sleep -Seconds $DelaySeconds
  }
}

throw "Could not verify the deployed site at $Url."
