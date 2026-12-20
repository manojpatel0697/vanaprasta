import { expect, test, type Page } from '@playwright/test';

/** Records requests to Meta and Google and answers them here, so the tests never contact them. */
async function watchMeta(page: Page) {
  const requests: string[] = [];
  await page.route(/facebook\.(net|com)|google/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: 'text/javascript', body: '' });
  });
  return requests;
}
const bar = (page: Page) => page.getByRole('region', { name: 'Cookie choice' });
// Counted on the page, not as requests, because Safari takes the second load from its cache.
const trackers = (page: Page) => page.locator('script[src*="facebook.net"], script[src*="googletagmanager"]');
const events = (page: Page) => page.evaluate(() =>
  ((window.fbq as unknown as { queue: ArrayLike<unknown>[] } | undefined)?.queue ?? []).map((e) => `${e[0]} ${e[1]}`));

test('nothing is loaded from Meta or Google before a choice or after Reject', async ({ page }) => {
  const meta = await watchMeta(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(bar(page)).toBeVisible();
  expect(meta).toEqual([]);
  await bar(page).getByRole('button', { name: 'Reject' }).click();
  await expect(bar(page)).toBeHidden();
  await page.goto('/members', { waitUntil: 'networkidle' });
  await expect(bar(page)).toBeHidden();
  expect(meta).toEqual([]);
});

test('Accept loads the Pixel and Analytics, which report the visit and the lead, and can be withdrawn', async ({ page, context }) => {
  const meta = await watchMeta(page);
  await page.goto('/');
  await bar(page).getByRole('button', { name: 'Accept' }).click();
  await expect(bar(page)).toBeHidden();
  await expect.poll(() => meta.length).toBe(2);
  expect(await events(page)).toEqual(['init 0', 'track PageView']);

  const form = page.locator('#join form');
  await form.getByLabel('Full name').fill('Asha');
  await form.getByLabel('Mobile number').fill('9876543210');
  await form.getByLabel('City').fill('Mysuru');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Join the interest list' }).click();
  await expect(page).toHaveURL(/\/thanks$/);
  expect(await events(page)).toContain('track Lead');

  await page.goto('/cookies', { waitUntil: 'networkidle' });
  await expect(trackers(page)).toHaveCount(2);
  await context.addCookies([{ name: '_fbp', value: 'x', url: page.url() }, { name: '_ga_TEST', value: 'x', url: page.url() }]);
  await page.getByRole('button', { name: 'Cookie settings' }).click();
  await expect(bar(page)).toBeFocused();
  const reloaded = page.waitForEvent('load');
  await bar(page).getByRole('button', { name: 'Reject' }).click();
  await reloaded;
  await page.waitForLoadState('networkidle');
  await expect(bar(page)).toBeHidden();
  await expect(trackers(page)).toHaveCount(0);
  expect(await context.cookies()).toEqual([]);
});

for (const [device, width, height] of [['phone', 390, 844], ['laptop', 1366, 768]] as const) {
  test(`the cookie question leaves the main button clear on a ${device}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of ['/', '/concept', '/eco-village', '/members', '/developers']) {
      await page.goto(path);
      const button = (await page.locator('main .hero-cta .btn-primary').first().boundingBox())!;
      expect(button.y + button.height, path).toBeLessThanOrEqual((await bar(page).boundingBox())!.y);
    }
  });
}
