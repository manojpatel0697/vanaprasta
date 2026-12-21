import { expect, test } from '@playwright/test';

const PAGES = ['/', '/concept', '/philosophy', '/resort', '/clinic', '/kalari', '/projects', '/eco-village', '/farm-studio', '/home-studio', '/social-impact', '/learning', '/agri-startup-village', '/net-zero', '/journal', '/journal/the-earth-nest-principle', '/contact', '/members', '/developers', '/thanks', '/privacy', '/cookies', '/terms'];

for (const path of PAGES) {
  test(`${path} loads without errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response?.headers()['content-security-policy']).toContain("default-src 'self'");
    expect(problems).toEqual([]);
  });
}

test('every internal link leads to a page that exists', async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')!))) links.add(href);
  }
  for (const link of links) {
    const [path, hash] = link.split('#');
    const response = await request.get(path || '/');
    expect(response.status(), link).toBe(200);
    if (hash) expect(await response.text(), link).toContain(`id="${hash}"`);
  }
});

test('addresses from vanaprastha.life lead to the new pages', async ({ request }) => {
  const moved = {
    '/vanaprastha': '/concept', '/vanaprastha/prakriti-resort': '/resort', '/vanaprastha/namma-clinic': '/clinic',
    '/blog': '/journal', '/blog/what-biochar-does-for-soil': '/journal/what-biochar-does-for-soil',
    '/blog/why-we-chose-this-land': '/journal', // offline until its claims are checked
  };
  for (const [from, to] of Object.entries(moved)) {
    const response = await request.get(from);
    expect(response.status(), from).toBe(200);
    expect(new URL(response.url()).pathname).toBe(to);
  }
});

test('addresses from the old static site still work', async ({ page }) => {
  await page.goto('/members.html?utm_source=x');
  await expect(page).toHaveURL(/\/members\?utm_source=x$/);
});

test('there is no admin area', async ({ request }) => {
  for (const path of ['/admin', '/admin/login', '/api/admin/leads', '/api/auth/login']) expect((await request.get(path)).status(), path).toBe(404);
});

test('an unknown address shows a 404 page', async ({ page }) => {
  expect((await page.goto('/nothing/here'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'We could not find that page.' })).toBeVisible();
});

test('the lead endpoint rejects bad requests and ignores bots', async ({ request }) => {
  const lead = { mode: 'member', name: 'A', phone: '9876543210', consent: true };
  expect((await request.post('/api/leads', { data: { ...lead, consent: false } })).status()).toBe(400);
  expect((await request.post('/api/leads', { data: { ...lead, phone: '1' } })).status()).toBe(400);
  expect((await request.post('/api/leads', { form: lead })).status()).toBe(400);
  expect((await request.post('/api/leads', { data: { ...lead, name: 'x'.repeat(20_000) } })).status()).toBe(400);

  expect((await request.post('/api/leads', { data: { ...lead, name: 'Bot entry', vp_check: 'x' } })).status()).toBe(201);
  expect(await (await request.get('/__outbox')).text()).not.toContain('Bot entry');
});

test('all 10 verticals of life are one tap from the top of the home page, before any form', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Add life to your years.');
  const parts = page.locator('#life a');
  await expect(parts).toHaveCount(10);
  expect((await parts.last().boundingBox())!.y).toBeLessThan((await page.locator('form').first().boundingBox())!.y);
});

test('the explorers respond to clicks', async ({ page }) => {
  await page.goto('/concept');
  await page.getByRole('tab', { name: 'Green Infrastructure' }).click();
  await expect(page.locator('.vx-body')).toContainText('Farmer-led biochar');
  await expect(page.locator('.vx-list').getByRole('tab')).toHaveCount(10);
  await page.goto('/');
  await page.getByRole('tab', { name: '1:00 pm' }).click();
  await expect(page.locator('#daycard')).toContainText('Community lunch');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#daycard')).toContainText('Evening by the water');
});

test('one visitor cannot send enquiries without end, even with made-up addresses', async ({ request }) => {
  // serve-package.mjs replaces x-client-ip as Caddy does, and x-test-visitor stands for the real address.
  const send = (i: number, visitor: string) => request.post('/api/leads', {
    data: { mode: 'member', name: 'Flood', phone: '9876543210', consent: true },
    headers: { 'x-test-visitor': visitor, 'x-forwarded-for': `10.0.0.${i}`, 'x-client-ip': `10.0.1.${i}` },
  }).then((r) => r.status());
  const visitor = `203.0.113.${Date.now() % 250}`;
  const statuses = [];
  for (let i = 0; i < 22; i++) statuses.push(await send(i, visitor));
  expect(statuses.filter((s) => s === 429).length).toBeGreaterThan(0);
  expect(await send(1, '198.51.100.7')).toBe(201);
});

for (const path of PAGES) {
  test(`${path} has one main heading, a description and a name for every control`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await page.locator('meta[name=description]').getAttribute('content'))?.length).toBeGreaterThan(40);
    expect(await page.locator('img:not([alt])').count()).toBe(0);
    for (const control of await page.locator('a[href], button, input:not([type=hidden]):not([aria-hidden]), select, textarea').filter({ visible: true }).all()) await expect(control).toHaveAccessibleName(/\S/);
    for (const data of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(JSON.parse(data)['@type']).toBeTruthy();
  });
}

test('each page has its own title', async ({ request }) => {
  const titles = await Promise.all(PAGES.map(async (path) => (await (await request.get(path)).text()).match(/<title>(.+?)<\/title>/)?.[1]));
  expect(titles.every(Boolean)).toBe(true);
  expect(new Set(titles).size).toBe(PAGES.length);
});

test('a video tour loads only when it is played', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'The test version of Safari cannot play MP4 outside macOS.');
  const videos: string[] = [];
  page.on('request', (r) => { if (r.url().endsWith('.mp4')) videos.push(r.url()); });
  await page.goto('/eco-village', { waitUntil: 'networkidle' });
  expect(videos).toEqual([]);
  const tour = page.getByLabel('Villa and veranda');
  await tour.evaluate((video: HTMLVideoElement) => video.play());
  await expect.poll(() => tour.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
});

test('the home page does not download the banner photos of other pages', async ({ page }) => {
  const photos: string[] = [];
  page.on('request', (r) => { if (r.url().includes('/img/')) photos.push(r.url()); });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(photos.filter((url) => /(terraces|clinic-village|resort-lake|trail)(?!-480)/.test(url))).toEqual([]); // small copies are fine
});

test('the home banner lines up with the logo, and the questions lead to the full list', async ({ page }) => {
  await page.goto('/');
  const left = async (selector: string) => (await page.locator(selector).first().boundingBox())!.x;
  expect(Math.abs(await left('.hero-hook h1') - await left('.nav .brand'))).toBeLessThanOrEqual(1);
  await page.getByText('Where will it be?').click();
  await expect(page.getByText('at Doddenahalli, in Tumakuru district, Karnataka.', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'See all questions' }).click();
  await expect(page).toHaveURL(/\/members#faq$/);
});

test('on a phone, the fixed button appears only where the page offers no other way to join', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const button = page.locator('.sticky-cta');
  await expect(button).toBeHidden();
  await page.locator('#life').scrollIntoViewIfNeeded();
  await page.locator('#life li').nth(9).scrollIntoViewIfNeeded();
  await expect(button).toBeVisible();
  await page.locator('footer .copy').scrollIntoViewIfNeeded();
  await expect(button).toBeHidden();
});

test('the phone menu closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('search and answer engines get the full address of every page', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toMatch(/Allow: \/\n[^]*Sitemap: https:\/\/site\.example\/sitemap\.xml/);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const llms = await (await request.get('/llms.txt')).text();
  for (const path of PAGES.filter((p) => p !== '/thanks')) {
    const address = `https://site.example${path}`;
    expect(sitemap).toContain(`<loc>${address}</loc>`);
    if (!['/privacy', '/cookies', '/terms'].includes(path)) expect(llms).toContain(`(${address})`);
    const html = await (await request.get(path)).text();
    expect(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]).toBe(path === '/' ? 'https://site.example' : address);
    const image = html.match(/property="og:image" content="https:\/\/site\.example([^"]+\.jpg)"/)?.[1];
    expect((await request.get(image!)).headers()['content-type'], path).toBe('image/jpeg');
  }
});

test('the health check answers', async ({ request }) => {
  expect(await (await request.get('/api/health')).json()).toEqual({ ok: true });
});

test('the menu stays on one line on a laptop, and becomes a button before it runs out of room', async ({ page }) => {
  for (const width of [1181, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/resort');
    for (const item of await page.locator('.nav ul a, .nav .wrap > .btn').filter({ visible: true }).all()) expect(await item.evaluate((e) => e.scrollHeight), width.toString()).toBeLessThan(50);
  }
  await page.setViewportSize({ width: 1180, height: 800 });
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
});

for (const [device, width, h1, h2] of [['phone', 390, 34, 28], ['laptop', 1366, 50, 37]] as const) {
  test(`text sizes on a ${device} stay within the usual range for a website`, async ({ page }) => {
    test.slow(); // opens every page in turn
    await page.setViewportSize({ width, height: 800 });
    const largest = (selector: string) => page.locator(selector).evaluateAll((all) => Math.max(0, ...all.map((e) => parseFloat(getComputedStyle(e).fontSize))));
    for (const path of PAGES) {
      await page.goto(path, { waitUntil: 'domcontentloaded' }); // the styles are in by then, the photos are not needed
      expect(await largest('h1'), path).toBeLessThanOrEqual(h1);
      expect(await largest('h2'), path).toBeLessThanOrEqual(h2);
      expect(await largest('body'), path).toBe(16);
    }
  });
}
