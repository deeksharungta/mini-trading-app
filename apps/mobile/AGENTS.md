# Mobile

- Use **React Navigation**, not Expo Router.
- Expo changes with every release. Read the docs for the installed version before using an Expo API: `https://docs.expo.dev/versions/v58.0.0/`
- Add packages with `npx expo install <package>` so versions match.
- Keep `react` on the same version as `apps/web`. React Native decides which one.
- Never create or edit `ios/` or `android/` by hand. Use `app.json`.
- Use `FlatList` for stock lists, and re-render only the row whose price changed.
- Keep every digit of a price visible while it animates. A price with a missing digit looks like a different price.
- Pause the price socket in the background and reconnect when the app returns.
- Android can't close a WebSocket that is still connecting. Close it once it opens.
- Check safe areas, large text, and both iOS and Android.
- Expo Go can reuse an old production build. Check that the phone reaches the server before trusting a test.
