# Script to build APK and download to Downloads folder
$ErrorActionPreference = "Stop"

Write-Host "🚀 Starting APK build process..." -ForegroundColor Green

# Get Downloads folder path
$downloadsPath = [Environment]::GetFolderPath("UserProfile") + "\Downloads"
Write-Host "📁 Downloads folder: $downloadsPath" -ForegroundColor Cyan

# Check if logged in
Write-Host "`n🔐 Checking Expo login status..." -ForegroundColor Yellow
$loginCheck = npx eas-cli whoami 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Not logged in. Please login first:" -ForegroundColor Yellow
    Write-Host "   Run: npx eas-cli login" -ForegroundColor White
    Write-Host "`n   Or I can start the build which will prompt for login..." -ForegroundColor White
    Write-Host "`n🔄 Starting build (will prompt for login if needed)..." -ForegroundColor Yellow
} else {
    Write-Host "✅ Already logged in!" -ForegroundColor Green
    Write-Host "🔄 Starting build..." -ForegroundColor Yellow
}

# Start the build
Write-Host "`n⏳ Building APK (this may take 10-20 minutes)..." -ForegroundColor Yellow
Write-Host "   You can monitor progress in the Expo dashboard" -ForegroundColor Gray

npx eas-cli build --platform android --profile preview --non-interactive

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ Build completed successfully!" -ForegroundColor Green
    
    # Get the build URL from the output
    Write-Host "`n📥 To download the APK:" -ForegroundColor Cyan
    Write-Host "   1. Check the build URL shown above" -ForegroundColor White
    Write-Host "   2. Or run: npx eas-cli build:list --platform android --limit 1" -ForegroundColor White
    Write-Host "   3. Download the APK and save it to: $downloadsPath" -ForegroundColor White
} else {
    Write-Host "`n❌ Build failed. Please check the error messages above." -ForegroundColor Red
}

