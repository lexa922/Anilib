import { useCallback, useMemo } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { userLibraryService } from '../api/userLibraryService.js';
import { useFetch, useBackNavigation, useEnrichedLibrary } from '../hooks/index.js';
import { useFavoritesStore, selectFavoritesCount } from '../store/index.js';
import { ROUTES } from '../router/routes.js';
import {
    Button,
    Card,
    EmptyState,
    SectionCard
} from '../design-system/index.js';
import KpiCard from '../components/dashboard/KpiCard.jsx';
import ProfileSkeleton from '../components/profile/ProfileSkeleton.jsx';
import ProfileEditorCard from '../components/profile/ProfileEditorCard.jsx';
import ProfileAnalyticsSection from '../components/profile/ProfileAnalyticsSection.jsx';
import './ProfilePage.css';

export function ProfilePage() {
    const handleBack = useBackNavigation(ROUTES.HOME);

    const favoritesCount = useFavoritesStore(selectFavoritesCount);

    const getStats = useCallback((signal) => {
        return userLibraryService.getLibraryStats(signal);
    }, []);
    const {
        data: stats,
        loading: statsLoading,
        error: statsError,
        refetch: refetchStats
    } = useFetch(getStats, []);

    const getLibrary = useCallback((signal) => {
        return userLibraryService.getLibrary(signal);
    }, []);
    const {
        data: libraryItems,
        loading: libraryLoading,
        error: libraryError,
        refetch: refetchLibrary
    } = useFetch(getLibrary, []);

    const { items: enrichedLibraryItems, isEnriching } = useEnrichedLibrary(libraryItems || []);

    const handleRetry = useCallback(() => {
        refetchStats();
        refetchLibrary();
    }, [refetchStats, refetchLibrary]);

    const outletContext = useMemo(() => ({
        libraryItems: enrichedLibraryItems,
        onDeleted: handleRetry
    }), [enrichedLibraryItems, handleRetry]);

    if (statsError || libraryError) {
        const errorDetails = statsError?.message || libraryError?.message || "Не вдалося встановити зв'язок із сервером.";

        return (
            <div className="Profile-page">
                <div className="Profile-nav">
                    <Button variant="outline" size="sm" onClick={handleBack}>
                        ← Назад
                    </Button>
                    <div className="Profile-breadcrumbs">
                        <Link to={ROUTES.HOME}>Головна</Link>
                        <span>/</span>
                        <span className="Profile-breadcrumb-current">Помилка з'єднання</span>
                    </div>
                </div>

                <EmptyState
                    icon="🔌"
                    tone="danger"
                    title="Сервер бази даних недоступний"
                    description="Не вдалося встановити з'єднання з бекендом (Node.js + SQLite). Переконайтеся, що сервер запущено на порті 3001 командою npm run server."
                    badge={`Деталі: ${errorDetails}`}
                    actions={
                        <>
                            <Button variant="primary" size="md" onClick={handleRetry}>
                                ↻ Спробувати знову
                            </Button>
                            <Button as={Link} to={ROUTES.HOME} variant="secondary" size="md">
                                Повернутися до каталогу
                            </Button>
                        </>
                    }
                />
            </div>
        );
    }

    const isInitialLoading = (statsLoading || libraryLoading) && (!stats && !libraryItems);
    if (isInitialLoading) {
        return <ProfileSkeleton />;
    }

    const kpiCards = [
        {
            id: 'stat-completed',
            title: 'Завершено перегляд',
            value: statsLoading ? '...' : (stats?.completedCount ?? 0),
            unit: ' тайтлів'
        },
        {
            id: 'stat-avg-score',
            title: 'Сер. власна оцінка',
            value: statsLoading ? '...' : (stats?.averageScore > 0 ? stats.averageScore : '—'),
            unit: stats?.averageScore > 0 ? ' / 10' : ''
        },
        {
            id: 'stat-episodes',
            title: 'Переглянуто серій',
            value: statsLoading ? '...' : (stats?.totalEpisodesWatched ?? 0),
            unit: ' серій'
        },
        {
            id: 'stat-total',
            title: 'Усього в бібліотеці',
            value: statsLoading ? '...' : (stats?.totalCount ?? 0),
            unit: ' тайтлів'
        },
        {
            id: 'stat-favorites',
            title: 'В обраному',
            value: favoritesCount,
            unit: ' тайтлів'
        }
    ];

    return (
        <div className="Profile-page">
            <div className="Profile-nav">
                <Button variant="outline" size="sm" onClick={handleBack}>
                    ← Назад
                </Button>
                <div className="Profile-breadcrumbs">
                    <Link to={ROUTES.HOME}>Головна</Link>
                    <span>/</span>
                    <span className="Profile-breadcrumb-current">Особистий кабінет</span>
                </div>
            </div>

            <div className="Profile-layout">
                <ProfileEditorCard />

                <div className="Profile-stats-content">
                    <SectionCard
                        title="Базові особисті метрики"
                        headerActions={
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleRetry}
                                title="Оновити дані"
                            >
                                ↻ Оновити
                            </Button>
                        }
                    >
                        <div className="Profile-kpis-grid">
                            {kpiCards.map((card) => (
                                <KpiCard
                                    key={card.id}
                                    title={card.title}
                                    value={card.value}
                                    unit={card.unit}
                                />
                            ))}
                        </div>
                    </SectionCard>

                    <ProfileAnalyticsSection
                        libraryItems={enrichedLibraryItems}
                        isEnriching={isEnriching}
                    />

                    <Card variant="surface" padding="md" className="Profile-collections-box">
                        <nav className="Profile-collections-tabs" role="tablist" aria-label="Колекції профілю">
                            <NavLink
                                to={ROUTES.PROFILE_LIBRARY}
                                replace
                                role="tab"
                                className={({ isActive }) => `Profile-collection-tab ${isActive ? 'active' : ''}`}
                            >
                                📚 Моя бібліотека ({(libraryItems || []).length})
                            </NavLink>
                            <NavLink
                                to={ROUTES.PROFILE_FAVORITES}
                                replace
                                role="tab"
                                className={({ isActive }) => `Profile-collection-tab fav-tab ${isActive ? 'active' : ''}`}
                            >
                                ♥ Обрані тайтли ({favoritesCount})
                            </NavLink>
                        </nav>

                        <div role="tabpanel">
                            <Outlet context={outletContext} />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;
