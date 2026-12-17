import { Card, Skeleton } from '../../design-system/index.js';
import './AnimeListSkeleton.css';

export function AnimeCardSkeleton() {
    return (
        <Card variant="default" padding="sm" className="Anime-card-skeleton" aria-hidden="true">
            <Skeleton variant="rect" className="skeleton-poster" />
            <Skeleton variant="text" width="85%" height="0.875rem" className="skeleton-line-gap" />
            <Skeleton variant="text" width="55%" height="0.875rem" className="skeleton-section-gap" />
            <div className="skeleton-meta">
                <Skeleton variant="rect" width="3.25rem" height="1.25rem" radius="xs" />
                <Skeleton variant="rect" width="2.75rem" height="1.25rem" radius="xs" />
            </div>
            <Skeleton variant="text" width="3rem" height="0.75rem" className="skeleton-line-gap" />
            <div className="skeleton-genres">
                <Skeleton variant="rect" width="3.25rem" height="1.15rem" radius="xs" />
                <Skeleton variant="rect" width="4rem" height="1.15rem" radius="xs" />
                <Skeleton variant="rect" width="2.5rem" height="1.15rem" radius="xs" />
            </div>
        </Card>
    );
}

function AnimeListSkeleton({ count = 12 }) {
    const items = Array.from({ length: count }, (_, idx) => idx);

    return (
        <div className="Anime-list-section" aria-busy="true" aria-label="Завантаження списку тайтлів">
            {items.map((key) => (
                <AnimeCardSkeleton key={key} />
            ))}
        </div>
    );
}

export default AnimeListSkeleton;
