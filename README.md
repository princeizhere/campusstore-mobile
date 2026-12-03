# CampusStore

A small campus essentials browsing app built with Expo + React Native (TypeScript, Expo Router).
Students can look around for stationery, snacks, study gear, bottles and room essentials.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator.

## Assignment 1 - Static home shell

- Header with app name, tagline ("Ready for your next class") and campus location
- Logo + title laid out in a row using `flexDirection: 'row'`
- Search `TextInput` with a placeholder (not controlled yet)
- `ScrollView` with the "Shop by Category" title and some intro text
- All styles in `StyleSheet.create`, `SafeAreaView` from `react-native-safe-area-context`
- Every piece of text is inside a `Text` component

Main file: `src/app/index.tsx`

## Screenshots

Taken from the running app (`npx expo start --web`) in Chrome at phone size.

| Home screen (390 x 844) | Typing in the search box |
| --- | --- |
| <img src="screenshots/home.png" width="300" alt="CampusStore home screen"> | <img src="screenshots/search-typed.png" width="300" alt="Search input with text typed"> |

Small phone (320 x 568): the content is longer than the screen, so the ScrollView scrolls.

| Top of the screen | After scrolling down |
| --- | --- |
| <img src="screenshots/small-phone-top.png" width="300" alt="Small phone, top of the home screen"> | <img src="screenshots/small-phone-scrolled.png" width="300" alt="Small phone, scrolled to the bottom"> |

## Change summary (Assignment 1)

- Replaced the Expo starter home screen with the CampusStore home screen (`src/app/index.tsx`).
- Added the header row, location row, search input and the "Shop by Category" section, all styled with `StyleSheet.create`.
- On web, moved the template's tab bar to the bottom (like the phone tab bar) so it does not cover the header, and switched web output to `single`.
