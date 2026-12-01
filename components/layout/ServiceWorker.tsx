'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ServiceWorker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
      .then(() => navigator.serviceWorker.ready)
      .then(registration => {
        // Client-side navigation does not request a new HTML document.
        if (pathname === '/' || pathname === '/calendario') {
          registration.active?.postMessage({ type: 'CACHE_SHELL', path: pathname });
        }
      })
      .catch(() => {});
  }, [pathname]);

  return null;
}
