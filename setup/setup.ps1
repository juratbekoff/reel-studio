# reel-studio setup for Windows. Safe to run again. Installs everything inside this folder (.runtime\),
# needs no admin rights and changes nothing else on the computer.
$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
Set-Location (Join-Path $PSScriptRoot "..")
$Root = (Get-Location).Path
$RT = Join-Path $Root ".runtime"
New-Item -ItemType Directory -Force -Path (Join-Path $RT "bin") | Out-Null
function Say($m) { Write-Host "`n> $m" }

# 1. Node 22.19+
$needNode = $true
if (Test-Path (Join-Path $RT "node\node.exe")) { $needNode = $false }
elseif (Get-Command node -ErrorAction SilentlyContinue) {
  & node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)'
  if ($LASTEXITCODE -eq 0) { $needNode = $false }
}
if ($needNode) {
  Say "Installing Node 22 into the studio folder"
  $arch = if ([Environment]::Is64BitOperatingSystem) { if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "arm64" } else { "x64" } } else { "x86" }
  $sums = (Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt").Content
  $file = ([regex]::Match($sums, "node-v22[0-9.]*-win-$arch\.zip")).Value
  $zip = Join-Path $RT "node.zip"
  Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/latest-v22.x/$file" -OutFile $zip
  Expand-Archive $zip -DestinationPath $RT -Force
  Remove-Item $zip
  Move-Item (Join-Path $RT ($file -replace "\.zip$","")) (Join-Path $RT "node")
}
if (Test-Path (Join-Path $RT "node\node.exe")) { $env:Path = (Join-Path $RT "node") + ";" + $env:Path }
$env:Path = (Join-Path $RT "bin") + ";" + $env:Path
Say ("Node " + (& node -v))

# 2. Engine and, if missing, a private ffmpeg
Say "Installing the video engine"
Push-Location studio; & npm install --no-fund --no-audit --loglevel=error; Pop-Location
& node studio/tools/setup-runtime.mjs

# 3. HyperFrames skills for Claude
& node studio/tools/install-skills.mjs

# 4. ElevenLabs key (pop-up window; the key never goes into the chat)
& node studio/tools/check.mjs --key-only *> $null
if ($LASTEXITCODE -ne 0) { Say "Asking for the ElevenLabs key"; & powershell -NoProfile -ExecutionPolicy Bypass -File setup/ask-key.ps1 }

# 5. Final check
& node studio/tools/check.mjs
