import { Card, Button } from '../../design-system/index.js';
import SortControl from './SortControl.jsx';
import AnimeSearchBar from './AnimeSearchBar.jsx';
import './AnimeResultsToolbar.css';

function formatTitleCountNoun(count) {
    const mod100 = count % 100;
    const mod10 = count % 10;
    if (mod100 >= 11 && mod100 <= 14) return 'тайтлів';
    if (mod10 === 1) return 'тайтл';
    if (mod10 >= 2 && mod10 <= 4) return 'тайтли';
    return 'тайтлів';
}

export function AnimeResultsToolbar({
    searchQuery = '',
    onSearchChange,
    resultsCount = 0,
    hasActiveFilters = false,
    onResetFilters,
    sort,
    onSortChange,
    viewMode = 'grid',
    onViewModeChange,
    loading = false
}) {
    const countNoun = formatTitleCountNoun(resultsCount);

    return (
        <Card variant="surface" padding="sm" className="Anime-results-header">
            <AnimeSearchBar
                value={searchQuery}
                onChange={onSearchChange}
                loading={loading}
            />

            <div className="Anime-results-meta">
                <div className="Anime-results-info">
                    <span>
                        {loading ? (
                            'Пошук тайтлів...'
                        ) : (
                            <>
                                Показано: <strong>{resultsCount}</strong> {countNoun}
                            </>
                        )}
                    </span>

                    {hasActiveFilters && (
                        <Button
                            variant="danger-outline"
                            size="sm"
                            onClick={onResetFilters}
                            disabled={loading}
                            title="Скинути всі активні фільтри та пошук"
                        >
                            Скинути ✕
                        </Button>
                    )}
                </div>

                {onViewModeChange && (
                    <div className="Anime-view-switcher" role="group" aria-label="Режим відображення списку">
                        <Button
                            variant="ghost"
                            size="sm"
                            active={viewMode === 'grid'}
                            aria-pressed={viewMode === 'grid'}
                            onClick={() => onViewModeChange('grid')}
                            title="Відображення картками"
                        >
                            ⊞ Сітка
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            active={viewMode === 'table'}
                            aria-pressed={viewMode === 'table'}
                            onClick={() => onViewModeChange('table')}
                            title="Табличне відображення"
                        >
                            ☰ Таблиця
                        </Button>
                    </div>
                )}

                <SortControl
                    sort={sort}
                    onSortChange={onSortChange}
                    disabled={loading}
                />
            </div>
        </Card>
    );
}

export default AnimeResultsToolbar;
