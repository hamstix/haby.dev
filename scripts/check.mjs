import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { join } from 'node:path';

const read = file => readFileSync(join('public', file), 'utf8');
const pages = readdirSync('public', { recursive: true }).filter(f => f.endsWith('.html'));
assert.match(read('index.html'), /<a href="?\/docs\/getting-started\//);
assert.match(read('docs/getting-started/index.html'), /app-login/);
assert.match(read('docs/getting-started/index.html'), /edit\/main\/content\/en\/docs\/getting-started.md/);
for (const page of pages) {
  const html = read(page);
  assert.doesNotMatch(html, /[A-Z]:(?:%5c|[\\/])Projects|ZgotmplZ/i, page);
  for (const [, path] of html.matchAll(/(?:href|src)="?(\/(?!\/)[^"\s>#?]*)/g)) {
    const target = path.endsWith('/') ? path + 'index.html' : path;
    assert.ok(existsSync(join('public', decodeURI(target))), page + ' links to missing ' + target);
  }
}
console.log('Checked local links on ' + pages.length + ' HTML pages.');
