# MacroZone - React Native Crash Course

A macro tracking app built with React Native and Expo as part of the [React Native Crash Course](https://youtu.be/XCifkDC0yXA) on YouTube by Traversy Media. Track your daily meals and monitor your macros (calories, protein, carbs, fat) with a clean, modern UI.

> **📝 Following along with the course?** Check out the [STEPS.md](STEPS.md) file for the complete step-by-step guide with all the code for each section. The drawing from the video is also in this repo.

<p align="center">
  <img src="assets/screen.png" alt="MacroZone App" width="300" />
</p>

## Features

- Add meals with calorie and macro information
- Track daily totals for calories, protein, carbs, and fat
- View all meals or recent meals on the home screen
- Share and copy meal data
- Haptic feedback for interactions
<!-- ## OLD: - Daily reminder notifications (iOS) -->
- Daily reminder notifications (iOS and Android)
- Data persistence with AsyncStorage
- Tab-based navigation with a modern UI

## Tech Stack

<!-- ## OLD: - [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/) (SDK 55) -->
- [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/) (SDK 58)
- [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) for local data persistence
- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) for reminders
- [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) for tactile feedback
- TypeScript

## Getting Started

### Prerequisites

<!-- ## OLD: - [Node.js](https://nodejs.org/) (LTS) -->
- [Node.js](https://nodejs.org/) 22.13 or later (LTS; see `engines` in `package.json`)
- [Expo Go](https://expo.dev/go) app on your phone, or an Android/iOS emulator

<!-- ## NOTE: macOS section added via Claude Code (Opus 5.5) -->
#### macOS (for iOS builds)

- [Xcode](https://apps.apple.com/app/xcode/id497799835) with its command-line tools selected (`xcode-select -p` should print the Xcode path)
- [CocoaPods](https://cocoapods.org/) 1.15.2 or later (`brew install cocoapods`); without it, `npx expo prebuild` and `npx expo run:ios` can stall
- Run `npx expo-doctor` to confirm the native tooling is detected

### Installation

```bash
git clone https://github.com/bradtraversy/macrozone.git
cd macrozone
npm install
```

### Run the App

```bash
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS) to run on your device.

### Build the App for Android

npx expo prebuild -p android && cd android && ./gradlew assembleRelease

## Course Steps

The full step-by-step guide with all the code for the crash course is available in the [STEPS.md](STEPS.md) file.

## License

MIT
