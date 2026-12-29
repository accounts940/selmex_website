# Rebuilds the test report PDFs in public/test-reports from /catalogue/test-report/<product>.
# 1) start the site:  npm run dev
# 2) run:             powershell -ExecutionPolicy Bypass -File scripts\build-test-reports.ps1
#    only some:       ... -Only masking-tape,spacer-tape
param([string]$Site = "http://localhost:3000", [string[]]$Only = @())

$root = Split-Path $PSScriptRoot -Parent
$dir = Join-Path $root "public\test-reports"
New-Item -ItemType Directory -Force $dir | Out-Null
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw "Microsoft Edge not found" }

$data = [IO.File]::ReadAllText((Join-Path $root "lib\testReports.ts"))
# products, then the single tapes (file: "...")
$slugs = [regex]::Matches($data, '(?m)^  "([a-z0-9-]+)": \[|\bfile: "([a-z0-9-]+)"') | ForEach-Object { $_.Groups[1].Value + $_.Groups[2].Value } | Select-Object -Unique
if ($Only.Count) { $list = $Only -split ","; $slugs = $slugs | Where-Object { $list -contains $_ } }

# data sheets from the maker (sheet: true) get another file name, as in testReportPdf()
$sheets = [regex]::Matches($data, '(?m)^  "([a-z0-9-]+)": \[\s+\{\s+id: "[^"]+",\s+sheet: true|sheet: true,\s+short: "[^"]+",\s+file: "([a-z0-9-]+)"') | ForEach-Object { $_.Groups[1].Value + $_.Groups[2].Value }

$profileDir = Join-Path $env:TEMP "selmex-reports-edge"
foreach ($s in $slugs) {
  $url = "$Site/catalogue/test-report/$s"
  Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 60 | Out-Null   # page is ready before printing
  $kind = if ($sheets -contains $s) { "data-sheet" } else { "test-report" }
  $out = Join-Path $dir "selmex-$s-$kind.pdf"
  if (Test-Path $out) { Remove-Item $out -Confirm:$false }
  $a = "--headless=new --disable-gpu --no-first-run --no-pdf-header-footer --user-data-dir=`"$profileDir`" --virtual-time-budget=12000 --run-all-compositor-stages-before-draw --print-to-pdf=`"$out`" $url"
  Start-Process $edge $a -Wait -WindowStyle Hidden
  if (Test-Path $out) { "{0}  {1} KB" -f (Split-Path $out -Leaf), [math]::Round((Get-Item $out).Length / 1KB) } else { throw "PDF was not created: $s" }
}
