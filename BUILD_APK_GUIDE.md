# Build APK to Downloads Folder

## Quick Steps

### Option 1: Run the Batch File (Easiest)

1. Double-click `build-apk.bat` in Windows Explorer
2. When prompted to generate a keystore, type `y` and press Enter
3. Wait for the build to complete (10-20 minutes)
4. After build completes, the script will show you how to download

### Option 2: Manual Commands

Run these commands in PowerShell:

```powershell
# 1. Build the APK (type 'y' when prompted for keystore)
npx eas-cli build --platform android --profile preview

# 2. After build completes, get the download URL
npx eas-cli build:list --platform android --limit 1

# 3. Download the APK to Downloads folder
# Replace [DOWNLOAD_URL] with the URL from step 2
$downloadsPath = [Environment]::GetFolderPath("UserProfile") + "\Downloads"
Invoke-WebRequest -Uri "[DOWNLOAD_URL]" -OutFile "$downloadsPath\trainbrain.apk"
```

## After Build Completes:

1. **Get Download URL**: 
   - The build output will show a URL like: `https://expo.dev/artifacts/eas/...`
   - Or check: https://expo.dev/accounts/hafizsabir/projects/trainbrain/builds

2. **Download APK**: 
   - Open the URL in your browser
   - Download the APK file
   - Save it to: `C:\Users\Sabir Ali\Downloads\trainbrain.apk`

3. **Install on Phone**:
   - Transfer APK to your Android phone
   - Enable "Install from Unknown Sources" in Settings
   - Open the APK and tap Install

## Quick Download Script

After the build completes, run this PowerShell command (replace URL with actual download URL):

```powershell
$downloadsPath = [Environment]::GetFolderPath("UserProfile") + "\Downloads"
$downloadUrl = "PASTE_DOWNLOAD_URL_HERE"
Invoke-WebRequest -Uri $downloadUrl -OutFile "$downloadsPath\trainbrain.apk"
Write-Host "APK saved to: $downloadsPath\trainbrain.apk"
```

