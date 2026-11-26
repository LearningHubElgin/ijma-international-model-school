const { chromium } = require('playwright');
const path = require('path');

async function verifyGeneralRules() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  });

  const brainDir = 'C:/Users/Saumajeet/.gemini/antigravity/brain/0d035553-2e87-4996-909e-d333b0242986';

  // 1. Desktop check: Campus Life dropdown + /campus-life/general-rules
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto('http://localhost:3005', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(800);

  await desktop.locator('nav a:has-text("Campus Life")').hover();
  await desktop.waitForTimeout(400);
  const dropdownHasGeneralRules = await desktop.locator('nav a:has-text("General Rules")').isVisible();
  console.log('Campus Life dropdown has General Rules:', dropdownHasGeneralRules);

  await desktop.goto('http://localhost:3005/campus-life/general-rules', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(1000);
  const desktopRulesText = await desktop.locator('main').innerText();
  const hasRule1 = desktopRulesText.includes('Special attention is given to ensure high standard of education');
  const hasRule18 = desktopRulesText.includes('Parents need to sign the report card and attend the PTM when requested');
  console.log('Desktop General Rules page has Rule 1 & Rule 18:', hasRule1 && hasRule18);

  await desktop.screenshot({ path: path.join(brainDir, 'ijma_general_rules_desktop.png') });

  // 2. Mobile check (375x812)
  const mobileContext = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  const mobile = await mobileContext.newPage();
  await mobile.goto('http://localhost:3005/campus-life/general-rules', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await mobile.waitForTimeout(1000);

  const hasHorizontalOverflow = await mobile.evaluate(() => {
    return document.documentElement.scrollWidth > window.innerWidth;
  });
  console.log('Mobile General Rules horizontal overflow:', hasHorizontalOverflow);

  await mobile.screenshot({ path: path.join(brainDir, 'ijma_general_rules_mobile.png'), fullPage: false });
  await mobile.locator('text=All 18 General Rules').scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(400);
  await mobile.screenshot({ path: path.join(brainDir, 'ijma_general_rules_mobile_list.png'), fullPage: false });

  await browser.close();

  if (!dropdownHasGeneralRules || !hasRule1 || !hasRule18 || hasHorizontalOverflow) {
    process.exit(1);
  }
  console.log('General Rules verification passed!');
}

verifyGeneralRules().catch((err) => {
  console.error(err);
  process.exit(1);
});
