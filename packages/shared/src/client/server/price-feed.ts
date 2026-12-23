import { focusManager, type QueryClient } from '@tanstack/react-query';
import { connectionLost, pricesReceived } from '../store/prices-slice';
import type { AppStore } from '../store/store';
import { followPrices, type PriceUpdate } from './price-socket';

interface PriceFeedOptions {
  serverUrl: string;
  symbols: string[];
  store: AppStore;
  queryClient: QueryClient;
}

// Puts live prices in the store for as long as the app is on screen.
export function startPriceFeed({ serverUrl, symbols, store, queryClient }: PriceFeedOptions) {
  let stop: (() => void) | undefined;
  const onLost = () => store.dispatch(connectionLost());

  function onPrices(update: PriceUpdate) {
    const wasLost = store.getState().prices.connection === 'reconnecting';
    store.dispatch(pricesReceived(update));
    // Charts have a gap where the connection was down.
    if (wasLost) queryClient.invalidateQueries({ queryKey: ['history'] }, { cancelRefetch: false });
  }

  function followOnScreen(isOnScreen: boolean) {
    if (isOnScreen) {
      stop ??= followPrices({ serverUrl, symbols, onPrices, onLost });
    } else if (stop) {
      stop();
      stop = undefined;
      onLost();
    }
  }

  followOnScreen(focusManager.isFocused());
  const unsubscribe = focusManager.subscribe(followOnScreen);
  return () => {
    unsubscribe();
    stop?.();
  };
}
