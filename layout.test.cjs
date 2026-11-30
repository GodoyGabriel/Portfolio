const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('portfolio/index.html', 'utf8');
const css = fs.readFileSync('portfolio/styles.css', 'utf8');

test('sticky header background spans viewport while its content stays aligned', () => {
  assert.ok(/<header class="site-header">\s*<div class="header-inner wrap">/.test(html), 'header must separate full-width background from inner container');
  assert.match(css, /\.header-inner\{[^}]*display:flex/);
  assert.match(css, /\.site-header\{[^}]*position:sticky/);
});

test('Forja case uses a local, accessible product image and keeps the public destination', () => {
  assert.ok(html.includes('class="product-showcase"'), 'visual case is missing');
  assert.ok(/src="\.\/forja-panel\.webp"[^>]*alt="[^"]+"/.test(html), 'product image needs a local source and alt text');
  assert.ok(html.includes('href="https://info.forja.team/"'));
  assert.ok(fs.statSync('portfolio/forja-panel.webp').size > 0);
});
