import { expect, test } from '@playwright/test';

test('el navegador puede ofrecer la instalación desde la cabecera', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Instalar app' }).waitFor();
  await page.evaluate(() => {
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt: async () => { document.documentElement.dataset.installRequested = 'true'; },
      userChoice: Promise.resolve({ outcome: 'accepted' }),
    });
    window.dispatchEvent(event);
  });
  await page.getByRole('button', { name: 'Instalar app' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-install-requested', 'true');
  await page.evaluate(() => window.dispatchEvent(new Event('appinstalled')));
  await expect(page.getByRole('button', { name: 'Instalar app' })).toHaveCount(0);
});

test('en Safari móvil se explica cómo añadirla a inicio', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile Safari/604.1',
    viewport: {width: 375, height: 812},
  });
  const page = await context.newPage();
  await page.goto(process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3100');
  await page.getByRole('button',{name:'Instalar app'}).click();
  await expect(page.getByRole('dialog')).toContainText('Añadir a pantalla de inicio');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button',{name:'Instalar app'})).toBeFocused();
  await context.close();
});
