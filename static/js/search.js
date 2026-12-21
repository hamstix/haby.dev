const search = document.querySelector('#site-search');
const query = document.querySelector('#search-query');
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');
const summary = search.querySelector('summary');
let index;
let loading;
let previousFocus = summary;

function words(text) {
  return text.toLowerCase().match(/[\p{L}\p{N}_]+/gu) || [];
}

// Tokenize once per opening of the index. Keep technical identifiers intact.
function prepareIndex(records) {
  return records.map(page => ({ ...page, titleWords: words(page.title), bodyWords: words(page.text) }));
}

function rankPages(records, terms) {
  const phrase = terms.join(' ');
  return records.map(page => {
    let score = page.titleWords.join(' ') === phrase ? 100 : 0;
    if (page.titleWords.join(' ').includes(phrase)) score += 30;
    for (const term of terms) {
      const titleExact = page.titleWords.includes(term);
      const titlePrefix = page.titleWords.some(word => word.startsWith(term));
      const bodyExact = page.bodyWords.filter(word => word === term).length;
      const bodyPrefix = page.bodyWords.some(word => word.startsWith(term));
      if (!titlePrefix && !bodyPrefix) return { page, score: -1 };
      score += titleExact ? 20 : titlePrefix ? 10 : 0;
      score += bodyExact ? 4 + Math.min(3, bodyExact / Math.max(1, page.bodyWords.length) * 100) : bodyPrefix ? 1 : 0;
    }
    return { page, score };
  }).filter(match => match.score >= 0)
    .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title) || a.page.url.localeCompare(b.page.url))
    .map(match => match.page);
}

function renderResults() {
  if (!index) return;
  const terms = words(query.value);
  results.replaceChildren();
  if (!terms.length) {
    status.textContent = 'Enter a word or phrase to search the documentation.';
    return;
  }
  const matches = rankPages(index, terms);
  status.textContent = matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'}.` : 'No results.';
  for (const page of matches) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = page.url;
    link.textContent = page.title;
    item.append(link);
    results.append(item);
  }
}

async function loadIndex() {
  const response = await fetch(search.dataset.index);
  if (!response.ok) throw new Error('Search index unavailable');
  return prepareIndex(await response.json());
}

search.addEventListener('toggle', async () => {
  if (!search.open) return;
  if (!index) {
    status.textContent = 'Loading documentation index…';
    try {
      loading ??= loadIndex();
      index = await loading;
      query.disabled = false;
    } catch {
      loading = undefined;
      status.textContent = 'Search is unavailable. Use the Docs link to browse the documentation.';
      return;
    }
  }
  // Do not steal focus after the reader has left a slow-loading search.
  if (search.open && search.contains(document.activeElement)) query.focus();
  renderResults();
});
query.addEventListener('input', renderResults);
summary.addEventListener('click', () => { if (!search.open) previousFocus = summary; });
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || document.querySelector('dialog[open]')) return;
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!search.open) {
      previousFocus = document.activeElement;
      search.open = true;
    }
    if (index) query.focus();
    else summary.focus();
  } else if (event.key === 'Escape' && search.open && search.contains(document.activeElement)) {
    event.preventDefault();
    search.open = false;
    previousFocus.focus({ preventScroll: true });
  }
});
