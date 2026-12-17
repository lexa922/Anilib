import { useState } from 'react';
import FilterPanel from '../filters/FilterPanel.jsx';
import AnimeResultsToolbar from './AnimeResultsToolbar.jsx';
import AnimeGrid from './AnimeGrid.jsx';
import AnimeTableView from './AnimeTableView.jsx';
import CatalogPagination from './CatalogPagination.jsx';
import { useAvailableGenres } from '../../hooks/index.js';
import {
    useCatalogStore,
    selectCatalogQuery,
    selectHasActiveCatalogFilters,
    selectCatalogSort,
    selectCatalogPage,
    setCatalogFilter,
    resetCatalogFilters,
    setCatalogSort,
    setCatalogPage
} from '../../store/index.js';
import './AnimeSection.css';

export function AnimeSection({
    animeList = [],
    loading = false,
    pageSize = 12
}) {
    const searchQuery = useCatalogStore(selectCatalogQuery);
    const hasActiveFilters = useCatalogStore(selectHasActiveCatalogFilters);
    const sort = useCatalogStore(selectCatalogSort);
    const currentPage = useCatalogStore(selectCatalogPage);

    const [viewMode, setViewMode] = useState('grid');
    const availableGenres = useAvailableGenres(animeList);

    const handleSearchChange = (value) => {
        setCatalogFilter('query', value);
    };

    const handleSortChange = (nextSort) => {
        setCatalogSort(nextSort);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePageChange = (nextPage) => {
        setCatalogPage(nextPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className="Anime-section" aria-label="Каталог аніме">
            <div className="Anime-list-container">
                <AnimeResultsToolbar
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    resultsCount={animeList.length}
                    hasActiveFilters={hasActiveFilters}
                    onResetFilters={resetCatalogFilters}
                    sort={sort}
                    onSortChange={handleSortChange}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    loading={loading}
                />

                {viewMode === 'table' ? (
                    <AnimeTableView
                        animeList={animeList}
                        loading={loading}
                        hasActiveFilters={hasActiveFilters}
                        onResetFilters={resetCatalogFilters}
                    />
                ) : (
                    <AnimeGrid
                        animeList={animeList}
                        loading={loading}
                        pageSize={pageSize}
                        hasActiveFilters={hasActiveFilters}
                        onResetFilters={resetCatalogFilters}
                    />
                )}

                <CatalogPagination
                    currentPage={currentPage}
                    pageSize={pageSize}
                    hasNextPage={animeList.length >= pageSize}
                    loading={loading}
                    onPageChange={handlePageChange}
                />
            </div>

            <FilterPanel
                categories={availableGenres}
                disabled={loading}
            />
        </section>
    );
}

export default AnimeSection;
