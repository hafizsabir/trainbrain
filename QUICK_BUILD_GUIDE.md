# Quick APK Build Guide

## One-Time Setup (5 minutes)

### Step 1: Login to Expo (One-time only)
Open PowerShell in this folder and run:
```powershell
npx eas-cli login
```
- This will open a browser for you to login
- Or you can create a free account at https://expo.dev

### Step 2: Build and Download APK
After logging in, run this command:
```powershell
.\build-and-download-apk.ps1
```

**OR** if you prefer to do it manually:
```powershell
# Build the APK
npx eas-cli build --platform android --profile preview

# After build completes, download it
# The script will automatically download to your Downloads folder
```

## What Happens:
1. ✅ Builds your APK on Expo's cloud servers (10-20 minutes)
2. ✅ Automatically downloads to: `C:\Users\Sabir Ali\Downloads\trainbrain-[build-id].apk`
3. ✅ Ready to install on your Android phone!

## Install on Your Phone:
1. Transfer the APK file to your Android phone (USB, email, cloud storage)
2. On your phone: Settings → Security → Enable "Install from Unknown Sources"
3. Open the APK file and tap "Install"

## Troubleshooting:
- **Build fails?** Check that you're logged in: `npx eas-cli whoami`
- **Can't download?** The script will show you the direct download URL
- **Missing assets?** Make sure you have icon.png, splash.png in ./assets/ folder

