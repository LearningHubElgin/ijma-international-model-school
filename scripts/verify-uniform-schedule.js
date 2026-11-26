const { chromium } = require('playwright');
const path = require('path');

async function verifyUniformSchedule() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  });

  const brainDir = 'C:/Users/Saumajeet/.gemini/antigravity/brain/0d035553-2e87-4996-909e-d333b0242986';

  // 1. Desktop check
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto('http://localhost:3005', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(800);

  await desktop.locator('nav a:has-text("Campus Life")').hover();
  await desktop.waitForTimeout(400);
  const dropdownHasLink = await desktop.locator('nav a:has-text("Uniform, Age & Schedule")').isVisible();
  console.log('Campus Life dropdown has Uniform, Age & Schedule:', dropdownHasLink);

  await desktop.goto('http://localhost:3005/campus-life/uniform-schedule', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(800);
  const text = await desktop.locator('main').innerText();
  const hasBoysGirls = text.includes('Full sleeve shirt and full Pant') && text.includes('Full Sleeve Shalwar Suits and Scarf');
  const hasAgeXII = text.includes('Class XII') && text.includes('17+');
  const hasFriday = text.includes('CLASS LKG TO CLASS IV') && text.includes('8.00 am to 12.00 noon');
  console.log('Has Boys & Girls Uniform:', hasBoysGirls);
  console.log('Has Class XII 17+:', hasAgeXII);
  console.log('Has Friday Schedule:', hasFriday);

  await desktop.screenshot({ path: path.join(brainDir, 'ijma_uniform_schedule_desktop.png') });
  await desktop.locator('text=Age Group (Class-Wise)').scrollIntoViewIfNeeded();
  await desktop.waitForTimeout(400);
  await desktop.screenshot({ path: path.join(brainDir, 'ijma_uniform_schedule_desktop_tables.png') });

  // 2. Mobile check
  const mobileContext = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  const mobile = await mobileContext.newPage();
  await mobile.goto('http://localhost:3005/campus-life/uniform-schedule', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await mobile.waitForTimeout(800);
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log('Mobile Uniform & Schedule horizontal overflow:', overflow);

  await mobile.screenshot({ path: path.join(brainDir, 'ijma_uniform_schedule_mobile.png') });
  await mobile.locator('text=School Schedule').scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(400);
  await mobile.screenshot({ path: path.join(brainDir, 'ijma_uniform_schedule_mobile_schedule.png') });

  await browser.close();
  if (!dropdownHasLink || !hasBoysGirls || !hasAgeXII || !hasFriday || overflow) {
    process.exit(1);
  }
  console.log('Uniform, Age & Schedule verification passed!');
}

verifyUniformSchedule().catch((err) => {
  console.error(err);
  process.exit(1);
});
