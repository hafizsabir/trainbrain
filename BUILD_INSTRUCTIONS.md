# How to Build APK for TrainBrain App

## Prerequisites
1. **Expo Account**: You need a free Expo account. If you don't have one, you'll be prompted to create one during the build process.

## Step-by-Step Instructions

### Method 1: Using EAS Build (Recommended - Cloud Build)

1. **Login to Expo** (if not already logged in):
   ```bash
   npx eas-cli login
   ```

2. **Build the APK**:
   ```bash
   npx eas-cli build --platform android --profile preview
   ```
   
   This will:
   - Build an APK file (not AAB)
   - Upload it to Expo's servers
   - Give you a download link when complete

3. **Download the APK**:
   - After the build completes, you'll get a URL
   - Open the URL in your browser
   - Download the APK file
   - Transfer it to your Android phone
   - Install it (you may need to enable "Install from Unknown Sources" in Android settings)

### Method 2: Production Build (for Play Store)

If you want to build for production:
```bash
npx eas-cli build --platform android --profile production
```

### Method 3: Local Build (Advanced)

If you want to build locally on your machine:
```bash
npx eas-cli build --platform android --profile preview --local
```

**Note**: This requires Android SDK and other development tools to be installed.

## Important Notes

- **First Build**: The first build may take 10-20 minutes as Expo sets up the build environment
- **Free Tier**: Expo's free tier includes a limited number of builds per month
- **Package Name**: The app is configured with package name `com.trainbrain.app`
- **Assets**: Make sure you have the required assets (icon.png, splash.png, adaptive-icon.png) in the `./assets/` folder

## Troubleshooting

1. **Missing Assets**: If you get errors about missing icon/splash images, you can temporarily remove those references from `app.json` or create placeholder images.

2. **Build Fails**: Check the build logs in the Expo dashboard for detailed error messages.

3. **Installation Issues**: On Android, go to Settings > Security > Enable "Unknown Sources" to install APKs manually.

## What's Configured

- ✅ Android package name: `com.trainbrain.app`
- ✅ Build profile for APK generation
- ✅ EAS build configuration file created

