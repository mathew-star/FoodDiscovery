import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
});

test('the hero search goes to city search', async ({ page }) => {
  const hero = page.locator('#hero');
  await hero.getByRole('searchbox', { name: 'Search a dish, restaurant or area' }).fill('haleem');
  await hero.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/\/hyderabad\/search\?q=haleem$/);
});

test('the app preview steps through a session, and holds still under reduced motion', async ({ page }) => {
  const story = page.getByRole('group', { name: 'A sample walk through the FDN app' });
  await expect(story.getByText('Search a craving')).toBeVisible();
  await expect(story.getByRole('button', { name: 'Pause the app preview' })).toHaveCount(0);

  const next = story.getByRole('button', { name: 'Next screen' });
  for (let i = 0; i < 3; i++) await next.click();
  await expect(story.getByText('Know what to order')).toBeVisible();
  await expect(story.getByText('Directions', { exact: true })).toBeVisible();
});

test('a verdict word explains itself', async ({ page }) => {
  const verdicts = page.getByRole('group', { name: 'Pick a verdict' });
  const skip = verdicts.getByRole('button', { name: /^Skip/ });
  await skip.click();
  await expect(skip).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.lp-rating__row[data-on="true"]')).toHaveAttribute('data-verdict', 'skip');
});

test('battle split stays hidden until a pick', async ({ page }) => {
  const battle = page.getByRole('group', { name: 'Better mutton dum biryani tonight?' });
  await expect(battle.getByText('%')).toHaveCount(0);
  const side = battle.getByRole('button', { name: /Hitech Biryani Co\./ });
  await side.click();
  await expect(side).toHaveAttribute('aria-pressed', 'true');
  await expect(side).toContainText('Your pick');
  await expect(battle.getByText('%')).toHaveCount(2);
});

test('publishes FAQPage structured data', async ({ page }) => {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const faq = blocks.map((block) => JSON.parse(block) as { '@type': string; mainEntity?: unknown[] });
  expect(faq.find((node) => node['@type'] === 'FAQPage')?.mainEntity).toHaveLength(8);
});
