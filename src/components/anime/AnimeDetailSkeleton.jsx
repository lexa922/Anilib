import { Link } from 'react-router-dom';
import { ROUTES } from '../../router/routes.js';
import { Button, Card, Skeleton } from '../../design-system/index.js';
import './AnimeDetailSkeleton.css';

export function AnimeDetailSkeleton({ onBack }) {
    return (
        <div className="Anime-detail-container" aria-busy="true" aria-label="Завантаження деталей тайтлу">
            <div className="Anime-detail-nav">
                <Button variant="outline" size="sm" onClick={onBack}>
                    ← Назад
                </Button>
                <div className="Anime-detail-breadcrumbs">
                    <Link to={ROUTES.HOME}>Головна</Link>
                    <span>/</span>
                    <span>Завантаження...</span>
                </div>
            </div>

            <Card variant="surface" padding="lg" className="Anime-detail-loading-skeleton">
                <Skeleton variant="rect" height="11.25rem" radius="md" />
                <div className="Detail-skeleton-content">
                    <Skeleton variant="rect" width="13.75rem" height="19.375rem" radius="md" className="Detail-skeleton-poster" />
                    <div className="Detail-skeleton-info">
                        <Skeleton variant="text" width="60%" height="2rem" />
                        <Skeleton variant="text" width="40%" height="1.25rem" />
                        <Skeleton variant="text" width="100%" height="1rem" />
                        <Skeleton variant="text" width="100%" height="1rem" />
                        <Skeleton variant="text" width="70%" height="1rem" />
                    </div>
                </div>
            </Card>
        </div>
    );
}

export default AnimeDetailSkeleton;
