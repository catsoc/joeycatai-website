$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$templatePath = Join-Path $repoRoot 'mcp\servers.template.json'
$syncScriptPath = Join-Path $repoRoot 'scripts\mcp-sync.mjs'
$manageScriptPath = Join-Path $repoRoot 'scripts\mcp-manage.mjs'

$userMcpRoot = Join-Path $HOME '.mcp'
$userSourcePath = Join-Path $userMcpRoot 'servers.json'
$userInternalSyncModulePath = Join-Path $userMcpRoot 'mcp-sync.mjs'
$userSyncScriptPath = Join-Path $userMcpRoot 'sync.mjs'
$userManageScriptPath = Join-Path $userMcpRoot 'manage.mjs'
$userSyncWrapperPath = Join-Path $userMcpRoot 'sync.ps1'
$userCheckWrapperPath = Join-Path $userMcpRoot 'check.ps1'
$userManageWrapperPath = Join-Path $userMcpRoot 'mcp.ps1'
$codexConfigPath = Join-Path $HOME '.codex\config.toml'
$claudeConfigPath = Join-Path $HOME '.claude.json'
$codexAgentsPath = Join-Path $HOME '.codex\AGENTS.md'
$claudeHomePath = Join-Path $HOME '.claude\CLAUDE.md'
$mcpReadmePath = Join-Path $HOME '.mcp\README.md'

New-Item -ItemType Directory -Path $userMcpRoot -Force | Out-Null
Copy-Item -LiteralPath $syncScriptPath -Destination $userSyncScriptPath -Force
Copy-Item -LiteralPath $syncScriptPath -Destination $userInternalSyncModulePath -Force
Copy-Item -LiteralPath $manageScriptPath -Destination $userManageScriptPath -Force

if (-not (Test-Path $userSourcePath)) {
  Copy-Item -LiteralPath $templatePath -Destination $userSourcePath
}

$wrapper = @(
  '$ErrorActionPreference = ''Stop'''
  ('$scriptPath = Join-Path $PSScriptRoot ''sync.mjs''')
  'node $scriptPath @args'
) -join [Environment]::NewLine

Set-Content -LiteralPath $userSyncWrapperPath -Value $wrapper -Encoding UTF8

$checkWrapper = @(
  '$ErrorActionPreference = ''Stop'''
  ('$scriptPath = Join-Path $PSScriptRoot ''sync.mjs''')
  ('$sourcePath = Join-Path $PSScriptRoot ''servers.json''')
  ('node $scriptPath --check --source $sourcePath --codex-config (Join-Path $HOME ''.codex\config.toml'') --claude-config (Join-Path $HOME ''.claude.json'') --platform win32')
) -join [Environment]::NewLine

Set-Content -LiteralPath $userCheckWrapperPath -Value $checkWrapper -Encoding UTF8

$manageWrapper = @(
  '$ErrorActionPreference = ''Stop'''
  ('$scriptPath = Join-Path $PSScriptRoot ''manage.mjs''')
  ('$sourcePath = Join-Path $PSScriptRoot ''servers.json''')
  ('$backupDir = Join-Path $PSScriptRoot ''backups''')
  ('node $scriptPath @args --source $sourcePath --backup-dir $backupDir --codex-config (Join-Path $HOME ''.codex\config.toml'') --claude-config (Join-Path $HOME ''.claude.json'') --platform win32')
) -join [Environment]::NewLine

Set-Content -LiteralPath $userManageWrapperPath -Value $manageWrapper -Encoding UTF8

node $userSyncScriptPath `
  --source $userSourcePath `
  --codex-config $codexConfigPath `
  --claude-config $claudeConfigPath `
  --platform win32

node (Join-Path $repoRoot 'scripts\mcp-guidance.mjs') `
  --repo-claude (Join-Path $repoRoot 'CLAUDE.md') `
  --codex-agents $codexAgentsPath `
  --claude-home $claudeHomePath `
  --mcp-readme $mcpReadmePath `
  --home $HOME
