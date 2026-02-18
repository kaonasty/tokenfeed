$env:Path = "C:\Program Files\nodejs;" + $env:Path
Write-Host "Starting Tokenfeed..." -ForegroundColor Cyan
npm run dev
