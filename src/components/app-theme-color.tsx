'use client';

import { useThemeColor } from '@/lib/use-theme-color';

// Yellow browser top bar on phones for every app page. Habit and Journey override it with their own colour.
export function AppThemeColor() {
  useThemeColor('#FCD84A');
  return null;
}
