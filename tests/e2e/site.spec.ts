import { expect, test } from '@playwright/test';

const PAGES = ['/', '/concept', '/resort', '/clinic', '/projects', '/journal', '/journal/the-earth-nest-principle', '/contact', '/members', '/developers', '/thanks', '/privacy', '/cookies', '/terms'];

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
    '/blog': '/journal', '/blog/why-we-chose-this-land': '/journal/why-we-chose-this-land',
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

test('the explorers respond to clicks', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: 'Namma Clinic' }).click();
  await expect(page.locator('.vx-body')).toContainText('Emergency triage');
  await page.getByRole('tab', { name: '1:00 pm' }).click();
  await expect(page.locator('#daycard')).toContainText('Community lunch');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#daycard')).toContainText('Evening by the water');
});

test('one visitor cannot send enquiries without end, even with made-up addresses', async ({ request }) => {
  const send = (i: number, visitor: string) => request.post('/api/leads', {
    data: { mode: 'member', name: 'Flood', phone: '9876543210', consent: true },
    headers: { 'x-forwarded-for': `10.0.0.${i}, ${visitor}`, 'x-client-ip': `10.0.1.${i}` },
  }).then((r) => r.status());
  const visitor = `203.0.113.${Date.now() % 250}`;
  const statuses = [];
  for (let i = 0; i < 22; i++) statuses.push(await send(i, visitor));
  expect(statuses.filter((s) => s === 429).length).toBeGreaterThan(0);
  expect(await send(1, '198.51.100.7')).toBe(201);
});

test('each page has one main heading, its own title and description, and a name for every control', async ({ page }) => {
  const titles = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    await expect(page.locator('h1'), path).toHaveCount(1);
    titles.add(await page.title());
    expect((await page.locator('meta[name=description]').getAttribute('content'))?.length, path).toBeGreaterThan(40);
    expect(await page.locator('img:not([alt])').count(), path).toBe(0);
    for (const control of await page.locator('a[href], button, input:not([type=hidden]):not([aria-hidden]), select').filter({ visible: true }).all()) await expect(control, path).toHaveAccessibleName(/\S/);
    for (const data of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(JSON.parse(data)['@type'], path).toBeTruthy();
  }
  expect(titles.size).toBe(PAGES.length);
});
