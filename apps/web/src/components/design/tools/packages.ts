import type { Tool } from './link-list';

export const DESIGN_PACKAGES: Tool[] = [
  {
    name: 'Liveline',
    url: 'https://benji.org/liveline',
    text: 'The website’s chart. It is made for prices that move all the time, and it zooms between periods. It has few options, so the app draws its own candles, labels and hover bubble.',
  },
  {
    name: 'react-native-livechart',
    url: 'https://github.com/brandtnewlabs/react-native-livechart',
    text: 'The phone’s chart. Liveline only runs in a browser, and this draws the same kind of line. The app draws its own candles and labels here too.',
  },
  {
    name: 'React Native Skia',
    url: 'https://shopify.github.io/react-native-skia/',
    text: 'Draws the phone’s line and candles, and keeps them smooth while prices arrive.',
  },
  {
    name: 'Reanimated',
    url: 'https://docs.swmansion.com/react-native-reanimated/',
    text: 'Every other animation on the phone.',
  },
  {
    name: 'Expo GlassEffect',
    url: 'https://docs.expo.dev/versions/v58.0.0/sdk/glass-effect/',
    text: 'Apple’s glass for the phone’s bottom bar. Phones without it get the same bar in white.',
  },
  {
    name: 'Expo Haptics',
    url: 'https://docs.expo.dev/versions/v58.0.0/sdk/haptics/',
    text: 'A small vibration on every tap, and a firmer one when a stock is starred.',
  },
  {
    name: 'Expo SplashScreen',
    url: 'https://docs.expo.dev/versions/v58.0.0/sdk/splash-screen/',
    text: 'Shows the app icon on dark green while the phone app opens.',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://tailwindcss.com',
    text: 'The website’s styles. Colours and sizes come from one theme.',
  },
  {
    name: 'Heroicons',
    url: 'https://heroicons.com',
    text: 'One set of icons for both apps, so a star looks the same everywhere.',
  },
  {
    name: 'Elbstream',
    url: 'https://elbstream.com/logos',
    text: 'The company logos, free with a link back. If one doesn’t load, the first letter of the symbol takes its place.',
  },
];

export const APP_PACKAGES: Tool[] = [
  { name: 'Next.js', url: 'https://nextjs.org', text: 'The website.' },
  { name: 'Expo', url: 'https://expo.dev', text: 'The phone app, built with React Native.' },
  {
    name: 'React Navigation',
    url: 'https://reactnavigation.org',
    text: 'The phone’s tabs, and swiping back from a stock.',
  },
  {
    name: 'Redux Toolkit',
    url: 'https://redux-toolkit.js.org',
    text: 'Live prices, the watchlist, the connection status and the chosen chart, in both apps.',
  },
  {
    name: 'TanStack Query',
    url: 'https://tanstack.com/query',
    text: 'Loads the stock list and the price history, in both apps.',
  },
  { name: 'Fastify', url: 'https://fastify.dev', text: 'The server that sends the prices.' },
  { name: 'Zod', url: 'https://zod.dev', text: 'Checks everything the server sends.' },
  {
    name: 'Alpaca',
    url: 'https://alpaca.markets',
    text: 'Real prices while the market is open.',
  },
  {
    name: 'Finnhub',
    url: 'https://finnhub.io',
    text: 'Company numbers, such as market cap and P/E ratio.',
  },
  {
    name: 'PostHog',
    url: 'https://posthog.com',
    text: 'Shows which features people use, and what crashes.',
  },
];

export const NOT_CHOSEN: Tool[] = [
  {
    name: 'Expo Router',
    url: 'https://docs.expo.dev/router/introduction/',
    text: 'Expo’s default. React Navigation is simpler to follow for a few screens.',
  },
  {
    name: 'Zustand',
    url: 'https://zustand.docs.pmnd.rs',
    text: 'Smaller than Redux. Redux won because it is part of the stack this app is built for.',
  },
];
