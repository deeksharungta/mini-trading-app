# Decisions

Newest at the bottom. Each entry says what was chosen, why, and what it costs.

## 1. Separate web and mobile apps

Next.js for web and Expo for mobile, instead of one Expo app for both. Each feels right on its own platform, and it matches a React and React Native team. **Cost:** screens are built twice. Everything that isn't a screen is shared.

## 2. One repo with npm workspaces

Both apps and the server share types and logic, so one change updates all of them. npm workspaces need no extra tool. **Cost:** no build caching. Turborepo would be the next step if checks got slow.

## 3. Simulated prices by default, real prices with a key

The app must run right after cloning, and markets are closed most of the day. The server simulates prices unless a market data key is set. The public link always uses simulated prices, because the provider's free plan doesn't allow sharing its data. **Cost:** two price sources to maintain, behind one interface.

## 4. Redux for live data, TanStack Query for requested data

Data we request, such as the stock list and price history, goes in TanStack Query. Data that is pushed to us or set by the user goes in Redux: live prices, the watchlist and connection status. TanStack Query could hold live prices too, but this keeps all live state in one place. Both are part of the stack this project is built for. **Cost:** two tools, and more setup than a smaller store such as Zustand.

## 5. React Navigation on mobile

It is part of the stack this project is built for, and with about three screens, listing them in code is simple. Expo Router is Expo's default and would also work. **Cost:** links such as `/stock/AAPL` need a small setup, which Expo Router does automatically.

## 6. No buying, selling, login or database

The brief asks for a list, a stock page and a watchlist. The time goes into doing those well. The watchlist is saved on the device. **Cost:** it doesn't sync between devices.

## 7. A separate Fastify server

Live prices need a connection that stays open, and both apps need the same data, so the server is separate from Next.js. Fastify is small and includes route testing, logging and TypeScript types, with an official socket plugin. Hono or Express would also work. **Cost:** one more thing to deploy.
