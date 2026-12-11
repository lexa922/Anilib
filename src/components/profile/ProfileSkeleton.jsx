import { Link } from 'react-router-dom';
import { ROUTES } from '../../router/routes.js';
import { Button, Card, Skeleton } from '../../design-system/index.js';
import './ProfileSkeleton.css';

export function ProfileSkeleton() {
    return (
        <div className="Profile-page" aria-busy="true" aria-label="Завантаження профілю">
            <div className="Profile-nav">
                <Button variant="outline" size="sm" disabled>
                    ← Назад
                </Button>
                <div className="Profile-breadcrumbs">
                    <Link to={ROUTES.HOME}>Головна</Link>
                    <span>/</span>
                    <span>Завантаження кабінету...</span>
                </div>
            </div>

            <div className="Profile-skeleton-layout">
                <Card variant="surface" padding="md" className="Profile-skeleton-user-card">
                    <div className="Skeleton-avatar-row">
                        <Skeleton variant="circle" width="4rem" height="4rem" />
                        <div className="Skeleton-user-lines">
                            <Skeleton variant="text" width="75%" height="1.15rem" />
                            <Skeleton variant="text" width="55%" height="0.85rem" />
                        </div>
                    </div>

                    <div className="Skeleton-form-group">
                        <Skeleton variant="text" width="40%" height="0.8rem" />
                        <Skeleton variant="rect" height="2.375rem" radius="sm" />
                    </div>

                    <div className="Skeleton-form-group">
                        <Skeleton variant="text" width="50%" height="0.8rem" />
                        <div className="Skeleton-presets-row">
                            <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
                            <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
                            <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
                            <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
                            <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
                        </div>
                    </div>

                    <div className="Skeleton-form-group">
                        <Skeleton variant="text" width="45%" height="0.8rem" />
                        <Skeleton variant="rect" height="4.5rem" radius="sm" />
                    </div>

                    <Skeleton variant="rect" height="2.5rem" radius="sm" />
                </Card>

                <div className="Profile-skeleton-content">
                    <Card variant="surface" padding="md" className="Profile-skeleton-box">
                        <Skeleton variant="text" width="35%" height="1.25rem" />
                        <div className="Skeleton-kpis-grid">
                            <Skeleton variant="rect" height="4.5rem" radius="md" />
                            <Skeleton variant="rect" height="4.5rem" radius="md" />
                            <Skeleton variant="rect" height="4.5rem" radius="md" />
                            <Skeleton variant="rect" height="4.5rem" radius="md" />
                        </div>
                    </Card>

                    <Card variant="surface" padding="md" className="Profile-skeleton-box">
                        <Skeleton variant="text" width="40%" height="1.25rem" />
                        <Skeleton variant="rect" height="16rem" radius="md" />
                    </Card>

                    <Card variant="surface" padding="md" className="Profile-skeleton-box">
                        <div className="Skeleton-tabs-row">
                            <Skeleton variant="rect" width="9rem" height="2.25rem" radius="md" />
                            <Skeleton variant="rect" width="9rem" height="2.25rem" radius="md" />
                        </div>
                        <div className="Skeleton-library-rows">
                            <Skeleton variant="rect" height="4.25rem" radius="md" />
                            <Skeleton variant="rect" height="4.25rem" radius="md" />
                            <Skeleton variant="rect" height="4.25rem" radius="md" />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default ProfileSkeleton;
