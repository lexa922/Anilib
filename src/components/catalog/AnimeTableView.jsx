import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ANIME_STATUS_LABELS, getAnimeStatusVariant } from '../../constants/filterConstants.js';
import { buildAnimeDetailPath } from '../../router/routes.js';
import { useRatingsStore, selectRatingsById } from '../../store/index.js';
import { DataTable, Badge, Button } from '../../design-system/index.js';
import FavoriteButton from '../common/FavoriteButton.jsx';
import './AnimeTableView.css';

export function AnimeTableView({
    animeList = [],
    loading = false,
    hasActiveFilters = false,
    onResetFilters
}) {
    const ratingsById = useRatingsStore(selectRatingsById);

    const columns = useMemo(() => [
        {
            key: 'title',
            header: 'Тайтл',
            isRowHeader: true,
            render: (anime) => (
                <div className="Anime-table-title-cell">
                    {anime.poster ? (
                        <img
                            src={anime.poster}
                            alt=""
                            className="Anime-table-thumb"
                            loading="lazy"
                        />
                    ) : (
                        <span className="Anime-table-thumb Anime-table-thumb--empty" aria-hidden="true">🎬</span>
                    )}
                    <div className="Anime-table-title-meta">
                        <Link to={buildAnimeDetailPath(anime.id)} className="Anime-table-title-link">
                            {anime.title}
                        </Link>
                        {anime.genres?.length > 0 && (
                            <span className="Anime-table-genres">
                                {anime.genres
                                    .slice(0, 3)
                                    .map((g) => (typeof g === 'string' ? g : g.name))
                                    .filter(Boolean)
                                    .join(' · ')}
                            </span>
                        )}
                    </div>
                </div>
            )
        },
        {
            key: 'score',
            header: 'Рейтинг',
            align: 'center',
            render: (anime) => {
                const userScore = ratingsById[String(anime.id)] || 0;
                return (
                    <div className="Anime-table-scores">
                        <Badge variant="primary" size="md">
                            {anime.score ? `★ ${anime.score}` : '—'}
                        </Badge>
                        {userScore > 0 && (
                            <Badge variant="warning" size="sm" title="Ваша оцінка">
                                ★ {userScore}
                            </Badge>
                        )}
                    </div>
                );
            }
        },
        {
            key: 'episodes',
            header: 'Серії',
            align: 'center',
            render: (anime) => anime.episodes ?? '—'
        },
        {
            key: 'year',
            header: 'Рік',
            align: 'center',
            render: (anime) => anime.year || '—'
        },
        {
            key: 'status',
            header: 'Статус',
            render: (anime) => {
                const norm = String(anime.status || '').toLowerCase();
                const label = ANIME_STATUS_LABELS[norm] || anime.status || '—';
                return (
                    <Badge variant={getAnimeStatusVariant(norm)} size="sm" dot>
                        {label}
                    </Badge>
                );
            }
        },
        {
            key: 'actions',
            header: 'Дії',
            align: 'right',
            render: (anime) => (
                <div className="Anime-table-actions">
                    <FavoriteButton anime={anime} variant="icon" />
                    <Button
                        as={Link}
                        to={buildAnimeDetailPath(anime.id)}
                        variant="outline"
                        size="sm"
                    >
                        Деталі →
                    </Button>
                </div>
            )
        }
    ], [ratingsById]);

    return (
        <DataTable
            columns={columns}
            rows={animeList}
            getRowKey={(anime) => anime.id}
            caption="Каталог аніме"
            loading={loading}
            emptyTitle="Тайтлів не знайдено"
            emptyDescription="За вказаними фільтрами не знайдено жодного тайтла."
            emptyActions={
                hasActiveFilters && onResetFilters ? (
                    <Button variant="danger-outline" size="md" onClick={onResetFilters}>
                        Скинути фільтри
                    </Button>
                ) : null
            }
        />
    );
}

export default AnimeTableView;
