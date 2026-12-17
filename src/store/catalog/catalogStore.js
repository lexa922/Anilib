import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createInitialFilters } from '../../constants/filterConstants.js';
import { DEFAULT_SORT } from '../../constants/sortOptions.js';

export const createInitialCatalogState = () => ({
    filters: createInitialFilters(),
    sort: DEFAULT_SORT,
    currentPage: 1
});

export const useCatalogStore = create(
    devtools(
        () => createInitialCatalogState(),
        {
            name: 'CatalogStore',
            enabled: import.meta.env.DEV
        }
    )
);
