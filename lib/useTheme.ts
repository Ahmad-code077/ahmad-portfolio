'use client';

import { useSyncExternalStore } from 'react';
import { getTheme, subscribeTheme, type Theme } from './theme';

/** Current theme, or null during server render and hydration (the server can't know it). */
export const useTheme = (): Theme | null => useSyncExternalStore(subscribeTheme, getTheme, () => null);
