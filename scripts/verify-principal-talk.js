const { chromium } = require('playwright');
const path = require('path');

async function verifyPrincipalTalk() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  });

  const brainDir = 'C:/Users/Saumajeet/.gemini/antigravity/brain/0d035553-2e87-4996-909e-d333b0242986';

  // 1. Desktop check
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto('http://localhost:3005', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(800);

  await desktop.locator('nav a:has-text("About Us")').hover();
  await desktop.waitForTimeout(400);
  const dropdownHasLink = await desktop.locator('nav a:has-text("Principal\'s Talk")').isVisible();
  console.log("About Us dropdown has Principal's Talk:", dropdownHasLink);

  await desktop.goto('http://localhost:3005/about-us/principal-talk', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(1000);
  const text = await desktop.locator('main').innerText();
  const hasName = text.includes('Dr. Sarfraz Adi');
  const hasEnglish = text.includes('nurturing curious thinkers, compassionate leaders');
  const hasArabic = text.includes('رسالتنا تتجاوز');
  const imgLoaded = await desktop.locator('main img').first().evaluate((img) => img.complete && img.naturalWidth > 0);
  console.log('Has Name:', hasName, 'Has English:', hasEnglish, 'Has Arabic:', hasArabic, 'Photo loaded:', imgLoaded);

  await desktop.screenshot({ path: path.join(brainDir, 'ijma_principal_talk_desktop.png') });

  // 2. Mobile check
  const mobileContext = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  const mobile = await mobileContext.newPage();
  await mobile.goto('http://localhost:3005/about-us/principal-talk', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await mobile.waitForTimeout(1000);
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log("Mobile Principal's Talk horizontal overflow:", overflow);

  await mobile.locator('text=Dr. Sarfraz Adi').scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(400);
  await mobile.screenshot({ path: path.join(brainDir, 'ijma_principal_talk_mobile.png') });

  await browser.close();

  if (!dropdownHasLink || !hasName || !hasEnglish || !hasArabic || !imgLoaded || overflow) {
    process.exit(1);
  }
  console.log("Principal's Talk verification passed!");
}

verifyPrincipalTalk().catch((err) => {
  console.error(err);
  process.exit(1);
});
