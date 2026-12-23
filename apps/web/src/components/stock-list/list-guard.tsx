'use client';

import { catchError } from 'next/error';
import { CrashMessage } from '@/components/shared/crash-message';

// The list is part of the layout, which error.tsx doesn't cover.
export const ListGuard = catchError((_: object, { retry }) => <CrashMessage retry={retry} />);
