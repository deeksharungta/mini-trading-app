'use client';

import { createContext, useContext } from 'react';

export const ServerUrlContext = createContext('');

export const useServerUrl = () => useContext(ServerUrlContext);
