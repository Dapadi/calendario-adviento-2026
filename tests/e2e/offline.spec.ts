import { expect, test } from '@playwright/test';

const first = '/dia/2026-11-29';

test('el inicio instalado abre sin red y permite navegar al calendario en una pestaña nueva', async ({ page, context }) => {
  await page.goto('/');
  const session = await context.newCDPSession(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  expect((await session.send('Page.getInstallabilityErrors')).installabilityErrors).toEqual([]);
  const manifest = await page.evaluate(async () => (await fetch(document.querySelector<HTMLLinkElement>('link[rel="manifest"]')!.href)).json());
  expect(manifest).toMatchObject({ id: '/', start_url: '/', display: 'standalone' });

  await page.close();
  await context.setOffline(true);
  const launch = await context.newPage();
  const response = await launch.goto(manifest.start_url);
  expect(response?.fromServiceWorker()).toBe(true);
  await expect(launch.getByRole('heading', { level: 1 })).toBeVisible();
  await launch.locator('nav a[href="/calendario"]').first().click();
  await expect(launch.getByRole('button', { name: /^2026-11-29,/ })).toBeVisible();
  await launch.getByRole('button', { name: /^Esperanza, vela/ }).click();
  await expect(launch.getByText(/La primera llama/)).toBeVisible();
  expect(await launch.evaluate(async () => {
    const icon = await createImageBitmap(await (await fetch('/icons/icon-512.png')).blob());
    return icon.width;
  })).toBe(512);
});

test('un encuentro visitado funciona sin red y un día sin guardar ofrece volver al calendario', async ({ page, context, request }) => {
  const state = await (await request.get('/api/fecha')).json();
  test.skip(state.date < first.slice(5), 'Aún no hay encuentros disponibles.');
  await page.goto(first);
  await expect.poll(() => page.evaluate(async path => !!await caches.match(path), first)).toBe(true);
  const title = await page.getByRole('heading', { level: 1 }).innerText();
  await page.close();
  await context.setOffline(true);
  const launch = await context.newPage();
  await launch.emulateMedia({ reducedMotion: 'reduce' });
  await launch.goto('/calendario');
  await launch.getByRole('button', { name: /^2026-11-29,/ }).click();
  await expect(launch.getByRole('heading', { level: 1 })).toHaveText(title);
  await launch.getByRole('button', { name: /Entrar en oración/ }).click();
  await expect(launch.getByRole('dialog')).toBeVisible();
  const missing = await launch.goto('/dia/2026-12-25');
  expect(missing?.status()).toBe(503);
  await expect(launch.getByRole('heading', { name: 'Sin conexión' })).toBeVisible();
  await launch.getByRole('link', { name: 'Volver al calendario' }).click();
  if (state.date < '2026-12-25') {
    await expect(launch.getByRole('button', { name: /^2026-12-25,/ })).toBeDisabled();
  }
  expect(await launch.evaluate(async () => !!await caches.match('/api/fecha'))).toBe(false);
});
