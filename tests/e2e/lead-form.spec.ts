import { expect, test } from '@playwright/test';

const sent = (page: import('@playwright/test').Page) =>
  page.waitForRequest((r) => r.url().endsWith('/api/leads')).then((r) => r.postDataJSON());

// Answered beforehand: otherwise the cookie question can appear under the pointer in the middle of a click.
test.beforeEach(({ page }) => page.addInitScript(() => localStorage.setItem('vp_cookie_choice', 'rejected')));

test('the contact form sends an enquiry about building one and shows the thank-you page', async ({ page }) => {
  await page.goto('/contact?utm_source=facebook&utm_campaign=launch');
  const form = page.locator('#join form');
  await form.getByText('I want to build one').click();
  await form.getByLabel('Full name').fill('Asha Rao');
  await form.getByLabel('Mobile number').fill('98765 43210');
  await form.getByLabel('City').fill('Mysuru');
  await form.getByLabel('What attracts or draws you to Vanaprastha?').fill('A farm of my own');
  await form.getByRole('checkbox').check();
  const request = sent(page);
  await form.getByRole('button', { name: 'Send my details' }).click();
  expect(await request).toMatchObject({ mode: 'dev', name: 'Asha Rao', reason: 'A farm of my own', page: '/contact', utm_source: 'facebook', utm_campaign: 'launch' });
  await expect(page).toHaveURL(/\/thanks$/);
  await expect(page.getByRole('heading', { name: 'Thank you. We have your details.' })).toBeVisible();
});

test('a choice made before the page has finished loading is kept', async ({ page }) => {
  let load = () => {};
  const held = new Promise<void>((resolve) => { load = resolve; });
  await page.route('**/_next/static/**/*.js', async (route) => { await held; await route.continue(); });
  await page.goto('/contact', { waitUntil: 'commit' });
  const form = page.locator('#join form');
  await form.getByText('I want to build one').click();
  await expect(form.getByLabel('Tier of interest')).toBeVisible();
  load();
  await page.waitForLoadState('networkidle');
  await expect(form.getByLabel('I want to build one')).toBeChecked();
  await expect(form.getByLabel('Tier of interest')).toBeVisible();
});

test('the member form keeps the ad source from an earlier page', async ({ page }) => {
  await page.goto('/?utm_campaign=family');
  await page.locator('#for a[href="/members"]').click();
  await expect(page).toHaveURL(/\/members$/);
  const form = page.locator('#join form');
  await form.getByLabel('Full name').fill('Meera');
  await form.getByLabel('Mobile number').fill('+91 98765 43211');
  await form.getByLabel('City').fill('Mysuru');
  await form.getByLabel('Age group').selectOption('45 to 54');
  await expect(form.getByLabel('Tier of interest')).toBeHidden();
  const request = sent(page);
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Join the interest list' }).click();
  expect(await request).toMatchObject({ mode: 'member', age: '45 to 54', utm_campaign: 'family' });
  await expect(page).toHaveURL(/\/thanks$/);
});

test('an enquiry emails the team and confirms to the visitor', async ({ page, request }) => {
  const address = `asha.${Date.now()}.${test.info().project.name}@example.com`;
  await page.goto('/contact');
  const form = page.locator('form.form');
  await form.getByLabel('Full name').fill('Asha Rao');
  await form.getByLabel('Mobile number').fill('9876543210');
  await form.getByLabel('City').fill('Mysuru');
  await form.getByLabel('What attracts or draws you to Vanaprastha?').fill('Fresh food and the night sky');
  await form.getByRole('textbox', { name: 'Email' }).fill('asha@');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Send my details' }).click();
  await expect(form.getByText('Please check this email address.')).toBeVisible();
  await form.getByRole('textbox', { name: 'Email' }).fill(address);
  await form.getByRole('button', { name: 'Send my details' }).click();
  await expect(page).toHaveURL(/\/thanks$/);

  const outbox: { to: string; replyTo?: string; subject: string; text: string }[] = await (await request.get('/__outbox')).json();
  const team = outbox.filter((m) => m.replyTo === address);
  expect(team).toHaveLength(1);
  expect(team[0]).toMatchObject({ to: 'team@example.com', subject: 'New Vanaprastha enquiry: Asha Rao' });
  expect(team[0]!.text).toContain('Mobile: +919876543210');
  expect(team[0]!.text).toContain('Drawn by: Fresh food and the night sky');
  const visitor = outbox.filter((m) => m.to === address);
  expect(visitor).toHaveLength(1);
  expect(visitor[0]!.subject).toBe('We have received your Vanaprastha enquiry');
});

test('mistakes are explained and nothing is sent', async ({ page }) => {
  let requests = 0;
  page.on('request', (r) => { if (r.url().endsWith('/api/leads')) requests++; });
  await page.goto('/developers');
  const form = page.locator('#join form');
  await form.getByLabel('Full name').fill('Ravi');
  await form.getByLabel('Mobile number').fill('12345');
  await form.getByRole('button', { name: 'Send my details' }).click();
  await expect(form.getByText('Enter a 10-digit mobile number')).toBeVisible();
  await expect(form.getByText('Please fill this in.')).toBeVisible();
  await expect(form.getByText('Please tick this box')).toBeVisible();
  await expect(form.getByLabel('Mobile number')).toBeFocused();
  expect(requests).toBe(0);
});

test('a failed request is reported, keeps the answers and can be retried', async ({ page }) => {
  await page.route('**/api/leads', (route) => route.fulfill({ status: 500, json: {} }), { times: 1 });
  await page.goto('/');
  const form = page.locator('#join form');
  await form.getByLabel('Full name').fill('Asha');
  await form.getByLabel('Mobile number').fill('9876543210');
  await form.getByLabel('City').fill('Mysuru');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Join the interest list' }).click();
  await expect(form.getByRole('alert')).toContainText('We could not send your details');
  await expect(form.getByLabel('Full name')).toHaveValue('Asha');
  await form.getByRole('button', { name: 'Join the interest list' }).click();
  await expect(page).toHaveURL(/\/thanks$/);
});
