import { INITIAL_FILTERS, createInitialFilters } from '../../constants/filterConstants.js';
import { DEFAULT_SORT } from '../../constants/sortOptions.js';
import { useCatalogStore } from './catalogStore.js';

export function setCatalogFilter(key, value) {
    useCatalogStore.setState(
        (state) => ({
            filters: {
                ...state.filters,
                [key]: Array.isArray(value) ? [...value] : value
            },
            currentPage: 1
        }),
        undefined,
        `catalog/setFilter:${key}`
    );
}

export function toggleCatalogGenre(genreName) {
    if (!genreName) return;

    useCatalogStore.setState(
        (state) => {
            const currentGenres = state.filters.genres || [];
            const exists = currentGenres.includes(genreName);
            const nextGenres = exists
                ? currentGenres.filter((genre) => genre !== genreName)
                : [...currentGenres, genreName];

            return {
                filters: {
                    ...state.filters,
                    genres: nextGenres
                },
                currentPage: 1
            };
        },
        undefined,
        'catalog/toggleGenre'
    );
}

export function resetCatalogFilters() {
    useCatalogStore.setState(
        {
            filters: createInitialFilters(),
            currentPage: 1
        },
        undefined,
        'catalog/resetFilters'
    );
}

export function setCatalogSort(sort) {
    useCatalogStore.setState(
        {
            sort: sort || DEFAULT_SORT,
            currentPage: 1
        },
        undefined,
        'catalog/setSort'
    );
}

export function setCatalogPage(page) {
    useCatalogStore.setState(
        {
            currentPage: Math.max(1, Number(page) || 1)
        },
        undefined,
        'catalog/setPage'
    );
}

export function hydrateCatalogFromUrl(params = {}) {
    useCatalogStore.setState(
        {
            filters: {
                query: params.query ?? INITIAL_FILTERS.query,
                genres: Array.isArray(params.genres) ? [...params.genres] : [],
                status: params.status || INITIAL_FILTERS.status,
                yearFrom: params.yearFrom ?? INITIAL_FILTERS.yearFrom,
                yearTo: params.yearTo ?? INITIAL_FILTERS.yearTo
            },
            sort: params.sort || DEFAULT_SORT,
            currentPage: Math.max(1, Number(params.page) || 1)
        },
        undefined,
        'catalog/hydrateFromUrl'
    );
}
