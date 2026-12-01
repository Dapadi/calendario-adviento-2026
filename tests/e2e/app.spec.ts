import { test, expect } from '@playwright/test';
import { adventDays } from '../../data/advent-2026';

const first = '2026-11-29';

test('calendario refleja la fecha real del servidor y sus cuatro velas', async ({ page, request }) => {
  const state = await (await request.get('/api/fecha')).json();
  await page.goto('/calendario');
  const doors = page.locator('.door');
  await expect(doors).toHaveCount(27);
  for (const day of adventDays) {
    const door = page.getByRole('button', { name: new RegExp(`^${day.date},`) });
    if (day.date <= state.date) await expect(door).toBeEnabled();
    else await expect(door).toBeDisabled();
  }
  await expect(page.locator('.candle')).toHaveCount(4);
  await expect(page.locator('.candle.lit')).toHaveCount(state.candles);
});

test('ruta futura directa y HTML no revelan contenido del día', async ({ page, request }) => {
  const state = await (await request.get('/api/fecha')).json();
  const future = adventDays.find(day => day.date > state.date);
  test.skip(!future, 'No quedan fechas futuras con el reloj real del servidor.');
  const response = await page.goto(`/dia/${future!.date}`);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Todo llega a su tiempo.' })).toBeVisible();
  const html = await response!.text();
  expect(html.includes(future!.gospel.text), 'El HTML no debe incluir el texto futuro').toBe(false);
  expect(html.includes(future!.song.youtubeId ?? 'imposible')).toBe(false);
  await expect(page.locator('[data-adviento-unlocked]')).toHaveCount(0);
});

test('completar un día persiste tras recargar y la oración se cierra con Escape', async ({ page, request }) => {
  const state = await (await request.get('/api/fecha')).json();
  test.skip(state.date < first, 'Aún no hay días disponibles con el reloj real.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/dia/${first}`);
  await page.getByRole('button', { name: 'Entrar en oración' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: /He vivido este día/ }).click();
  await expect(page.getByText('Que esta luz te acompañe durante el día.')).toBeVisible();
  await page.reload();
  await page.goto('/calendario');
  await expect(page.getByRole('button', { name: /^2026-11-29,.*completado/ })).toBeVisible();
  await expect(page.locator('.candle.lit')).toHaveCount(state.candles);
});

test('fecha inválida devuelve 404 y la API no permite simular por defecto', async ({ request }) => {
  expect((await request.get('/dia/2026-12-26')).status()).toBe(404);
  const before = new Date();
  const response = await request.get('/api/fecha?now=2000-01-01T00%3A00%3A00Z');
  const after = new Date();
  const state = await response.json();
  expect(response.headers()['cache-control']).toContain('no-store');
  expect(new Date(state.serverTime).getTime()).toBeGreaterThanOrEqual(before.getTime() - 5000);
  expect(new Date(state.serverTime).getTime()).toBeLessThanOrEqual(after.getTime() + 5000);
  expect(state.timeZone).toBe('Europe/Madrid');
});

