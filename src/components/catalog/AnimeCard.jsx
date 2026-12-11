import { Link } from 'react-router-dom';
import { useRatingsStore, selectUserRating } from '../../store/index.js';
import { ANIME_STATUS_LABELS, getAnimeStatusVariant } from '../../constants/filterConstants.js';
import { buildAnimeDetailPath } from '../../router/routes.js';
import { Card, Badge } from '../../design-system/index.js';
import FavoriteButton from '../common/FavoriteButton.jsx';
import './AnimeCard.css';

function AnimeCard({ anime }) {
    const userRating = useRatingsStore(selectUserRating(anime.id));
    const posterUrl = anime.poster || anime.images?.jpg?.image_url;
    const normalizedStatus = (anime.status || '').toLowerCase();
    const statusText = ANIME_STATUS_LABELS[normalizedStatus] || anime.status;

    return (
        <Card
            as="article"
            variant="default"
            padding="sm"
            interactive
            className="Anime-card"
        >
            <div className="Anime-card-poster-wrap">
                {posterUrl ? (
                    <img src={posterUrl} alt={anime.title} className="Anime-card-image" />
                ) : (
                    <div className="Anime-card-poster-placeholder" aria-hidden="true">🎬</div>
                )}
                <FavoriteButton anime={anime} variant="icon" className="Anime-card-fav-btn" />
            </div>

            <div className="Anime-card-content">
                <h3 className="Anime-card-title">
                    <Link to={buildAnimeDetailPath(anime.id)} className="ds-card-link">
                        {anime.title}
                    </Link>
                </h3>

                <div className="Anime-card-meta">
                    {Boolean(anime.score) && (
                        <Badge variant="primary" size="md">★ {anime.score}</Badge>
                    )}
                    {userRating > 0 && (
                        <Badge variant="warning" size="md" title="Ваша оцінка цього тайтлу">
                            ★ Ваша: {userRating}
                        </Badge>
                    )}
                    {Boolean(anime.year && anime.year > 0) && (
                        <Badge variant="neutral" size="md">{anime.year}</Badge>
                    )}
                    {Boolean(statusText) && (
                        <Badge variant={getAnimeStatusVariant(normalizedStatus)} size="sm" dot>
                            {statusText}
                        </Badge>
                    )}
                </div>

                <h4 className="Anime-card-genres-heading">Жанри:</h4>
                <div className="Anime-genres-list">
                    {anime.genres?.map((genre, idx) => {
                        const name = typeof genre === 'string' ? genre : genre.name;
                        const key = typeof genre === 'object' ? (genre.id || genre.mal_id || name) : `${name}-${idx}`;
                        return (
                            <Badge variant="neutral" size="sm" key={key}>
                                {name}
                            </Badge>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}

export default AnimeCard;
