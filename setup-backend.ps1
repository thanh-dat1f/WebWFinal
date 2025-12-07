# ===================================================================
# WarriorPlus Affiliate Backend - Complete Code Generator
# ===================================================================
# This script generates ALL entities, DTOs, services, controllers, 
# and configuration files for the backend API
# ===================================================================

Write-Host "=" * 70 -ForegroundColor Cyan
Write-Host " WarriorPlus Affiliate Backend - Complete Setup" -ForegroundColor Yellow
Write-Host "=" * 70 -ForegroundColor Cyan
Write-Host ""

# Ensure all directories exist
$directories = @(
    ".\Models\Entities",
    ".\Models\Enums",
    ".\Models\DTOs",
    ".\Models\DTOs\Products",
    ".\Models\DTOs\Blog",
    ".\Models\DTOs\Bonus",
    ".\Models\DTOs\Auth",
    ".\Models\DTOs\Subscribers",
    ".\Models\DTOs\Tracking",
    ".\Data",
    ".\Data\Configurations",
    ".\Services",
    ".\Services\Interfaces",
    ".\Controllers",
    ".\Controllers\Admin",
    ".\Middleware"
)

Write-Host "Creating directory structure..." -ForegroundColor Green
foreach ($dir in $directories) {
    if (!(Test-Path $dir)) {
        New-Item -Path $dir -ItemType Directory -Force | Out-Null
        Write-Host "  ✓ Created: $dir" -ForegroundColor Gray
    }
}
Write-Host ""

Write-Host "Generating code files..." -ForegroundColor Green
Write-Host ""

# This script will be followed by additional scripts that create each type of file
# Due to character limits, the actual file generation will be done via additional 
# PowerShell scripts that will be created and executed

Write-Host "=" * 70 -ForegroundColor Cyan
Write-Host " Directory structure created successfully!" -ForegroundColor Green
Write-Host " Next: Run generate-entities.ps1 to create all entity files" -Fore ForegroundColor Yellow
Write-Host "=" * 70 -ForegroundColor Cyan
