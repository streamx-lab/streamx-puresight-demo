import { createSearchInput } from './streamx-search-inline.js';
import inputIcons from './search-input-icons.js';

const mount = document.querySelector('#streamx-header-search');

function renderSuggestion(hit) {
  const { payload } = hit._source ?? {};
  const item = document.createElement('a');
  item.className = 'stx-suggestion__item';
  item.id = `stx-suggestion-${crypto.randomUUID()}`;
  item.href = '#';
  item.textContent = payload?.title || payload?.name || payload?.label || hit._id;
  return item;
}

if (mount) {
  createSearchInput({
    searchApiUrl: '/search/suggestions',
    minSearchLength: 3,
    searchPageUrl: (query) => `/search-results.html?query=${encodeURIComponent(query)}`,
    queryParam: 'query',
    showSearchButton: true,
    suggestionsAsLinks: false,
    renderers: { ...inputIcons, suggestionItem: renderSuggestion },
    labels: {
      inputLabel: 'Search products and articles',
      inputPlaceholder: 'Search',
      searchButtonAria: 'Search',
    },
  }, mount);
}
