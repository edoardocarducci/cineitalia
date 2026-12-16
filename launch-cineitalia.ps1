param(
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$projectDir = 'C:\Users\edoar\github\torino-cinema'
$url = 'http://localhost:4173'
$healthUrl = 'http://127.0.0.1:4173/api/palinsesto'

function Test-ServerReady {
  try {
    $resp = Invoke-WebRequest -Uri $healthUrl -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
    return ($resp.StatusCode -eq 200)
  } catch {
    return $false
  }
}

if (-not (Test-ServerReady)) {
  $nodeExe = 'C:\Program Files\nodejs\node.exe'
  if (-not (Test-Path $nodeExe)) {
    $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
    if ($nodeCmd) {
      $nodeExe = $nodeCmd.Source
    }
  }
  if (-not $nodeExe -or -not (Test-Path $nodeExe)) {
    throw 'Node.js non trovato nel sistema.'
  }

  $outLog = Join-Path $env:TEMP 'cineitalia-server.out.log'
  $errLog = Join-Path $env:TEMP 'cineitalia-server.err.log'

  Start-Process -FilePath $nodeExe `
    -ArgumentList 'server.mjs' `
    -WorkingDirectory $projectDir `
    -WindowStyle Hidden `
    -RedirectStandardOutput $outLog `
    -RedirectStandardError $errLog | Out-Null

  $ready = $false
  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Milliseconds 250
    if (Test-ServerReady) {
      $ready = $true
      break
    }
  }

  if (-not $ready) {
    throw "Il server CineItalia non ha risposto su $healthUrl entro 10 secondi."
  }
}

if (-not $NoBrowser) {
  $browserCandidates = @(
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Google\Chrome\Application\chrome.exe'
  )
  $browser = $browserCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($browser) {
    Start-Process -FilePath $browser -ArgumentList "--app=$url" | Out-Null
  } else {
    Start-Process -FilePath $url | Out-Null
  }
}
