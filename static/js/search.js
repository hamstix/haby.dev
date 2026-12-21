const search = document.querySelector('#site-search');
const query = document.querySelector('#search-query');
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');
const summary = search.querySelector('summary');
let index;

function renderResults() {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  if (!terms.length) {
    status.textContent = 'Enter a word or phrase to search the documentation.';
    return;
  }
  const matches = index.filter(page => {
    const haystack = `${page.title} ${page.text}`.toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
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

search.addEventListener('toggle', async () => {
  if (!search.open) return;
  if (!index) {
    status.textContent = 'Loading documentation index…';
    try {
      const response = await fetch(search.dataset.index);
      if (!response.ok) throw new Error('Search index unavailable');
      index = await response.json();
      query.disabled = false;
    } catch {
      status.textContent = 'Search is unavailable. Use the Docs link to browse the documentation.';
      return;
    }
  }
  if (search.open) query.focus();
  renderResults();
});
query.addEventListener('input', renderResults);
search.addEventListener('keydown', event => {
  if (event.key === 'Escape' && search.open) {
    event.preventDefault();
    search.open = false;
    summary.focus();
  }
});
