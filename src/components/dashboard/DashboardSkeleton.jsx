import { Card, Skeleton } from '../../design-system/index.js';
import AnimeListSkeleton from '../catalog/AnimeListSkeleton.jsx';
import './DashboardSkeleton.css';

function DashboardSkeleton({ pageSize = 12 }) {
    return (
        <div className="dashboard-skeleton" aria-busy="true" aria-label="Завантаження дашборду">
            <Card variant="surface" padding="md" className="kpi-section-skeleton">
                <Skeleton variant="rect" height="4.5rem" className="kpi-card-skeleton" />
                <Skeleton variant="rect" height="4.5rem" className="kpi-card-skeleton" />
                <Skeleton variant="rect" height="4.5rem" className="kpi-card-skeleton" />
            </Card>

            <Card variant="surface" padding="md">
                <Skeleton variant="rect" height="22rem" radius="md" />
            </Card>

            <div className="dashboard-main-skeleton">
                <div className="anime-section-skeleton">
                    <Skeleton variant="rect" height="2.75rem" radius="md" />
                    <AnimeListSkeleton count={pageSize} />
                </div>
                <Card variant="surface" padding="md" className="filter-sidebar-skeleton">
                    <Skeleton variant="text" width="55%" height="1.25rem" />
                    <Skeleton variant="rect" height="2.375rem" />
                    <Skeleton variant="rect" height="2.375rem" />
                    <Skeleton variant="rect" height="10rem" />
                </Card>
            </div>
        </div>
    );
}

export default DashboardSkeleton;
