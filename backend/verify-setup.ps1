# MCP Server Setup Verification Script

Write-Host "=== MCP File Search Server Verification ===" -ForegroundColor Cyan
Write-Host ""

# Check if dist folder exists
$distPath = "E:\ressl assignment\backend\dist"
if (Test-Path $distPath) {
    Write-Host "✓ dist folder exists" -ForegroundColor Green
    
    # Check if index.js exists
    $indexPath = "$distPath\index.js"
    if (Test-Path $indexPath) {
        Write-Host "✓ index.js exists" -ForegroundColor Green
    } else {
        Write-Host "✗ index.js NOT found - Run 'npm run build' first!" -ForegroundColor Red
    }
} else {
    Write-Host "✗ dist folder NOT found - Run 'npm run build' first!" -ForegroundColor Red
}

Write-Host ""

# Check Claude config
$configPath = "$env:APPDATA\Claude\claude_desktop_config.json"
Write-Host "Checking Claude Desktop config..." -ForegroundColor Cyan

if (Test-Path $configPath) {
    Write-Host "✓ Config file exists at: $configPath" -ForegroundColor Green
    Write-Host ""
    Write-Host "Current config content:" -ForegroundColor Yellow
    Get-Content $configPath | Write-Host
} else {
    Write-Host "✗ Config file NOT found at: $configPath" -ForegroundColor Red
    Write-Host "Create the file with the provided JSON configuration" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== Next Steps ===" -ForegroundColor Cyan
Write-Host "1. Make sure you've run 'npm run build' in the backend folder"
Write-Host "2. Save the updated config to: $configPath"
Write-Host "3. COMPLETELY close Claude Desktop (check Task Manager)"
Write-Host "4. Restart Claude Desktop"
Write-Host "5. In Claude, ask: 'What tools do you have access to?'"
