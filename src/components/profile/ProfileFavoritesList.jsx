import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ANIME_STATUS_LABELS, getAnimeStatusVariant } from '../../constants/filterConstants.js';
import {
    useFavoritesStore,
    selectFavoritesById,
    deleteAllFavorites
} from '../../store/index.js';
import { ROUTES, buildAnimeDetailPath } from '../../router/routes.js';
import { Card, Badge, Button, Chip, EmptyState } from '../../design-system/index.js';
import FavoriteButton from '../common/FavoriteButton.jsx';
import './ProfileFavoritesList.css';

const FAVORITE_STATUS_TABS = [
    { value: 'all', label: 'Всі' },
    { value: 'current', label: 'Онґоїнґ' },
    { value: 'finished', label: 'Завершено' },
    { value: 'upcoming', label: 'Анонс' }
];

export function ProfileFavoritesList() {
    const favoritesMap = useFavoritesStore(selectFavoritesById);

    const [statusFilter, setStatusFilter] = useState('all');
    const [confirmClear, setConfirmClear] = useState(false);

    const favoriteItems = useMemo(
        () => Object.values(favoritesMap || {}),
        [favoritesMap]
    );

    const filteredItems = useMemo(() => {
        if (statusFilter === 'all') return favoriteItems;
        return favoriteItems.filter((item) => {
            const norm = String(item.status || '').toLowerCase().trim();
            if (statusFilter === 'upcoming') {
                return norm === 'upcoming' || norm === 'unreleased';
            }
            return norm === statusFilter;
        });
    }, [favoriteItems, statusFilter]);

    const handleClearAll = () => {
        if (!confirmClear) {
            setConfirmClear(true);
            return;
        }
        deleteAllFavorites();
        setConfirmClear(false);
    };

    return (
        <div className="Profile-favorites-section">
            <div className="Profile-favorites-header">
                <h3 className="Profile-favorites-title">
                    Обрані тайтли ({filteredItems.length})
                </h3>

                <div className="Profile-favorites-controls">
                    <div className="Profile-favorites-filters" role="group" aria-label="Фільтр обраних тайтлів">
                        {FAVORITE_STATUS_TABS.map((tab) => (
                            <Chip
                                key={tab.value}
                                size="sm"
                                selected={statusFilter === tab.value}
                                onClick={() => setStatusFilter(tab.value)}
                            >
                                {tab.label}
                            </Chip>
                        ))}
                    </div>

                    {favoriteItems.length > 0 && (
                        confirmClear ? (
                            <div className="Fav-clear-confirm-row">
                                <Button variant="danger" size="sm" onClick={handleClearAll}>
                                    Підтвердити очищення
                                </Button>
                                <Button variant="secondary" size="sm" onClick={() => setConfirmClear(false)}>
                                    Скасувати
                                </Button>
                            </div>
                        ) : (
                            <Button variant="danger-outline" size="sm" onClick={handleClearAll}>
                                Очистити обране
                            </Button>
                        )
                    )}
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <EmptyState
                    variant="dashed"
                    icon="♥"
                    title={
                        favoriteItems.length === 0
                            ? 'Список обраного порожній'
                            : 'У цій категорії немає обраних тайтлів'
                    }
                    description="Натискайте на іконку сердечка на картках у каталозі або на сторінці деталей, щоб додати улюблені аніме сюди."
                    actions={
                        <Button as={Link} to={ROUTES.HOME} variant="primary" size="md">
                            Перейти до каталогу аніме
                        </Button>
                    }
                />
            ) : (
                <div className="Profile-favorites-list">
                    {filteredItems.map((anime) => {
                        const normStatus = String(anime.status || '').toLowerCase();
                        const statusText = ANIME_STATUS_LABELS[normStatus] || anime.status;
                        const genres = Array.isArray(anime.genres)
                            ? anime.genres
                                .map((g) => (typeof g === 'string' ? g : g?.name))
                                .filter(Boolean)
                                .slice(0, 4)
                            : [];

                        return (
                            <Card key={anime.id} as="article" variant="default" padding="sm" className="Profile-favorite-item">
                                <div className="Fav-item-left">
                                    {anime.poster ? (
                                        <img
                                            src={anime.poster}
                                            alt={anime.title}
                                            className="Fav-item-poster"
                                        />
                                    ) : (
                                        <div className="Fav-item-poster placeholder" aria-hidden="true">🎬</div>
                                    )}

                                    <div className="Fav-item-info">
                                        <Link to={buildAnimeDetailPath(anime.id)} className="Fav-item-title-link">
                                            {anime.title}
                                        </Link>
                                        <div className="Fav-item-meta-row">
                                            {Boolean(anime.score) && (
                                                <Badge variant="primary" size="sm">★ {anime.score}</Badge>
                                            )}
                                            {Boolean(anime.year) && (
                                                <Badge variant="neutral" size="sm">{anime.year}</Badge>
                                            )}
                                            {Boolean(statusText) && (
                                                <Badge variant={getAnimeStatusVariant(normStatus)} size="sm" dot>
                                                    {statusText}
                                                </Badge>
                                            )}
                                        </div>
                                        {genres.length > 0 && (
                                            <div className="Fav-item-genres">
                                                {genres.map((name) => (
                                                    <Badge key={name} variant="neutral" size="sm">
                                                        {name}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="Fav-item-actions">
                                    <Button
                                        as={Link}
                                        to={buildAnimeDetailPath(anime.id)}
                                        variant="outline"
                                        size="sm"
                                    >
                                        Деталі →
                                    </Button>
                                    <FavoriteButton anime={anime} variant="icon" />
                                </div>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default ProfileFavoritesList;
