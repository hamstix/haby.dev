import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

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

const languageSources = 'content/en';
const translations = 'content/ru';
const files = root => readdirSync(root, { recursive: true }).filter(f => f.endsWith('.md'));
const englishFiles = files(languageSources);
const russianFiles = files(translations);
const normalized = file => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const route = file => '/' + file.replaceAll('\\', '/').replace(/(^|\/)_index\.md$/, '$1').replace(/\.md$/, '/');
for (const file of russianFiles) {
  const englishPath = join(languageSources, file);
  assert.ok(existsSync(englishPath), 'Translation has no English source: ' + file);
  const bytes = Buffer.from(normalized(englishPath), 'utf8');
  const expected = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
  const source = normalized(join(translations, file)).match(/^englishSource: ([a-f0-9]{40})$/m)?.[1];
  assert.equal(source, expected, 'Stale translation: ' + file + '. Review the English source and update englishSource.');
}
for (const file of englishFiles) {
  if (!russianFiles.includes(file)) console.warn('Missing Russian translation: ' + file);
  const page = route(file);
  const translated = '/ru' + page;
  const html = read(page.slice(1) + 'index.html');
  assert.match(html, /<html lang="?en/);
  if (!russianFiles.includes(file)) {
    assert.ok(!existsSync(join('public', translated.slice(1), 'index.html')), 'Unexpected Russian page for ' + page);
    assert.match(html, /translation is unavailable/);
    const ancestors = page.split('/').filter(Boolean);
    ancestors.pop();
    let nearest = '/ru/';
    while (ancestors.length) {
      const candidate = '/' + ancestors.join('/') + '/';
      if (russianFiles.some(source => route(source) === candidate)) {
        nearest = '/ru' + candidate;
        break;
      }
      ancestors.pop();
    }
    assert.ok(html.includes('class=language-fallback-current href=' + page), 'Missing English fallback link: ' + page);
    assert.ok(html.includes('class=language-fallback-section href=' + nearest + ' hreflang=ru'), 'Missing nearest translated section: ' + page);
    continue;
  }
  const russianHtml = read(translated.slice(1) + 'index.html');
  assert.match(russianHtml, /<html lang="?ru/);
  for (const [body, own, other] of [[html,page,translated],[russianHtml,translated,page]]) {
    assert.ok(body.includes('rel=canonical href=https://haby.dev'+own), 'Canonical: ' + own);
    assert.ok(body.includes('href=https://haby.dev'+other), 'Missing alternate: ' + own);
    assert.ok(body.includes('href='+other+' hreflang='), 'Missing language link: ' + own);
  }
  if (page === '/' || page === '/docs/') {
    assert.doesNotMatch(html, /class=suggest-edit/, 'Unexpected English edit action: ' + page);
    assert.doesNotMatch(russianHtml, /class=suggest-edit/, 'Unexpected Russian edit action: ' + page);
  } else {
    const sourceFile = file.replaceAll('\\','/');
    assert.ok(html.includes('edit/main/content/en/' + sourceFile), 'English edit link: ' + page);
    assert.ok(russianHtml.includes('edit/main/content/ru/' + sourceFile), 'Russian edit link: ' + page);
  }
}
const englishIndex = JSON.parse(read('index.json'));
const russianIndex = JSON.parse(read('ru/index.json'));
assert.ok(englishIndex.every(page => page.url.startsWith('/docs/')), 'English index isolation');
assert.ok(russianIndex.every(page => page.url.startsWith('/ru/docs/')), 'Russian index isolation');
for (const entry of englishIndex) {
  if (!existsSync(join('public', 'ru' + entry.url, 'index.html'))) continue;
  const counterpart = russianIndex.find(page => page.url === '/ru' + entry.url);
  assert.ok(counterpart, 'Missing Russian search entry: ' + entry.url);
  assert.match(counterpart.text, /[А-Яа-яЁё]/, counterpart.url);
}
const pinnedExample = readFileSync('examples/application-with-configuration-slots.json');
assert.deepEqual(readFileSync('public/examples/application-with-configuration-slots.json'), pinnedExample);
console.log('Checked ' + russianFiles.length + ' translation revisions, route pairs, language links, indexes and shared example bytes.');

const dictionaryKeys = language => [...readFileSync('i18n/' + language + '.yaml', 'utf8').matchAll(/^([a-z0-9-]+):/gm)].map(match => match[1]).sort();
const englishKeys = dictionaryKeys('en');
const russianKeys = dictionaryKeys('ru');
assert.equal(new Set(englishKeys).size, englishKeys.length, 'Duplicate English UI keys');
assert.equal(new Set(russianKeys).size, russianKeys.length, 'Duplicate Russian UI keys');
assert.deepEqual(russianKeys, englishKeys, 'Missing localized UI strings');
