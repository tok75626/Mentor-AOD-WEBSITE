import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.error('PAGE ERROR STACK:', err.stack || err.message || err));
  page.on('error', err => console.error('PAGE CRASH:', err.toString()));

  console.log('Navigating to http://localhost:5173...');
  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 5000 });
  } catch (e) {
    console.error('Navigation error:', e.message);
  }

  const content = await page.content();
  console.log('DOM Content Length:', content.length);
  // print root div html if present
  const rootHtml = await page.evaluate(() => {
    const el = document.getElementById('root');
    return el ? el.innerHTML : 'No root element found';
  });
  console.log('Root element content:', rootHtml);

  await browser.close();
})();
