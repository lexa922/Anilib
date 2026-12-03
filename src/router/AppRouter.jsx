import { lazy } from 'react';
import { Routes, Route, Navigate, useParams, useOutletContext } from 'react-router-dom';
import MainLayout from './MainLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import PublicOnlyRoute from './PublicOnlyRoute.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import { ROUTES, isValidAnimeId } from './routes.js';

const DashboardPage = lazy(() => import('../pages/DashboardPage.jsx'));
const AnimeDetailPage = lazy(() => import('../pages/AnimeDetailPage.jsx'));
const ProfilePage = lazy(() => import('../pages/ProfilePage.jsx'));
const LoginPage = lazy(() => import('../pages/LoginPage.jsx'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'));
const ProfileLibraryList = lazy(() => import('../components/profile/ProfileLibraryList.jsx'));
const ProfileFavoritesList = lazy(() => import('../components/profile/ProfileFavoritesList.jsx'));

function ValidatedAnimeDetailRoute() {
    const { id } = useParams();

    if (!isValidAnimeId(id)) {
        return <NotFoundPage />;
    }

    return <AnimeDetailPage />;
}

function ProfileLibraryOutlet() {
    const { libraryItems = [], onDeleted } = useOutletContext() || {};
    return <ProfileLibraryList libraryItems={libraryItems} onDeleted={onDeleted} />;
}

export function AppRouter() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path={ROUTES.HOME} element={<DashboardPage />} />

                    <Route element={<PublicOnlyRoute />}>
                        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                    </Route>

                    <Route path={ROUTES.ANIME_ROOT}>
                        <Route index element={<Navigate to={ROUTES.HOME} replace />} />
                        <Route path=":id" element={<ValidatedAnimeDetailRoute />} />
                    </Route>

                    <Route element={<ProtectedRoute />}>
                        <Route path={ROUTES.PROFILE_ROOT} element={<ProfilePage />}>
                            <Route index element={<Navigate to="library" replace />} />
                            <Route path="library" element={<ProfileLibraryOutlet />} />
                            <Route path="favorites" element={<ProfileFavoritesList />} />
                            <Route path="*" element={<Navigate to="library" replace />} />
                        </Route>
                    </Route>

                    <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
                </Route>
            </Routes>
        </>
    );
}

export default AppRouter;
