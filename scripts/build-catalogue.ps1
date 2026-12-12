# Rebuilds public/selmex-catalogue.pdf from the /catalogue page.
# 1) start the site:  npm run dev   (or npm run build; npm start)
# 2) run:             powershell -ExecutionPolicy Bypass -File scripts\build-catalogue.ps1
param([string]$Url = "http://localhost:3000/catalogue")

$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root "public\selmex-catalogue.pdf"
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw "Microsoft Edge not found" }

$profile = Join-Path $env:TEMP "selmex-catalogue-edge"
& $edge --headless=new --disable-gpu --no-first-run --no-pdf-header-footer --user-data-dir="$profile" `
  --virtual-time-budget=20000 --run-all-compositor-stages-before-draw --print-to-pdf="$out" $Url | Out-Null
Start-Sleep -Seconds 2
if (Test-Path $out) { "Saved $out  ($([math]::Round((Get-Item $out).Length / 1MB, 2)) MB)" } else { throw "PDF was not created" }
