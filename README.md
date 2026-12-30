# Scholix

Scholix is an Expo React Native starter app for a Nigerian secondary-school learning and exam-practice product.

## What is in this first build

- Scholix fingerprint brand mark and violet visual identity
- JSS1–SS3 class selector
- Starter subject list and topic navigation
- Lesson preview screens
- Interactive sample Mathematics mock with automatic scoring and explanations
- JAMB, WAEC and NECO preparation entry points
- Starter progress and profile screens

## Build an Android test APK

This repository includes an Expo EAS preview profile configured to output an APK.

1. Use a computer and install Node.js LTS.
2. Download or clone this repository.
3. Open a terminal in the project folder and run `npm install`.
4. Install the EAS CLI: `npm install -g eas-cli`.
5. Sign in to an Expo account managed by an adult/guardian: `eas login`.
6. Configure the project once: `eas build:configure`.
7. Build the test APK: `eas build --platform android --profile preview`.

The build runs in Expo's cloud service. Once it completes, Expo provides an APK installation link. An APK works on Android phones, not iPhones.

## Important limitations

This is an early front-end MVP, not a complete commercial learning platform. It does not yet include accounts, cloud-saved progress, a complete verified curriculum, full lesson content, official past-question content, subscription billing, or an admin dashboard.

Lesson copy and the three Mathematics questions are demonstrations. They must not be treated as completed syllabus-aligned content. Before public release, learning materials need to be researched and checked against current NERDC, WAEC, NECO and JAMB requirements. Copyrighted past questions should only be used with permission or an appropriate licence.

Subscription billing, account security, and any payment account must be set up and supervised by an adult/guardian. The intended subscription price and trial rules need clear terms before payments are enabled.
