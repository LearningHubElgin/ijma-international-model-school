const { chromium } = require('playwright');

async function verifyEnquireWhatsApp() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto('http://localhost:3005', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForTimeout(800);

  // Open Enquire Now modal
  await page.locator('header button:has-text("Enquire Now")').click();
  await page.waitForTimeout(400);

  const modal = page.locator('div[role="dialog"]');
  // Fill out form
  await modal.locator('input[name="parentName"]').fill('Ahmed Khan');
  await modal.locator('input[name="phone"]').fill('9876543210');
  await modal.locator('input[name="email"]').fill('ahmed@example.com');
  const progSelect = modal.locator('select[name="programme"]');
  const firstOpt = await progSelect.locator('option').nth(1).getAttribute('value');
  await progSelect.selectOption(firstOpt);
  await modal.locator('textarea[name="message"]').fill('Looking for Nursery admission.');

  // Listen for popup window
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    modal.locator('button[type="submit"]:has-text("Submit Enquiry")').click(),
  ]);

  const popupUrl = popup.url();
  console.log('Opened WhatsApp URL:', popupUrl);

  const hasWaNumber = popupUrl.includes('918420098162');
  const hasDetails =
    decodeURIComponent(popupUrl).includes('Ahmed Khan') &&
    decodeURIComponent(popupUrl).includes('9876543210') &&
    decodeURIComponent(popupUrl).includes('Looking for Nursery admission.');

  await page.waitForTimeout(400);
  const waBtnVisible = await page.locator('a:has-text("Open WhatsApp")').isVisible();
  console.log('Has WA number 918420098162:', hasWaNumber);
  console.log('Has submitted details in URL:', hasDetails);
  console.log('Open WhatsApp fallback button visible:', waBtnVisible);

  await browser.close();

  if (!hasWaNumber || !hasDetails || !waBtnVisible) {
    process.exit(1);
  }
  console.log('Enquire Now -> WhatsApp verification passed!');
}

verifyEnquireWhatsApp().catch((err) => {
  console.error(err);
  process.exit(1);
});
