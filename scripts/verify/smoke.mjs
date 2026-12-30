#!/usr/bin/env node
// Smoke test contra um servidor já em execução: erros, status e rolagem horizontal.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const routes = (process.env.ROUTES ?? '/,/blog,/projetos,/projetos/c7n').split(',');
const out = new URL('./out/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
});
let failures = 0;

for (const [size, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  for (const route of routes) {
    const page = await browser.newPage({ viewport: { width, height } });
    const problems = [];
    page.on('pageerror', (e) => problems.push(e.message));
    const res = await page.goto(base + route, { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    if (!res?.ok()) problems.push(`HTTP ${res?.status()}`);
    // body usa overflow-x hidden: procura elementos que passam da largura da tela,
    // ignorando menus fixos fora da tela e áreas que já cortam ou rolam o próprio conteúdo
    const wide = await page.evaluate(() => {
      const contained = (el) => {
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          const style = getComputedStyle(n);
          if (style.position === 'fixed') return true;
          if (n !== el && style.overflowX !== 'visible') return true;
        }
        return false;
      };
      return [...document.querySelectorAll('body *')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > window.innerWidth + 1 && !contained(el);
        })
        .slice(0, 3)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 3).join('.')}`)
        .join(', ');
    });
    if (wide) problems.push(`ultrapassa a largura da tela: ${wide}`);
    await page.screenshot({ path: `${out}${size}${route.replace(/\//g, '_')}.png`, fullPage: true });
    console.log(`${problems.length ? 'FAIL' : 'ok'} ${size} ${route}`, problems.join(' | '));
    failures += problems.length ? 1 : 0;
    await page.close();
  }
}

await browser.close();
process.exit(failures ? 1 : 0);
