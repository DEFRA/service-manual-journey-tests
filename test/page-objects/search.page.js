import { $, browser } from '@wdio/globals'

import { Page } from '../page-objects/page'

class SearchPage extends Page {
  get searchInput() {
    // Search input is in the header, not main content
    return $('.defra-header-search__input')
  }

  get searchButton() {
    return $('.defra-header-search__button')
  }

  get resultsCount() {
    // Try the specific search results count element first, fall back to any body-l in main
    return $(
      'main .defra-search-results__count, main .search-results__count, main [data-testid="results-count"], main .govuk-body-l'
    )
  }

  get firstResult() {
    return $('.defra-search-results__item a')
  }

  /**
   * Wait until the results page for a query has finished loading.
   * @param {string} query - the search term submitted
   */
  async waitForResults(query) {
    await browser.waitUntil(
      () =>
        browser.execute(
          (q) =>
            globalThis.location.pathname === '/search' &&
            new URLSearchParams(globalThis.location.search).get('q') === q &&
            document.readyState === 'complete',
          query
        ),
      { timeoutMsg: `Search results for "${query}" did not load` }
    )
  }

  open(query = '') {
    const qs = query ? '?q=' + encodeURIComponent(query) : ''
    return super.open('/search' + qs)
  }
}

export default new SearchPage()
