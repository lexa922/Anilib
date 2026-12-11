import { Suspense } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import Toggle from '../components/common/Toggle.jsx';
import { DEFAULT_AVATAR_URL } from '../constants/profileConstants.js';
import { Button, Spinner } from '../design-system/index.js';
import {
    useAuthStore,
    selectIsAuthenticated,
    selectAuthUser,
    logoutUser,
    useFavoritesStore,
    selectFavoritesCount,
    useProfileStore,
    selectUserProfile
} from '../store/index.js';
import { ROUTES } from './routes.js';

function AppHeader() {
    const isAuthenticated = useAuthStore(selectIsAuthenticated);
    const authUser = useAuthStore(selectAuthUser);
    const profile = useProfileStore(selectUserProfile);
    const favoritesCount = useFavoritesStore(selectFavoritesCount);
    const navigate = useNavigate();

    const displayName = profile.username || authUser?.username || 'Профіль';

    const handleLogout = () => {
        logoutUser();
        navigate(ROUTES.HOME, { replace: true });
    };

    return (
        <header className="app-header">
            <Link to={ROUTES.HOME} className="app-brand-link">
                <div className="app-brand">
                    <span className="brand-badge">AL</span>
                    <h1 className="brand-title">Ani<span>Lib</span></h1>
                    <span className="brand-subtitle">Аналітика та каталог аніме</span>
                </div>
            </Link>

            <div className="app-header-right">
                <nav className="app-nav" aria-label="Основна навігація">
                    <NavLink
                        to={ROUTES.HOME}
                        end
                        className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}
                    >
                        Каталог
                    </NavLink>

                    <NavLink
                        to={ROUTES.PROFILE_FAVORITES}
                        className={({ isActive }) => `app-nav-link fav-nav-link ${isActive ? 'active' : ''}`}
                        title="Перейти до обраних тайтлів у профілі"
                    >
                        <span className="fav-nav-heart" aria-hidden="true">♥</span>
                        <span>{favoritesCount}</span>
                    </NavLink>

                    {isAuthenticated ? (
                        <>
                            <NavLink
                                to={ROUTES.PROFILE_LIBRARY}
                                className={({ isActive }) => `app-nav-link profile-link ${isActive ? 'active' : ''}`}
                            >
                                <img
                                    src={profile.avatarUrl || DEFAULT_AVATAR_URL}
                                    alt={displayName}
                                    className="app-nav-avatar"
                                    onError={(e) => {
                                        e.target.src = DEFAULT_AVATAR_URL;
                                    }}
                                />
                                <span className="app-nav-username">{displayName}</span>
                            </NavLink>

                            <Button
                                variant="danger-outline"
                                size="sm"
                                onClick={handleLogout}
                                title="Вийти з особистого кабінету"
                            >
                                Вийти
                            </Button>
                        </>
                    ) : (
                        <NavLink
                            to={ROUTES.LOGIN}
                            className={({ isActive }) => `app-nav-link app-nav-login-link ${isActive ? 'active' : ''}`}
                        >
                            Увійти
                        </NavLink>
                    )}
                </nav>

                <Toggle />
            </div>
        </header>
    );
}

export function MainLayout() {
    return (
        <div className="app-container">
            <AppHeader />

            <main className="app-main">
                <Suspense
                    fallback={
                        <div className="app-route-loading" role="status" aria-live="polite">
                            <Spinner size="sm" variant="primary" decorative />
                            <span>Завантаження сторінки...</span>
                        </div>
                    }
                >
                    <Outlet />
                </Suspense>
            </main>
        </div>
    );
}

export default MainLayout;
