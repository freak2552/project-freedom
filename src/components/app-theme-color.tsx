'use client';

import { useThemeColor } from '@/lib/use-theme-color';

// Yellow browser top bar on phones for every app page, including Habit and Journey.
export function AppThemeColor() {
  useThemeColor('#FCD84A');
  return null;
}
