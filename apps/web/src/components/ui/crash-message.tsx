'use client';

import { catchError } from 'next/error';
import { Message } from './message';

export function CrashMessage({ retry }: { retry: () => void }) {
  return (
    <Message
      title="Something went wrong"
      text="This part of the page stopped working. Trying again usually helps."
      button={{ onPress: retry }}
    />
  );
}

// For the parts of a page that error.tsx doesn't cover, such as the ones in a layout.
export const CrashGuard = catchError((_: object, { retry }) => <CrashMessage retry={retry} />);
