# Job Portal - Start Backend and Frontend Servers
# This script starts both backend (Spring Boot) and frontend (Vite) servers

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  JOB PORTAL - Starting Servers" -ForegroundColor Cyan  
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MySQL is running
Write-Host "[1/4] Checking MySQL connection..." -ForegroundColor Yellow
try {
    $mysqlTest = & mysql -u root -pLavan@167 -e "SELECT 1;" 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ MySQL is running" -ForegroundColor Green
    } else {
        Write-Host "✗ MySQL is not accessible. Please start MySQL server first!" -ForegroundColor Red
        Write-Host "  Connection string: localhost:3306" -ForegroundColor Yellow
        Write-Host "  Database: job_portal" -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Host "✗ MySQL check failed. Please ensure MySQL is installed and running." -ForegroundColor Red
    exit 1
}
Write-Host ""

# Stop any existing Java processes
Write-Host "[2/4] Cleaning up existing Java processes..." -ForegroundColor Yellow
Stop-Process -Name "java" -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "✓ Cleanup complete" -ForegroundColor Green
Write-Host ""

# Start Backend Server
Write-Host "[3/4] Starting Spring Boot Backend on port 8083..." -ForegroundColor Yellow
Write-Host "  Location: hiring-portal-backend/" -ForegroundColor Gray
Write-Host "  Command: mvn spring-boot:run" -ForegroundColor Gray
Write-Host ""

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\hiring-portal-backend'; Write-Host 'Starting Backend Server...' -ForegroundColor Cyan; mvn spring-boot:run"

Write-Host "✓ Backend server starting in new window..." -ForegroundColor Green
Write-Host "  Please wait 30-60 seconds for backend to fully start" -ForegroundColor Yellow
Write-Host ""

# Wait for backend to start
Write-Host "  Waiting for backend to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 15

$backendReady = $false
$maxRetries = 10
$retryCount = 0

while (-not $backendReady -and $retryCount -lt $maxRetries) {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:8083/swagger-ui.html" -Method GET -TimeoutSec 2 -UseBasicParsing -ErrorAction SilentlyContinue
        if ($response.StatusCode -eq 200) {
            $backendReady = $true
        }
    } catch {
        $retryCount++
        Write-Host "  Attempt $retryCount/$maxRetries - Backend not ready yet..." -ForegroundColor Gray
        Start-Sleep -Seconds 3
    }
}

if ($backendReady) {
    Write-Host "✓ Backend is ready!" -ForegroundColor Green
} else {
    Write-Host "⚠ Backend may still be starting. Please check the backend window." -ForegroundColor Yellow
}
Write-Host ""

# Start Frontend Server
Write-Host "[4/4] Starting Vite Frontend on port 3004..." -ForegroundColor Yellow
Write-Host "  Location: job-portal-app/" -ForegroundColor Gray
Write-Host "  Command: npm run dev" -ForegroundColor Gray
Write-Host ""

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\job-portal-app'; Write-Host 'Starting Frontend Server...' -ForegroundColor Cyan; npm run dev"

Write-Host "✓ Frontend server starting in new window..." -ForegroundColor Green
Write-Host ""

# Summary
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SERVERS STARTED SUCCESSFULLY!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend (Spring Boot):" -ForegroundColor White
Write-Host "  URL: http://localhost:8083" -ForegroundColor Cyan
Write-Host "  API Docs: http://localhost:8083/swagger-ui.html" -ForegroundColor Cyan
Write-Host "  Status: Check backend console window" -ForegroundColor Gray
Write-Host ""
Write-Host "Frontend (React + Vite):" -ForegroundColor White
Write-Host "  URL: http://localhost:3004" -ForegroundColor Cyan
Write-Host "  Status: Check frontend console window" -ForegroundColor Gray
Write-Host ""
Write-Host "Default Admin Credentials:" -ForegroundColor White
Write-Host "  Email: admin@jobportal.com" -ForegroundColor Cyan
Write-Host "  Password: password123" -ForegroundColor Cyan
Write-Host ""
Write-Host "Database:" -ForegroundColor White
Write-Host "  MySQL: job_portal" -ForegroundColor Cyan
Write-Host "  Auto-seeded with sample data" -ForegroundColor Gray
Write-Host ""
Write-Host "Press Ctrl+C to stop this script (servers will continue running)" -ForegroundColor Yellow
Write-Host "To stop servers: Close their console windows or use Ctrl+C in each" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan

# Keep script running
try {
    while ($true) {
        Start-Sleep -Seconds 60
    }
} catch {
    Write-Host "Script terminated" -ForegroundColor Gray
}
