import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const origin = process.env.TEST_ORIGIN || 'http://localhost:3000';
await mkdir('.qa', { recursive: true });
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-gpu',
    '--disable-software-rasterizer',
    '--disable-gpu-compositing',
    '--in-process-gpu',
  ],
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
});
page.setDefaultTimeout(10000);
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
try {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(`${origin}/?utm_source=local-check`);
    await page.locator('header a[href*="utm_source=local-check"]').waitFor();
    for (const attempt of [1, 2]) {
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: 'instant' }),
      );
      await page
        .getByRole('link', { name: 'See How It Works', exact: false })
        .click();
      await page.waitForFunction(
        () => {
          const demo = document.getElementById('demo');
          const offset = parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop,
          );
          return (
            demo && Math.abs(demo.getBoundingClientRect().top - offset) <= 2
          );
        },
        undefined,
        { timeout: 5000 },
      );
      assert.equal(new URL(page.url()).hash, '#demo');
      console.log(`PASS See How It Works click ${attempt} at ${width}px`);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${origin}/?utm_source=local-check`);
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.locator('header a[href*="utm_source=local-check"]').waitFor();
  await page.screenshot({ path: '.qa/home-desktop.png', fullPage: true });
  const demo = page.getByRole('tablist');
  const panel = page.getByRole('tabpanel');
  await panel.getByRole('button', { name: 'View back of card' }).click();
  assert.ok(await panel.getByText('Thoughtful spaces.').isVisible());
  await panel.getByRole('button', { name: 'View front of card' }).click();
  await demo.getByRole('tab', { selected: true }).press('ArrowDown');
  assert.ok(
    await panel.getByText('Example details for illustration').isVisible(),
  );
  await demo.locator('#demo-tab-1').press('ArrowDown');
  assert.equal(
    await demo.getByRole('tab', { selected: true }).textContent(),
    '03Keep the context',
  );
  await demo.locator('#demo-tab-3').click();
  assert.ok(await page.getByText('You review and send. Always.').isVisible());
  await page
    .getByRole('button', { name: /Does Dovvy send emails automatically\?/ })
    .click();
  assert.ok(
    await page
      .getByText('No. Dovvy creates personalized follow-up drafts.', {
        exact: false,
      })
      .isVisible(),
  );
  console.log(
    'PASS card flip, demo keyboard navigation, review and draft stages, FAQ, campaign attribution',
  );
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/how-it-works',
      '/pricing',
      '/your-data',
      '/about',
      '/contact',
      '/privacy',
      '/terms',
      '/data-deletion',
    ]) {
      await page.goto(`${origin}${path}`);
      await page.getByRole('heading', { level: 1 }).waitFor();
      const overflow = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }));
      assert.ok(
        overflow.content <= overflow.viewport + 1,
        `Overflow on ${path} at ${width}: ${JSON.stringify(overflow)}`,
      );
      if (path === '/' && width <= 640) {
        const preview = await page.locator('.hero-preview').boundingBox();
        assert.ok(
          preview && preview.x >= 0 && preview.x + preview.width <= width,
          `Mobile product preview must fit at ${width}px`,
        );
      }
    }
    console.log(`PASS all nine routes at ${width}px: no horizontal overflow`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin);
  await page.screenshot({ path: '.qa/home-mobile.png', fullPage: true });
  await page.screenshot({ path: '.qa/home-mobile-viewport.png' });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  assert.ok(
    await page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .isVisible(),
  );
  await page.keyboard.press('Escape');
  assert.equal(
    await page
      .getByRole('button', { name: 'Open navigation' })
      .getAttribute('aria-expanded'),
    'false',
  );
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Pricing' })
    .click();
  await page.waitForURL('**/pricing');
  assert.equal(
    await page
      .getByRole('button', { name: 'Open navigation' })
      .getAttribute('aria-expanded'),
    'false',
  );
  await page.goto(`${origin}/contact?topic=Privacy`);
  const topic = page.getByRole('combobox', { name: 'What’s on your mind?' });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await topic.filter({ hasText: 'Privacy' }).waitFor();
    await topic.click();
    assert.ok(await page.getByRole('listbox').isVisible());
    assert.equal(
      await page
        .getByRole('option', { name: 'Privacy', exact: true })
        .getAttribute('aria-selected'),
      'true',
    );
    await page.screenshot({ path: `.qa/contact-dropdown-${width}.png` });
    await topic.press('ArrowDown');
    await topic.press('Enter');
    assert.equal(await topic.innerText(), 'Partnership');
    await topic.click();
    await topic.press('End');
    await topic.press('b');
    await topic.press('Enter');
    assert.equal(await topic.innerText(), 'Billing');
    await topic.click();
    await topic.press('Home');
    await topic.press('Escape');
    assert.equal(await topic.getAttribute('aria-expanded'), 'false');
    assert.equal(await topic.innerText(), 'Billing');
    await topic.click();
    await page.locator('.site-header').click({ position: { x: 4, y: 4 } });
    assert.equal(await topic.getAttribute('aria-expanded'), 'false');
    await topic.click();
    await page.getByRole('option', { name: 'Privacy', exact: true }).click();
    assert.equal(await topic.innerText(), 'Privacy');
    assert.equal(
      await page.locator('input[name="topic"]').inputValue(),
      'Privacy',
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    assert.equal(overflow, false, `Contact dropdown must fit at ${width}px`);
  }
  console.log(
    'PASS contact dropdown selection, keyboard, typeahead, dismissal, and form value at desktop and mobile sizes',
  );
  await page.getByLabel('Your name').fill('Demo Visitor');
  await page.getByLabel('Email address').fill('visitor@example.test');
  await page
    .getByLabel('Your message')
    .fill('Checking the local unconfigured form behavior.');
  await page.getByRole('checkbox').check();
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 503,
      json: {
        message: 'Your message was not sent. Please email support@dovvy.ca.',
      },
    }),
  );
  const submission = page.waitForRequest(
    (request) =>
      request.url().endsWith('/api/contact') && request.method() === 'POST',
  );
  await page.getByRole('button', { name: 'Send message' }).click();
  assert.equal((await submission).postDataJSON().topic, 'Privacy');
  await page
    .getByRole('alert')
    .filter({ hasText: 'Your message was not sent' })
    .waitFor();
  console.log(
    'PASS mobile menu, Escape focus return, route navigation, and contact error state',
  );
  assert.deepEqual(errors, [], 'Browser runtime errors');
  console.log('PASS no browser runtime errors');
} finally {
  await browser.close();
}
