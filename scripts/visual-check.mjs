import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://127.0.0.1:5174/encriptador-de-texto-challenge/';
const outDir = path.resolve('screenshots');

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: EDGE, headless: true });

async function open(viewport, colorScheme) {
  const context = await browser.newContext({ viewport, colorScheme, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}

for (const scheme of ['light', 'dark']) {
  const { context, page } = await open({ width: 1440, height: 1000 }, scheme);
  await page.screenshot({ path: path.join(outDir, `desktop-${scheme}.png`), fullPage: true });

  const mascot = page.locator('svg[aria-label*="Camaleón"]').first();
  await mascot.screenshot({ path: path.join(outDir, `mascot-hero-${scheme}.png`) });

  await page.getByLabel('Texto a encriptar o desencriptar').fill('hola mundo');
  await page.getByRole('button', { name: 'Encriptar', exact: true }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(outDir, `result-${scheme}.png`), fullPage: true });
  await context.close();
}

{
  const { context, page } = await open({ width: 390, height: 844 }, 'light');
  await page.screenshot({ path: path.join(outDir, 'mobile-light.png'), fullPage: true });

  const resultPanel = page.locator('section[aria-labelledby="resultado-title"]');
  await resultPanel.screenshot({ path: path.join(outDir, 'mascot-empty-mobile.png') });

  await page.getByRole('button', { name: 'Encriptar', exact: true }).click();
  await page.waitForTimeout(250);
  await resultPanel.screenshot({ path: path.join(outDir, 'mascot-error-mobile.png') });
  await context.close();
}

{
  const { context, page } = await open({ width: 390, height: 844 }, 'dark');
  await page.screenshot({ path: path.join(outDir, 'mobile-dark.png'), fullPage: true });
  await context.close();
}

await browser.close();
console.log('Screenshots listos en', outDir);
