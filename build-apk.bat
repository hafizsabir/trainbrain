@echo off
echo.
echo ========================================
echo   TrainBrain APK Builder
echo ========================================
echo.
echo This will build your APK and download it to your Downloads folder.
echo.
echo Step 1: Building APK (10-20 minutes)
echo When prompted to generate a keystore, type 'y' and press Enter
echo.
npx eas-cli build --platform android --profile preview
echo.

if %ERRORLEVEL% NEQ 0 (
    echo Build failed. Please check the errors above.
    pause
    exit /b 1
)

echo.
echo Step 2: Getting download URL...
timeout /t 10 /nobreak >nul
npx eas-cli build:list --platform android --limit 1 --json > build-info.json
echo.

echo Step 3: Downloading APK...
echo Please check the build-info.json file for the download URL
echo Or visit: https://expo.dev
echo.
echo Once you have the download URL, you can download the APK manually
echo and save it to your Downloads folder.
echo.
pause

