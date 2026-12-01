/* Store full HTML documents separately from Next's navigation/prefetch responses. */
const CACHE = 'adviento-2026-v2';
const shell = ['/', '/calendario'];
const dayPath = /^\/dia\/2026-(?:11-(?:29|30)|12-(?:0[1-9]|1\d|2[0-5]))$/;
const appAssets = [
  '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png',
  '/icons/advent-mark.svg', '/images/bethlehem-night.svg',
];

function isAsset(url) {
  return url.origin === self.location.origin && (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/images/') || url.pathname.startsWith('/icons/') ||
    url.pathname === '/manifest.webmanifest'
  );
}

async function cacheAsset(cache, address) {
  const cached = await cache.match(address);
  if (cached?.headers.get('cache-control')?.includes('immutable')) return cached;
  let response;
  try {
    response = await fetch(address);
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
  if (response.ok && !response.redirected) {
    if (response.headers.get('content-type')?.includes('text/css')) {
      const css = await response.clone().text();
      const assets = new Set();
      for (const match of css.matchAll(/url\(\s*["']?([^)"'\s]+)["']?\s*\)/g)) {
        const url = new URL(match[1], response.url);
        if (isAsset(url) && !url.pathname.endsWith('.css')) assets.add(url.href);
      }
      await Promise.all([...assets].map(asset => requireAsset(cache, asset)));
    }
    await cache.put(address, response.clone());
  }
  return response;
}

async function requireAsset(cache, address) {
  const response = await cacheAsset(cache, address);
  if (!response.ok) throw new Error('Recurso sin conexión no disponible');
}

async function saveDocument(cache, path, response) {
  if (!response.ok || response.redirected || !response.headers.get('content-type')?.includes('text/html')) return;
  const html = await response.clone().text();
  if (dayPath.test(path) && !html.includes('data-adviento-unlocked="true"')) return;

  // A first visit can finish loading before the worker takes control. Warm the
  // document's scripts and styles even if the worker never saw their requests.
  const assets = new Set();
  for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), self.location.origin);
    if (isAsset(url)) assets.add(url.href);
  }
  await Promise.all([...assets].map(address => requireAsset(cache, address)));
  // Use the canonical path even when the navigation carried Next router headers.
  await cache.put(path, response);
}

async function refreshDocument(cache, path) {
  const response = await fetch(path, { headers: { Accept: 'text/html' }, cache: 'no-store' });
  if (!response.ok) throw new Error('Documento sin conexión no disponible');
  await saveDocument(cache, path, response);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(appAssets);
    await Promise.all(shell.map(path => refreshDocument(cache, path)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Retain previously visited documents when updating from the first worker.
    const oldName = 'adviento-2026-v1';
    if (await caches.has(oldName)) {
      const previous = await caches.open(oldName);
      const cache = await caches.open(CACHE);
      for (const request of await previous.keys()) {
        const url = new URL(request.url);
        if (url.origin !== self.location.origin) continue;
        const visited = dayPath.test(url.pathname);
        if (!visited && !isAsset(url)) continue;
        const response = await previous.match(request);
        if (response && !(await cache.match(request))) await cache.put(request, response);
        if (visited) await refreshDocument(cache, url.pathname).catch(() => {});
      }
      await caches.delete(oldName);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const path = event.data?.path;
  const approved = event.data?.type === 'CACHE_DAY' && dayPath.test(path) || event.data?.type === 'CACHE_SHELL' && shell.includes(path);
  if (!approved) return;
  event.waitUntil(caches.open(CACHE).then(cache => refreshDocument(cache, path)).catch(() => {}));
});

function unavailable() {
  return new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sin conexión · Adviento</title><main><h1>Sin conexión</h1><p>Conéctate para abrir esta página por primera vez.</p><a href="/calendario">Volver al calendario</a></main></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (isAsset(url)) {
    event.respondWith(caches.open(CACHE).then(cache => cacheAsset(cache, request)));
    return;
  }
  if (request.mode !== 'navigate' || url.pathname.startsWith('/api/')) return;
  const supported = shell.includes(url.pathname) || dayPath.test(url.pathname);
  const network = fetch(request);
  if (supported && !url.search) {
    event.waitUntil(network.then(response => {
      const copy = response.clone();
      return caches.open(CACHE).then(cache => saveDocument(cache, url.pathname, copy));
    }).catch(() => {}));
  }
  event.respondWith(network.catch(async () => {
    const cache = await caches.open(CACHE);
    return (supported && await cache.match(url.pathname)) || unavailable();
  }));
});

