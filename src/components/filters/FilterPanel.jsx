import { useMemo } from 'react';
import { STATUS_OPTIONS, validateYears } from '../../constants/filterConstants.js';
import { FilterSidebar } from '../../design-system/index.js';
import {
    useCatalogStore,
    selectCatalogStatus,
    selectCatalogGenres,
    selectCatalogYearFrom,
    selectCatalogYearTo,
    selectHasActiveCatalogFilters,
    setCatalogFilter,
    toggleCatalogGenre,
    resetCatalogFilters
} from '../../store/index.js';

export function FilterPanel({ categories = [], disabled = false }) {
    const status = useCatalogStore(selectCatalogStatus);
    const genres = useCatalogStore(selectCatalogGenres);
    const yearFrom = useCatalogStore(selectCatalogYearFrom);
    const yearTo = useCatalogStore(selectCatalogYearTo);
    const hasActiveFilters = useCatalogStore(selectHasActiveCatalogFilters);

    const yearError = useMemo(() => validateYears(yearFrom, yearTo), [yearFrom, yearTo]);

    const orderedCategories = useMemo(() => {
        const rawList = categories
            .map((cat) => (typeof cat === 'string' ? cat : (cat.title || cat.name || cat.slug)))
            .filter(Boolean);

        const unique = Array.from(new Set(rawList));
        const selected = unique.filter((name) => genres.includes(name));
        const unselected = unique.filter((name) => !genres.includes(name));

        return [...selected, ...unselected];
    }, [categories, genres]);

    return (
        <FilterSidebar
            title="Фільтрація"
            statusLabel="Статус релізу:"
            status={status}
            statusOptions={STATUS_OPTIONS}
            onStatusChange={(next) => setCatalogFilter('status', next)}
            rangeLabel="Рік випуску:"
            rangeFrom={yearFrom}
            rangeTo={yearTo}
            rangeFromPlaceholder="Від (1917)"
            rangeToPlaceholder="До (2035)"
            rangeFromAriaLabel="Рік випуску від"
            rangeToAriaLabel="Рік випуску до"
            rangeError={yearError}
            onRangeFromChange={(next) => setCatalogFilter('yearFrom', next)}
            onRangeToChange={(next) => setCatalogFilter('yearTo', next)}
            tagsLabel="Жанри"
            tags={orderedCategories}
            selectedTags={genres}
            onToggleTag={toggleCatalogGenre}
            onClearTags={() => setCatalogFilter('genres', [])}
            hasActiveFilters={hasActiveFilters}
            onReset={resetCatalogFilters}
            disabled={disabled}
        />
    );
}

export default FilterPanel;
