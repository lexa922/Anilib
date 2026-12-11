export const selectCatalogFilters = (state) => state.filters;
export const selectCatalogQuery = (state) => state.filters.query;
export const selectCatalogStatus = (state) => state.filters.status;
export const selectCatalogGenres = (state) => state.filters.genres;
export const selectCatalogYearFrom = (state) => state.filters.yearFrom;
export const selectCatalogYearTo = (state) => state.filters.yearTo;
export const selectCatalogSort = (state) => state.sort;
export const selectCatalogPage = (state) => state.currentPage;

export const selectHasActiveCatalogFilters = (state) => Boolean(
    state.filters.query.trim() ||
    state.filters.genres.length > 0 ||
    (state.filters.status && state.filters.status !== 'all') ||
    state.filters.yearFrom ||
    state.filters.yearTo
);
