const { chromium } = require('playwright');
const path = require('path');

async function verifyProspectus() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  });

  const brainDir = 'C:/Users/Saumajeet/.gemini/antigravity/brain/0d035553-2e87-4996-909e-d333b0242986';

  // 1. Desktop check: Header nav link & single-row fit + /prospectus page
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktop.goto('http://localhost:3005', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(800);

  const navLinkVisible = await desktop.locator('header nav a:has-text("Prospectus (2026)")').isVisible();
  const headerOverflow = await desktop.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log('Navbar has Prospectus (2026):', navLinkVisible, 'Desktop overflow:', headerOverflow);

  await desktop.screenshot({ path: path.join(brainDir, 'ijma_header_with_prospectus_nav.png'), clip: { x: 0, y: 0, width: 1440, height: 165 } });

  await desktop.goto('http://localhost:3005/prospectus', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await desktop.waitForTimeout(1000);

  const pageText = await desktop.locator('main').innerText();
  const hasBothTitles =
    pageText.includes('IJMA School Prospectus (2027 Edition)') &&
    pageText.includes('Admission Handbill (2026)');

  // Verify both PDFs return HTTP 200 and application/pdf
  const pdf1Status = await desktop.evaluate(async () => {
    const r = await fetch('/assets/ijma/documents/prospectus-2027.pdf', { method: 'HEAD' });
    return { status: r.status, type: r.headers.get('content-type') };
  });
  const pdf2Status = await desktop.evaluate(async () => {
    const r = await fetch('/assets/ijma/documents/handbill-2026.pdf', { method: 'HEAD' });
    return { status: r.status, type: r.headers.get('content-type') };
  });
  console.log('Has both PDF titles:', hasBothTitles);
  console.log('PDF 1 (Prospectus 2027):', pdf1Status);
  console.log('PDF 2 (Handbill 2026):', pdf2Status);

  await desktop.screenshot({ path: path.join(brainDir, 'ijma_prospectus_page_desktop.png') });

  // 2. Mobile check (375x812)
  const mobileContext = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
    hasTouch: true,
  });
  const mobile = await mobileContext.newPage();
  await mobile.goto('http://localhost:3005/prospectus', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await mobile.waitForTimeout(800);
  const mobileOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log('Mobile Prospectus overflow:', mobileOverflow);
  await mobile.screenshot({ path: path.join(brainDir, 'ijma_prospectus_page_mobile.png') });

  await browser.close();

  if (
    !navLinkVisible ||
    headerOverflow ||
    !hasBothTitles ||
    pdf1Status.status !== 200 ||
    pdf2Status.status !== 200 ||
    mobileOverflow
  ) {
    process.exit(1);
  }
  console.log('Prospectus & Handbill verification passed!');
}

verifyProspectus().catch((err) => {
  console.error(err);
  process.exit(1);
});
