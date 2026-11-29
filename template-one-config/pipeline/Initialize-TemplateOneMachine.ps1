[CmdletBinding()]
param(
    [string]$WorkspaceRoot = (Split-Path -Parent $PSScriptRoot),
    [switch]$InstallSkill
)

$ErrorActionPreference = 'Stop'

$workspace = [System.IO.Path]::GetFullPath($WorkspaceRoot).TrimEnd('\')
$canonicalSkill = Join-Path $workspace 'project-skills\template-one-video-production'
$installedSkill = Join-Path $env:USERPROFILE '.codex\skills\template-one-video-production'
$geminiSecret = Join-Path $env:USERPROFILE '.codex\secrets\gemini-video-tts.dpapi'
$youtubeAuth = Join-Path $env:APPDATA 'AveroVideoPipeline\YouTube'
$youtubeClient = Join-Path $youtubeAuth 'client_secret.json'
$youtubeToken = Join-Path $youtubeAuth 'token.json'

if (-not (Test-Path -LiteralPath (Join-Path $workspace 'AGENTS.md'))) {
    throw "Template One workspace validation failed: AGENTS.md is missing under $workspace"
}
if (-not (Test-Path -LiteralPath (Join-Path $canonicalSkill 'SKILL.md'))) {
    throw "Canonical Template One skill is missing: $canonicalSkill"
}

if ($InstallSkill) {
    $skillRoot = Split-Path -Parent $installedSkill
    New-Item -ItemType Directory -Force -Path $skillRoot | Out-Null
    if (Test-Path -LiteralPath $installedSkill) {
        Remove-Item -LiteralPath $installedSkill -Recurse -Force
    }
    Copy-Item -LiteralPath $canonicalSkill -Destination $installedSkill -Recurse -Force
}

$ghCommand = Get-Command gh -ErrorAction SilentlyContinue
$ghAuthenticated = $false
if ($ghCommand) {
    & $ghCommand.Source auth status --hostname github.com 2>$null | Out-Null
    $ghAuthenticated = $LASTEXITCODE -eq 0
}

$checks = [ordered]@{
    workspace = $workspace
    canonical_skill_present = Test-Path -LiteralPath (Join-Path $canonicalSkill 'SKILL.md')
    installed_skill_present = Test-Path -LiteralPath (Join-Path $installedSkill 'SKILL.md')
    gemini_tts_secret_present = Test-Path -LiteralPath $geminiSecret
    youtube_client_present = Test-Path -LiteralPath $youtubeClient
    youtube_token_present = Test-Path -LiteralPath $youtubeToken
    github_cli_present = [bool]$ghCommand
    github_authenticated = $ghAuthenticated
    colab_optional = $true
}

$checks['ready_for_default_template_one'] =
    $checks.canonical_skill_present -and
    $checks.installed_skill_present -and
    $checks.gemini_tts_secret_present -and
    $checks.youtube_client_present -and
    $checks.youtube_token_present -and
    $checks.github_authenticated

$checks | ConvertTo-Json -Depth 4
