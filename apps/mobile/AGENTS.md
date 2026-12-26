# Mobile

- Use **React Navigation**, not Expo Router.
- Expo changes with every release. Read the docs for the installed version before using an Expo API: `https://docs.expo.dev/versions/v58.0.0/`
- Add packages with `npx expo install <package>` so versions match.
- Keep `react` on the same version as `apps/web`. React Native decides which one.
- Never create or edit `ios/` or `android/` by hand. Use `app.json`.
- Use `StockList` and `StockRow` for every list of stocks, and re-render only the row whose price changed.
- Pause the price socket in the background and reconnect when the app returns.
- Android can't close a WebSocket that is still connecting. Close it once it opens.
- Code inside `useAnimatedStyle` runs on the UI thread. Calling a normal function there crashes the app.
- Reanimated's CSS transitions ignore the phone's Reduce Motion setting. Take their time from `useTransitionTime`.
- Put screen tests in `tests/`, with one file for each part of the app. They open the whole app with `openApp`.
- Check safe areas, large text, and both iOS and Android.
- Expo Go can reuse an old production build. Check that the phone reaches the server before trusting a test.
- An Android release build can reuse code bundled with an old server address. Rebuild the bundle with `--rerun`, and check the address inside the app.
