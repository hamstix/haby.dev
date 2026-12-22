const search = document.querySelector('#site-search');
const query = document.querySelector('#search-query');
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');
const searchTrigger = document.querySelector('.find');
const sections = document.querySelector('.section-list');
let index;
let loading;
let previousFocus = searchTrigger;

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
  const matches = terms.length ? rankPages(index, terms) :
    index.filter(page => page.suggestion).sort((a, b) => a.suggestion - b.suggestion);
  status.textContent = terms.length ?
    (matches.length ? (matches.length === 1 ? search.dataset.result : search.dataset.results).replace("{count}", matches.length) : search.dataset.empty) :
    search.dataset.suggestions;
  for (const page of matches) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = page.url;
    if (page.ancestors.length) {
      const path = document.createElement('small');
      path.textContent = page.ancestors.join(' › ');
      link.append(path);
    }
    link.append(page.title);
    item.append(link);
    results.append(item);
  }
  results.scrollTop = 0;
}

async function loadIndex() {
  const response = await fetch(search.dataset.index);
  if (!response.ok) throw new Error('Search index unavailable');
  return prepareIndex(await response.json());
}

async function openSearch() {
  if (search.open || typeof search.showModal !== 'function') return;
  previousFocus = document.activeElement;
  if (sections) sections.open = false;
  search.showModal();
  query.focus();
  query.select();
  if (!index) {
    status.textContent = search.dataset.loading;
    try {
      loading ??= loadIndex();
      index = await loading;
    } catch {
      loading = undefined;
      status.textContent = search.dataset.error;
      return;
    }
  }
  if (search.open) renderResults();
}

searchTrigger.addEventListener('click', openSearch);
search.querySelector('.search-close').addEventListener('click', () => search.close());
search.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    search.close();
  }
});
search.addEventListener('close', () => {
  const target = previousFocus?.isConnected && previousFocus.getClientRects().length ? previousFocus : searchTrigger;
  target.focus({ preventScroll: true });
});
search.addEventListener('click', event => {
  if (event.target !== search) return;
  const bounds = search.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) search.close();
});
results.addEventListener('click', event => {
  if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) search.close();
});
query.addEventListener('input', renderResults);
document.addEventListener('click', event => {
  if (sections && !sections.contains(event.target)) sections.open = false;
});
document.addEventListener('keydown', event => {
  if (event.defaultPrevented) return;
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
    event.preventDefault();
    openSearch();
  } else if (event.key === 'Escape' && sections?.open) {
    sections.open = false;
    sections.querySelector('summary').focus();
  }
});
