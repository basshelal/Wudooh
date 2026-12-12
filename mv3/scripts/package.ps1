$ErrorActionPreference = 'Stop'
$workspacePath = Split-Path $PSScriptRoot -Parent
$extensionPath = Join-Path $workspacePath 'extension'
$releasePath = Join-Path $workspacePath 'releases'
New-Item -ItemType Directory -Force $releasePath | Out-Null
Copy-Item (Join-Path $workspacePath 'LICENSE') (Join-Path $extensionPath 'LICENSE')
$manifest = Get-Content (Join-Path $extensionPath 'manifest.json') -Raw | ConvertFrom-Json
$zipPath = Join-Path $releasePath "wudooh-renewed-$($manifest.version).zip"
Compress-Archive -Path (Join-Path $extensionPath '*') -DestinationPath $zipPath -Force
$sha256 = [System.Security.Cryptography.SHA256]::Create()
try {
    $hash = [BitConverter]::ToString($sha256.ComputeHash([IO.File]::ReadAllBytes($zipPath))).Replace('-', '').ToLowerInvariant()
    Write-Output "$hash  $zipPath"
} finally { $sha256.Dispose() }
