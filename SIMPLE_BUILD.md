# Simple APK Build Instructions

Since the automated script has some interactive prompts, here's the simplest way to build your APK:

## Option 1: Run the Batch File (Easiest)

1. Double-click `build-apk.bat` in Windows Explorer
2. When prompted to create EAS project, type `y` and press Enter
3. Wait for the build to complete (10-20 minutes)
4. Copy the download URL from the output
5. Download the APK and save it to your Downloads folder

## Option 2: Manual Commands

Run these commands one by one in PowerShell:

```powershell
# 1. Configure EAS project (type 'y' when prompted)
npx eas-cli init

# 2. Build the APK
npx eas-cli build --platform android --profile preview

# 3. After build completes, get the download URL
npx eas-cli build:list --platform android --limit 1

# 4. Download the APK (replace URL with the one from step 3)
# The URL will be shown in the build output
```

## After Build Completes:

1. **Get Download URL**: The build output will show a URL like:
   `https://expo.dev/artifacts/eas/...`

2. **Download APK**: 
   - Open the URL in your browser
   - Download the APK file
   - Save it to: `C:\Users\Sabir Ali\Downloads\trainbrain.apk`

3. **Install on Phone**:
   - Transfer APK to your Android phone
   - Enable "Install from Unknown Sources" in Settings
   - Open the APK and tap Install

## Quick Download Script

After the build completes, you can also run this to automatically download:

```powershell
$buildList = npx eas-cli build:list --platform android --limit 1 --json | ConvertFrom-Json
$downloadUrl = $buildList[0].artifacts.buildUrl
$downloadsPath = [Environment]::GetFolderPath("UserProfile") + "\Downloads"
Invoke-WebRequest -Uri $downloadUrl -OutFile "$downloadsPath\trainbrain.apk"
Write-Host "APK saved to: $downloadsPath\trainbrain.apk"
```

