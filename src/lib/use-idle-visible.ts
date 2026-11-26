'use client';

import { useEffect, useState } from 'react';

// Returns false after `ms` with no touch, click, key press, scroll or pointer movement.
// Any of those brings it back to true straight away.
export function useIdleVisible(ms: number): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const wake = () => {
      setVisible(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), ms);
    };

    const events = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart'] as const;
    events.forEach((name) => window.addEventListener(name, wake, { capture: true, passive: true }));
    wake();

    return () => {
      if (timer) clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, wake, { capture: true }));
    };
  }, [ms]);

  return visible;
}
