param(
    [Parameter(Mandatory = $true)]
    [string]$File,

    [Parameter(Mandatory = $false)]
    [string]$InputFile
)

$ErrorActionPreference = "Stop"

# Verify g++ is available
$gpp = Get-Command g++ -ErrorAction SilentlyContinue
if (-not $gpp) {
    Write-Host "ERROR: 'g++' was not found in PATH." -ForegroundColor Red
    Write-Host "Please install g++ using the instructions in: cpp\SETUP.md" -ForegroundColor Yellow
    Write-Host "Quick command: winget install -e --id BrechtSanders.WinLibs.POSIX.UCRT" -ForegroundColor Cyan
    exit 1
}

if (-not (Test-Path -LiteralPath $File)) {
    Write-Host "ERROR: Source file not found: $File" -ForegroundColor Red
    exit 1
}

$resolvedFile = (Resolve-Path -LiteralPath $File).Path
$dir = Split-Path -Parent $resolvedFile
$baseName = [System.IO.Path]::GetFileNameWithoutExtension($resolvedFile)
$exePath = Join-Path $dir ($baseName + ".exe")

Write-Host "Compiling $resolvedFile ..." -ForegroundColor Cyan
& g++ -std=c++20 -O2 -Wall -Wextra -DLOCAL $resolvedFile -o $exePath
if ($LASTEXITCODE -ne 0) {
    Write-Host "Compilation failed (exit code $LASTEXITCODE)." -ForegroundColor Red
    exit $LASTEXITCODE
}

# Resolve input file: explicit -InputFile, or input.txt in the same folder if present
$resolvedInput = $null
if ($InputFile) {
    if (-not (Test-Path -LiteralPath $InputFile)) {
        Write-Host "ERROR: Input file not found: $InputFile" -ForegroundColor Red
        exit 1
    }
    $resolvedInput = (Resolve-Path -LiteralPath $InputFile).Path
} else {
    $defaultInput = Join-Path $dir "input.txt"
    if (Test-Path -LiteralPath $defaultInput) {
        $resolvedInput = $defaultInput
    }
}

Write-Host "Running $exePath ..." -ForegroundColor Green
$sw = [System.Diagnostics.Stopwatch]::StartNew()

if ($resolvedInput) {
    Write-Host "Using input: $resolvedInput" -ForegroundColor DarkGray
    Get-Content -LiteralPath $resolvedInput -Raw | & $exePath
} else {
    & $exePath
}

$runExit = $LASTEXITCODE
$sw.Stop()

Write-Host ""
Write-Host ("Finished with exit code {0} in {1:N2} ms" -f $runExit, $sw.Elapsed.TotalMilliseconds) -ForegroundColor DarkCyan
exit $runExit
