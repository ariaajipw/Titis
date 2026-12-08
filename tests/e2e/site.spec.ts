import { test, expect } from '@playwright/test';

const publicPages = [
  { path: '/', heading: /Ruang latihan yang tenang/ },
  { path: '/about', heading: /Studio kecil dengan ritme/ },
  { path: '/classes', heading: /Pilih latihan yang sesuai/ },
  { path: '/schedule', heading: /Ritme mingguan yang mudah dibaca/ },
  { path: '/instructors', heading: /Guru yang menemani/ },
  { path: '/facilities', heading: /Ruang yang mendukung latihan/ },
  { path: '/contact', heading: /Hubungi studio melalui kanal/ },
] as const;

test.describe('Public website', () => {
  for (const pageInfo of publicPages) {
    test(`${pageInfo.path} loads with its heading and no runtime errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') {
          errors.push(message.text());
        }
      });
      page.on('pageerror', (error) => {
        errors.push(error.message);
      });

      const response = await page.goto(pageInfo.path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('main')).toBeVisible();
      await expect(page.locator('h1')).toContainText(pageInfo.heading);
      expect(errors).toEqual([]);
    });
  }

  test('desktop navigation reaches every public page', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: 'Navigasi utama' });
    await expect(nav).toBeVisible();

    for (const label of ['Tentang', 'Kelas', 'Jadwal', 'Instruktur', 'Fasilitas', 'Kontak']) {
      await expect(nav.getByRole('link', { name: label })).toBeVisible();
    }

    await nav.getByRole('link', { name: 'Kelas' }).click();
    await expect(page).toHaveURL(/\/classes$/);
    await expect(page.locator('h1')).toContainText(/Pilih latihan/);
  });

  test('mobile navigation opens and reaches a page', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const summary = page.locator('summary');
    await expect(summary).toBeVisible();
    await summary.click();

    const mobileNav = page.getByRole('navigation', { name: 'Navigasi seluler' });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole('link', { name: 'Jadwal' }).click();

    await expect(page).toHaveURL(/\/schedule$/);
    await expect(page.locator('h1')).toContainText(/Ritme mingguan/);
  });

  test('does not expose misleading dashboard or booking actions', async ({ page }) => {
    for (const pageInfo of publicPages) {
      await page.goto(pageInfo.path);
      // Wait for main content to be fully rendered before checking for absent elements
      await expect(page.getByRole('main')).toBeVisible();

      await expect(page.getByRole('link', { name: /dashboard/i })).toHaveCount(0);
      await expect(page.getByRole('button', { name: /dashboard/i })).toHaveCount(0);
      // WhatsApp links must not exist (siteConfig.contact.whatsapp is intentionally empty)
      // Check all common WhatsApp URL patterns without explicit timeout
      const whatsappLinks = page.locator(
        'a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href^="whatsapp:"]'
      );
      await expect(whatsappLinks).toHaveCount(0);
      // Also verify no accessible WhatsApp link/button by role
      await expect(page.getByRole('link', { name: /whats\s*app/i })).toHaveCount(0);
      await expect(page.getByRole('button', { name: /whats\s*app/i })).toHaveCount(0);
      // No booking/purchase CTAs
      await expect(
        page.locator('a, button').filter({ hasText: /booking|pesan sekarang|daftar sekarang/i })
      ).toHaveCount(0);
      // No placeholder WhatsApp number in page text
      await expect(page.locator('body')).not.toContainText('628xxxxxxxxxx');
    }
  });

  test('contact page has no form or data submission', async ({ page }) => {
    await page.goto('/contact');
    const main = page.getByRole('main');

    await expect(page.locator('form')).toHaveCount(0);
    await expect(main.getByText(/Formulir kontak belum tersedia/i)).toBeVisible();
    await expect(
      main.getByRole('link', { name: /halo@nadiyoga\.example/i })
    ).toBeVisible();
  });

  test('footer identifies the site as a demo', async ({ page }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');

    await expect(footer).toContainText(/demo TITIS Core/i);
    await expect(footer).toContainText(/Konten fiktif/i);
  });

  test('security headers are present on public pages', async ({ request }) => {
    const response = await request.get('/');

    expect(response.headers()['x-content-type-options']).toBe('nosniff');
    expect(response.headers()['x-frame-options']).toBe('DENY');
    expect(response.headers()['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(response.headers()['content-security-policy']).toContain("default-src 'self'");
  });
});
