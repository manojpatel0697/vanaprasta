import { expect, test } from '@playwright/test';

test('a farm and a home are designed, kept between pages and sent to the team', async ({ page, request }) => {
  const address = `studio.${Date.now()}.${test.info().project.name}@example.com`;
  await page.goto('/farm-studio');
  const farm = page.locator('#output');
  await expect(farm.getByRole('status')).toHaveText('20 plants chosen');
  await expect(page.getByText('planned for every farm')).toBeVisible();
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(farm.getByRole('status')).toHaveText('No plants chosen yet.');
  await page.getByRole('checkbox', { name: 'Mango' }).check();
  await page.getByRole('radio', { name: '10 guntas' }).check();
  await page.getByRole('checkbox', { name: 'Blueberries' }).check();
  await expect(farm.getByText('Blueberries')).toBeVisible();
  await expect(farm.getByRole('heading', { name: 'Two connected GrowBoxes' })).toBeVisible();

  await farm.getByRole('link', { name: 'Design your home' }).click();
  await expect(page).toHaveURL(/\/home-studio$/);
  await page.getByRole('radio', { name: 'Mud house' }).check();
  await page.getByRole('radio', { name: 'Planted courtyard' }).check();
  await expect(page.locator('#output').getByRole('status')).toHaveText('A mud house around a planted courtyard. It has polished Araish lime walls and red oxide floors.');

  await expect(page.getByRole('radio', { name: '10 guntas' })).toBeChecked(); // the plot is shared by both studios
  await expect(page.locator('#output')).toContainText('about 1,100 sq ft');

  await page.reload();
  await expect(page.getByRole('radio', { name: 'Mud house' })).toBeChecked();
  const form = page.locator('#join form');
  await expect(form.getByText('Your farm and home designs')).toBeVisible();
  await form.getByLabel('Full name').fill('Asha Rao');
  await form.getByLabel('Mobile number').fill('9876543210');
  await form.getByRole('textbox', { name: 'Email' }).fill(address);
  await form.getByLabel('City').fill('Mysuru');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Send my details' }).click();
  await expect(page).toHaveURL(/\/thanks$/);

  const outbox: { replyTo?: string; text: string }[] = await (await request.get('/__outbox')).json();
  const text = outbox.find((m) => m.replyTo === address)?.text;
  expect(text).toContain('Farm design: 10 guntas (Garden Streets). Two connected GrowBoxes. Fruit trees: Mango. Berries: Blueberries');
  expect(text).toContain('Home design: 10 guntas (Garden Streets), home covering about 1,100 sq ft. A mud house around a planted courtyard');
});

test('a design can be left out of the enquiry', async ({ page }) => {
  await page.goto('/farm-studio');
  await page.getByRole('link', { name: 'Send this farm to our team' }).click();
  const note = page.locator('#join .designs');
  await expect(note).toContainText('Your farm design');
  await note.getByRole('button', { name: 'Leave it out' }).click();
  await expect(note).toBeHidden();
});
