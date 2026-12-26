import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';

const neverChanges = () => () => {};

// Someone can leave before the page is ready. React keeps the classes in the first HTML,
// so the first render has to use the address that HTML was made for.
export function useAddress() {
  const address = usePathname();
  return useSyncExternalStore(
    neverChanges,
    () => address,
    () => (typeof window === 'undefined' ? address : loadedAddress()),
  );
}

function loadedAddress() {
  const [load] = performance.getEntriesByType('navigation');
  return new URL(load?.name ?? window.location.href).pathname;
}
