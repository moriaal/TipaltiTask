# Refresh PATH in current PowerShell session
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "PATH refreshed! Now you can use npm commands." -ForegroundColor Green
Write-Host "`nTry running: npm run test:ui" -ForegroundColor Cyan

