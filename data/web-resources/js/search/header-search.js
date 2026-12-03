import { createSearchInput } from './streamx-search-inline.js';
import inputIcons from './search-input-icons.js';

const mount = document.querySelector('#streamx-header-search');

if (mount) {
  createSearchInput({
    searchApiUrl: '/search/pages',
    minSearchLength: 3,
    searchPageUrl: (query) => `/search-results.html?query=${encodeURIComponent(query)}`,
    queryParam: 'query',
    showSearchButton: true,
    suggestionsAsLinks: false,
    renderers: inputIcons,
    labels: {
      inputLabel: 'Search products and articles',
      inputPlaceholder: 'Search',
      searchButtonAria: 'Search',
    },
  }, mount);
}
