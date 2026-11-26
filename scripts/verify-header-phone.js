const { chromium } = require('playwright');
const path = require('path');

async function verifyHeaderPhone() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  });

  const brainDir = 'C:/Users/Saumajeet/.gemini/antigravity/brain/0d035553-2e87-4996-909e-d333b0242986';
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto('http://localhost:3005', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForTimeout(1500);

  const topBarText = await page.locator('body').innerText();
  const hasNewPhone = topBarText.includes('8420098162 / 7549855755');
  const hasOldPhone = topBarText.includes('99038');
  const hasNewEmail = topBarText.includes('ijmaims2022@gmail.com');
  const hasOldEmail = topBarText.includes('info@ijmaschool.com');
  console.log('Has new phone (8420098162 / 7549855755):', hasNewPhone);
  console.log('Has old phone (99038):', hasOldPhone);
  console.log('Has new email (ijmaims2022@gmail.com):', hasNewEmail);
  console.log('Has old email (info@ijmaschool.com):', hasOldEmail);

  const headerScreenshot = path.join(brainDir, 'ijma_header_logo_and_phone_updated.png');
  await page.screenshot({ path: headerScreenshot, clip: { x: 0, y: 0, width: 1440, height: 150 } });
  console.log('Saved header screenshot to:', headerScreenshot);

  await browser.close();
  if (!hasNewPhone || hasOldPhone || !hasNewEmail || hasOldEmail) {
    process.exit(1);
  }
}

verifyHeaderPhone().catch((err) => {
  console.error(err);
  process.exit(1);
});
