# Script to build APK and download to Downloads folder
$ErrorActionPreference = "Continue"
$downloadsPath = [Environment]::GetFolderPath("UserProfile") + "\Downloads"

Write-Host "`n🚀 TrainBrain APK Builder" -ForegroundColor Green
Write-Host ("=" * 50) -ForegroundColor Green
Write-Host "📁 APK will be saved to: $downloadsPath" -ForegroundColor Cyan
Write-Host ""

# Step 1: Build the APK
Write-Host "Step 1: Building APK (this takes 10-20 minutes)..." -ForegroundColor Yellow
Write-Host "   Building on Expo servers..." -ForegroundColor Gray
Write-Host "   You can monitor progress at: https://expo.dev" -ForegroundColor Gray
Write-Host ""

# Build the APK
npx eas-cli build --platform android --profile preview

if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ Build failed!" -ForegroundColor Red
    Write-Host "   Please check the error messages above." -ForegroundColor Yellow
    exit 1
}

Write-Host "`n✅ Build completed successfully!" -ForegroundColor Green

# Step 2: Get build info and download
Write-Host "`nStep 2: Finding download URL..." -ForegroundColor Yellow
Start-Sleep -Seconds 10  # Wait a bit for build to be registered

# Get the latest build
$buildListJson = npx eas-cli build:list --platform android --limit 1 --json 2>&1
$buildList = $buildListJson | ConvertFrom-Json

$downloadUrl = $null
$buildId = $null

if ($buildList -and $buildList.Count -gt 0) {
    $latestBuild = $buildList[0]
    $buildId = $latestBuild.id
    $downloadUrl = $latestBuild.artifacts.buildUrl
}

# Step 3: Download
if ($downloadUrl) {
    Write-Host "`nStep 3: Downloading APK to Downloads folder..." -ForegroundColor Yellow
    Write-Host "📥 Download URL: $downloadUrl" -ForegroundColor Cyan
    
    $apkFileName = if ($buildId) { "trainbrain-$buildId.apk" } else { "trainbrain-$(Get-Date -Format 'yyyyMMdd-HHmmss').apk" }
    $apkPath = Join-Path $downloadsPath $apkFileName
    
    try {
        Write-Host "   Downloading..." -ForegroundColor Gray
        Invoke-WebRequest -Uri $downloadUrl -OutFile $apkPath -UseBasicParsing
        $fileSize = [math]::Round((Get-Item $apkPath).Length / 1MB, 2)
        Write-Host "`n✅ APK downloaded successfully!" -ForegroundColor Green
        Write-Host "📱 File location: $apkPath" -ForegroundColor Cyan
        Write-Host "📦 File size: $fileSize MB" -ForegroundColor Cyan
        Write-Host "`n🎉 Your APK is ready to install on your Android phone!" -ForegroundColor Green
        Write-Host "`n💡 To install on your phone:" -ForegroundColor Yellow
        Write-Host "   1. Transfer the APK file to your phone (USB, email, or cloud)" -ForegroundColor White
        Write-Host "   2. Enable 'Install from Unknown Sources' in Android Settings" -ForegroundColor White
        Write-Host "   3. Open the APK file and tap Install" -ForegroundColor White
    } catch {
        Write-Host "`n❌ Download failed: $_" -ForegroundColor Red
        Write-Host "   Please download manually from: $downloadUrl" -ForegroundColor Yellow
        Write-Host "   Or check your builds at: https://expo.dev" -ForegroundColor Yellow
    }
} else {
    Write-Host "`n⚠️  Build completed but download URL not available yet." -ForegroundColor Yellow
    Write-Host "   Please check your builds at: https://expo.dev" -ForegroundColor Cyan
    Write-Host "   The APK will be available there once the build finishes processing." -ForegroundColor Gray
}

