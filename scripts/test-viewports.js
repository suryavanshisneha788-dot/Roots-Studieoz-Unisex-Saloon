const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const USER_DATA_DIR = path.join(process.cwd(), 'mobile-audit', 'edge-profile');

const VIEWPORTS = [
  { name: 'Mobile 360px (Galaxy / Compact)', width: 360, height: 740, isMobile: true },
  { name: 'Mobile 375px (iPhone SE)', width: 375, height: 667, isMobile: true },
  { name: 'Mobile 390px (iPhone 12/13/14)', width: 390, height: 844, isMobile: true },
  { name: 'Mobile 414px (iPhone XR / Plus)', width: 414, height: 896, isMobile: true },
  { name: 'Mobile 430px (iPhone 14/15 Pro Max)', width: 430, height: 932, isMobile: true },
  { name: 'Tablet 768px (iPad)', width: 768, height: 1024, isMobile: true },
  { name: 'Desktop 1440px (Laptop / Desktop)', width: 1440, height: 900, isMobile: false },
];

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  console.log('Starting Edge process for responsive testing...');
  const edge = spawn(EDGE_PATH, [
    '--headless=new',
    '--remote-debugging-port=9222',
    `--user-data-dir=${USER_DATA_DIR}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ]);

  let killed = false;
  const cleanup = () => {
    if (!killed) {
      killed = true;
      edge.kill('SIGKILL');
    }
  };
  process.on('exit', cleanup);
  process.on('SIGINT', cleanup);

  // Wait for DevTools port to be ready
  let targets = null;
  for (let i = 0; i < 20; i++) {
    await sleep(400);
    try {
      targets = await fetchJson('http://127.0.0.1:9222/json');
      if (targets && targets.length > 0) break;
    } catch (_) {}
  }

  if (!targets || targets.length === 0) {
    console.error('Failed to connect to Edge DevTools port 9222');
    cleanup();
    process.exit(1);
  }

  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  console.log('Connected to target:', pageTarget.id);

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  let msgId = 1;
  const pending = new Map();

  ws.onmessage = (event) => {
    const res = JSON.parse(event.data);
    if (res.id && pending.has(res.id)) {
      const { resolve, reject } = pending.get(res.id);
      pending.delete(res.id);
      if (res.error) reject(res.error);
      else resolve(res.result);
    }
  };

  const send = (method, params = {}) => {
    return new Promise((resolve, reject) => {
      const id = msgId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  };

  await new Promise((resolve) => (ws.onopen = resolve));

  await send('Page.enable');
  await send('DOM.enable');
  await send('Runtime.enable');

  console.log('Navigating to http://localhost:5173/ ...');
  await send('Page.navigate', { url: 'http://localhost:5173/' });
  await sleep(2500);

  const report = [];

  for (const vp of VIEWPORTS) {
    console.log(`\nTesting: ${vp.name} (${vp.width}x${vp.height})`);

    await send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 2,
      mobile: vp.isMobile,
    });

    await sleep(600);

    // Evaluate layout health
    const evalRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const docW = document.documentElement.scrollWidth;
        const winW = window.innerWidth;
        const hasOverflow = docW > winW + 1;

        // Check for specific overflowing elements
        const all = document.querySelectorAll('*');
        const overflowing = [];
        for (const el of all) {
          const rect = el.getBoundingClientRect();
          if (rect.right > winW + 2) {
            overflowing.push({
              tag: el.tagName,
              cls: el.className || '',
              right: Math.round(rect.right),
              excess: Math.round(rect.right - winW)
            });
            if (overflowing.length >= 5) break;
          }
        }

        const hamburger = document.querySelector('.mobile-toggle');
        const hamburgerVisible = hamburger ? (window.getComputedStyle(hamburger).display !== 'none') : false;

        const desktopNav = document.querySelector('.desktop-nav');
        const desktopNavVisible = desktopNav ? (window.getComputedStyle(desktopNav).display !== 'none') : false;

        const quickBook = document.querySelector('.mobile-quick-book-btn');
        const quickBookVisible = quickBook ? (window.getComputedStyle(quickBook).display !== 'none') : false;

        const readMoreBtn = document.querySelector('.about-read-more-btn');
        const readMoreVisible = readMoreBtn ? (window.getComputedStyle(readMoreBtn).display !== 'none') : false;

        const heroH1 = document.querySelector('.hero-main-title') || document.querySelector('#home h1');
        const heroH1FontSize = heroH1 ? window.getComputedStyle(heroH1).fontSize : 'N/A';

        return {
          winW,
          docW,
          hasOverflow,
          overflowCount: overflowing.length,
          overflowing,
          hamburgerVisible,
          desktopNavVisible,
          quickBookVisible,
          readMoreVisible,
          heroH1FontSize
        };
      })()`,
      returnByValue: true,
    });

    const val = evalRes?.result?.value || evalRes?.value || {};

    // Capture screenshot
    const screenshotRes = await send('Page.captureScreenshot', {
      format: 'png',
    });

    const screenshotPath = path.join(process.cwd(), 'mobile-audit', `viewport-${vp.width}.png`);
    fs.writeFileSync(screenshotPath, Buffer.from(screenshotRes.data, 'base64'));

    console.log(`- Document width: ${val.docW}px | Window width: ${val.winW}px`);
    console.log(`- Horizontal overflow: ${val.hasOverflow ? 'FAIL (' + val.overflowCount + ' items)' : 'PASS (0px overflow)'}`);
    console.log(`- Hamburger menu visible: ${val.hamburgerVisible} | Desktop nav visible: ${val.desktopNavVisible}`);
    console.log(`- Quick Book CTA visible: ${val.quickBookVisible} | Read More toggle: ${val.readMoreVisible}`);
    console.log(`- Hero title font-size: ${val.heroH1FontSize}`);
    console.log(`- Screenshot saved: ${screenshotPath}`);

    report.push({
      viewport: vp.name,
      width: vp.width,
      hasOverflow: val.hasOverflow,
      overflowing: val.overflowing,
      hamburgerVisible: val.hamburgerVisible,
      desktopNavVisible: val.desktopNavVisible,
      quickBookVisible: val.quickBookVisible,
      readMoreVisible: val.readMoreVisible,
      heroH1FontSize: val.heroH1FontSize,
    });
  }

  // Summary
  console.log('\n==================================================');
  console.log('FINAL RESPONSIVE VERIFICATION SUMMARY');
  console.log('==================================================');
  let allPassed = true;
  for (const r of report) {
    const passed = !r.hasOverflow;
    if (!passed) allPassed = false;
    console.log(`${r.viewport.padEnd(42)} | Overflow: ${passed ? 'PASSED (Clean)' : 'FAILED'} | Nav: ${r.hamburgerVisible ? 'Mobile Hamburger' : 'Desktop Bar'}`);
  }
  console.log('==================================================');
  console.log(allPassed ? 'ALL VIEWPORTS PASSED VERIFICATION WITH ZERO OVERFLOW!' : 'SOME VIEWPORTS HAD OVERFLOW.');

  cleanup();
  process.exit(allPassed ? 0 : 1);
}

run().catch((err) => {
  console.error('Error during testing:', err);
  process.exit(1);
});
