param(
  [Parameter(Mandatory = $true)]
  [string]$Output
)

$ErrorActionPreference = 'Stop'
$film = 'ai-agent-sandbox-breakouts-2026-12-05'
$before = @(gh run list --workflow render.yml --limit 10 --json databaseId | ConvertFrom-Json | ForEach-Object { $_.databaseId })

gh workflow run render.yml -f "film=$film" -f 'shards=20'

$runId = $null
for ($attempt = 0; $attempt -lt 60 -and -not $runId; $attempt++) {
  Start-Sleep -Seconds 2
  $runs = gh run list --workflow render.yml --event workflow_dispatch --limit 10 --json databaseId,createdAt,status | ConvertFrom-Json
  $run = $runs | Where-Object { $_.databaseId -notin $before } | Sort-Object createdAt -Descending | Select-Object -First 1
  if ($run) { $runId = $run.databaseId }
}
if (-not $runId) { throw 'The GitHub render run did not appear.' }

Write-Host "GitHub render run: $runId"
gh run watch $runId --exit-status

$outPath = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $Output))
$outDir = [System.IO.Path]::GetDirectoryName($outPath)
[System.IO.Directory]::CreateDirectory($outDir) | Out-Null
$download = Join-Path $outDir 'github-artifact'
if (Test-Path -LiteralPath $download) {
  $resolved = (Resolve-Path -LiteralPath $download).Path
  if (-not $resolved.StartsWith($outDir, [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Unsafe artifact cleanup target.' }
  [System.IO.Directory]::Delete($resolved, $true)
}

gh run download $runId -n "$film-final" -D $download
$master = Get-ChildItem -LiteralPath $download -Recurse -Filter '*.mp4' | Select-Object -First 1
if (-not $master) { throw 'The final MP4 was not present in the GitHub artifact.' }
[System.IO.File]::Copy($master.FullName, $outPath, $true)
Write-Host "Final master copied to $outPath"
