'use client';

import { useEffect } from 'react';

// Sets the browser's top bar colour (the theme-color meta tag) while the component is on screen.
// The previous colour comes back when it unmounts. Browsers that ignore theme-color keep their own colour.
export function useThemeColor(color: string): void {
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    const target = meta;
    const previous = target.content;
    target.content = color;

    return () => {
      if (created) target.remove();
      else target.content = previous;
    };
  }, [color]);
}
