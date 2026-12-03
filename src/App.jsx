import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Toggle from './components/Toggle';
import { ThemeProvider } from './context/index.js';
import { DEFAULT_AVATAR_URL } from './constants/profileConstants.js';
import { useProfileSync, useRatingsSync } from './hooks/index.js';
import {
    useFavoritesStore,
    selectFavoritesCount,
    useProfileStore,
    selectUserProfile
} from './store/index.js';
import "./App.css";

const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));
const AnimeDetailPage = lazy(() => import('./pages/AnimeDetailPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function AppHeader() {
    const profile = useProfileStore(selectUserProfile);
    const favoritesCount = useFavoritesStore(selectFavoritesCount);
    const location = useLocation();

    const searchParams = new URLSearchParams(location.search);
    const isCatalog = location.pathname === '/';
    const isProfile = location.pathname === '/profile';
    const isFavoritesTab = isProfile && searchParams.get('tab') === 'favorites';

    return (
        <header className="app-header">
            <Link to="/" className="app-brand-link">
                <div className="app-brand">
                    <span className="brand-badge">AL</span>
                    <h1 className="brand-title">Ani<span>Lib</span></h1>
                    <span className="brand-subtitle">Аналітика та каталог аніме</span>
                </div>
            </Link>

            <div className="app-header-right">
                <nav className="app-nav">
                    <Link
                        to="/"
                        className={`app-nav-link ${isCatalog ? 'active' : ''}`}
                    >
                        Каталог
                    </Link>
                    <Link
                        to="/profile?tab=favorites"
                        className={`app-nav-link fav-nav-link ${isFavoritesTab ? 'active' : ''}`}
                        title="Перейти до обраних тайтлів у профілі"
                    >
                        <span className="fav-nav-heart" aria-hidden="true">♥</span>
                        <span>{favoritesCount}</span>
                    </Link>
                    <Link
                        to="/profile"
                        className={`app-nav-link profile-link ${isProfile && !isFavoritesTab ? 'active' : ''}`}
                    >
                        <img
                            src={profile.avatarUrl || DEFAULT_AVATAR_URL}
                            alt={profile.username}
                            className="app-nav-avatar"
                            onError={(e) => {
                                e.target.src = DEFAULT_AVATAR_URL;
                            }}
                        />
                        <span className="app-nav-username">{profile.username || 'Профіль'}</span>
                    </Link>
                </nav>

                <Toggle />
            </div>
        </header>
    );
}

export function App() {
    useProfileSync();
    useRatingsSync();

    return (
        <BrowserRouter>
            <ThemeProvider>
                <div className="app-container">
                    <AppHeader />

                    <main className="app-main">
                        <Suspense
                            fallback={
                                <div className="app-route-loading" role="status" aria-live="polite">
                                    Завантаження сторінки...
                                </div>
                            }
                        >
                            <Routes>
                                <Route path="/" element={<DashboardPage />} />
                                <Route path="/anime/:id" element={<AnimeDetailPage />} />
                                <Route path="/profile" element={<ProfilePage />} />
                                <Route path="*" element={<NotFoundPage />} />
                            </Routes>
                        </Suspense>
                    </main>
                </div>
            </ThemeProvider>
        </BrowserRouter>
    );
}

export default App;
