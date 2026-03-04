# Rebuild Database Script
# This script rebuilds the database with updated schema and 30 dummy applications

Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Rebuilding Job Portal Database" -ForegroundColor Cyan
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""

# Database configuration
$DB_NAME = "hiring_portal"
$DB_USER = "root"
$DB_HOST = "localhost"

# Check if MySQL client is available
$mysqlCommand = Get-Command mysql -ErrorAction SilentlyContinue
if (-not $mysqlCommand) {
    Write-Host "ERROR: MySQL client not found in PATH" -ForegroundColor Red
    Write-Host "Please ensure MySQL is installed and added to PATH" -ForegroundColor Yellow
    exit 1
}

# Get MySQL password
Write-Host "Enter MySQL root password:" -ForegroundColor Yellow
$securePassword = Read-Host -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
$DB_PASSWORD = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

Write-Host ""
Write-Host "Step 1: Dropping existing database (if exists)..." -ForegroundColor Yellow
$dropQuery = "DROP DATABASE IF EXISTS $DB_NAME;"
echo $dropQuery | mysql -u$DB_USER -p$DB_PASSWORD -h$DB_HOST 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Database dropped successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to drop database" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 2: Creating database and schema..." -ForegroundColor Yellow
mysql -u$DB_USER -p$DB_PASSWORD -h$DB_HOST < "hiring-portal-backend/database/schema.sql" 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Schema created successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to create schema" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 3: Importing seed data (30 applications)..." -ForegroundColor Yellow
mysql -u$DB_USER -p$DB_PASSWORD -h$DB_HOST $DB_NAME < "hiring-portal-backend/database/seed_data.sql" 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Seed data imported successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to import seed data" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 4: Verifying data..." -ForegroundColor Yellow
$countQuery = "USE $DB_NAME; SELECT COUNT(*) as count FROM job_applications;"
$result = echo $countQuery | mysql -u$DB_USER -p$DB_PASSWORD -h$DB_HOST -N 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Total applications in database: $result" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to verify data" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host "Database rebuild completed successfully!" -ForegroundColor Green
Write-Host "===========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Database Details:" -ForegroundColor Yellow
Write-Host "  - Database Name: $DB_NAME"
Write-Host "  - Applications: 30 dummy records"
Write-Host "  - Admin User: admin@company.com / admin123"
Write-Host ""
