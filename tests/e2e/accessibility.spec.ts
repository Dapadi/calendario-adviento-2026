import { expect, test } from '@playwright/test';

test('las páginas se adaptan a 320 píxeles sin desplazamiento horizontal', async ({ page, request }) => {
  const { date } = await (await request.get('/api/fecha')).json();
  const routes = ['/', '/calendario', '/navidad', '/privacidad'];
  if (date >= '2026-11-29') routes.push('/dia/2026-11-29');
  if (date < '2026-12-25') routes.push('/dia/2026-12-25');
  await page.setViewportSize({ width: 320, height: 720 });
  for (const route of routes) {
    await test.step(route, async () => {
      expect((await page.goto(route))?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      const sizes = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(sizes.viewport).toBe(320);
      expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
    });
  }
});

test('la puerta se abre con teclado y el diálogo devuelve el foco al salir', async ({ page, request }) => {
  const { date } = await (await request.get('/api/fecha')).json();
  test.skip(date < '2026-11-29', 'El primer encuentro sigue cerrado.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/calendario');
  const door = page.locator('.journal-index a[href="/dia/2026-11-29"]');
  await door.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/dia\/2026-11-29$/);
  const trigger = page.getByRole('button', { name: 'Entrar en oración' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const modal = page.getByRole('dialog');
  await expect(modal).toBeVisible();
  await expect(modal).toHaveAccessibleName(/\S/);
  await expect(modal.locator(':focus')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(trigger).toBeFocused();
});
