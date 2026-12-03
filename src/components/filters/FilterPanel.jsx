import './FilterPanel.css';
import { useMemo } from 'react';
import { STATUS_OPTIONS, validateYears } from '../../constants/filterConstants.js';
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
        const rawList = categories.map((cat) =>
            typeof cat === 'string' ? cat : (cat.title || cat.name || cat.slug)
        ).filter(Boolean);

        const initialOrder = Array.from(new Set(rawList));

        const selected = initialOrder.filter((name) => genres.includes(name));
        const unselected = initialOrder.filter((name) => !genres.includes(name));

        return [...selected, ...unselected];
    }, [categories, genres]);

    const isFromError = yearError && (yearError.field === 'from' || yearError.field === 'both');
    const isToError = yearError && (yearError.field === 'to' || yearError.field === 'both');

    return (
        <aside className="Filter-panel-section">
            <form className="Filter-panel-card" onSubmit={(e) => e.preventDefault()} noValidate>
                <div className="Filter-panel-header">
                    <h3 className="Filter-panel-title">Фільтрація</h3>
                    {hasActiveFilters && (
                        <button
                            type="button"
                            className="Filter-quick-reset"
                            onClick={resetCatalogFilters}
                            disabled={disabled}
                            title="Скинути до початкових значень"
                        >
                            Скинути ✕
                        </button>
                    )}
                </div>

                <div className="Filter-field-group">
                    <label className="Filter-field-label" htmlFor="filter-status-select">
                        Статус релізу:
                    </label>
                    <select
                        id="filter-status-select"
                        className="Filter-select-control"
                        value={status}
                        onChange={(e) => setCatalogFilter('status', e.target.value)}
                        disabled={disabled}
                    >
                        {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="Filter-field-group">
                    <label className="Filter-field-label">Рік випуску:</label>
                    <div className="Filter-year-row">
                        <input
                            type="number"
                            placeholder="Від (1917)"
                            className={`Filter-year-input ${isFromError ? 'Filter-year-input-error' : ''}`}
                            value={yearFrom}
                            onChange={(e) => setCatalogFilter('yearFrom', e.target.value)}
                            disabled={disabled}
                            aria-label="Рік випуску від"
                            aria-invalid={Boolean(isFromError)}
                        />
                        <span className="Filter-year-separator">—</span>
                        <input
                            type="number"
                            placeholder="До (2035)"
                            className={`Filter-year-input ${isToError ? 'Filter-year-input-error' : ''}`}
                            value={yearTo}
                            onChange={(e) => setCatalogFilter('yearTo', e.target.value)}
                            disabled={disabled}
                            aria-label="Рік випуску до"
                            aria-invalid={Boolean(isToError)}
                        />
                    </div>
                    {yearError && (
                        <div className="Filter-validation-error" role="alert">
                            <span className="Filter-error-icon">⚠</span>
                            <span>{yearError.message}</span>
                        </div>
                    )}
                </div>

                <div className="Filter-field-group">
                    <div className="Filter-genres-header">
                        <label className="Filter-field-label">
                            Жанри {genres.length > 0 && `(${genres.length})`}:
                        </label>
                        {genres.length > 0 && (
                            <button
                                type="button"
                                className="Filter-clear-text-btn"
                                onClick={() => setCatalogFilter('genres', [])}
                                disabled={disabled}
                            >
                                очистити
                            </button>
                        )}
                    </div>
                    <div className="Genres-pill-container">
                        {orderedCategories.map((name) => {
                            const isSelected = genres.includes(name);
                            return (
                                <button
                                    type="button"
                                    key={name}
                                    className={`Genre-pill ${isSelected ? 'Genre-pill-selected' : ''}`}
                                    onClick={() => toggleCatalogGenre(name)}
                                    disabled={disabled}
                                >
                                    {isSelected && <span className="Genre-pill-check" aria-hidden="true">✓ </span>}
                                    {name}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="Filter-actions-row">
                    <button
                        type="button"
                        className="Filter-reset-button"
                        onClick={resetCatalogFilters}
                        disabled={disabled || !hasActiveFilters}
                    >
                        Скинути фільтри
                    </button>
                </div>
            </form>
        </aside>
    );
}

export default FilterPanel;
