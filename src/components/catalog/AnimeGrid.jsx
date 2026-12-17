import AnimeCard from './AnimeCard.jsx';
import AnimeListSkeleton from './AnimeListSkeleton.jsx';
import { Button, EmptyState } from '../../design-system/index.js';
import './AnimeGrid.css';

export function AnimeGrid({
    animeList = [],
    loading = false,
    pageSize = 12,
    hasActiveFilters = false,
    onResetFilters
}) {
    if (loading) {
        return <AnimeListSkeleton count={pageSize} />;
    }

    if (animeList.length === 0) {
        return (
            <EmptyState
                icon="🔍"
                title="Тайтлів не знайдено"
                description="За вказаними фільтрами не знайдено жодного тайтла."
                actions={
                    hasActiveFilters && onResetFilters ? (
                        <Button variant="danger-outline" size="md" onClick={onResetFilters}>
                            Скинути фільтри
                        </Button>
                    ) : null
                }
            />
        );
    }

    return (
        <div className="Anime-list-section">
            {animeList.map((anime) => (
                <AnimeCard anime={anime} key={anime.id} />
            ))}
        </div>
    );
}

export default AnimeGrid;
