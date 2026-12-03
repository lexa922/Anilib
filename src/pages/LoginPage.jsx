import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    loginUser,
    useProfileStore,
    selectUserProfile,
    patchUserProfile
} from '../store/index.js';
import { ROUTES } from '../router/routes.js';
import './LoginPage.css';

export function LoginPage() {
    const profile = useProfileStore(selectUserProfile);
    const location = useLocation();
    const navigate = useNavigate();

    const [username, setUsername] = useState(profile.username || '');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const fromLocation = location.state?.from;
    const redirectTarget = fromLocation?.pathname
        ? `${fromLocation.pathname}${fromLocation.search || ''}`
        : ROUTES.PROFILE_LIBRARY;

    const completeLogin = (name) => {
        const trimmedName = name.trim();
        loginUser({ username: trimmedName });
        if (trimmedName && trimmedName !== profile.username) {
            patchUserProfile({ username: trimmedName });
        }
        navigate(redirectTarget, { replace: true });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedName = username.trim();

        if (!trimmedName) {
            setError("Введіть ім'я користувача для входу.");
            return;
        }
        if (password.trim().length < 4) {
            setError('Пароль має містити щонайменше 4 символи (демо-режим).');
            return;
        }

        setError('');
        completeLogin(trimmedName);
    };

    const handleDemoLogin = () => {
        setError('');
        completeLogin(username.trim() || profile.username || 'Anime Fan');
    };

    return (
        <div className="Login-page">
            <div className="Login-card">
                <div className="Login-header">
                    <span className="Login-badge">🔒 Особистий кабінет</span>
                    <h2 className="Login-title">Вхід до AniLib</h2>
                    <p className="Login-subtitle">
                        Увійдіть, щоб відкрити особисту бібліотеку, обрані тайтли та персональну аналітику.
                    </p>
                </div>

                {fromLocation?.pathname && (
                    <div className="Login-redirect-notice" role="status">
                        Для перегляду сторінки <code>{fromLocation.pathname}</code> необхідна авторизація.
                    </div>
                )}

                <form className="Login-form" onSubmit={handleSubmit} noValidate>
                    <div className="Login-field">
                        <label htmlFor="login-username" className="Login-label">
                            Ім'я користувача
                        </label>
                        <input
                            id="login-username"
                            type="text"
                            className="Login-input"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder="Anime Fan"
                            autoComplete="username"
                            maxLength={30}
                        />
                    </div>

                    <div className="Login-field">
                        <label htmlFor="login-password" className="Login-label">
                            Пароль (демо)
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            className="Login-input"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder="Мінімум 4 символи"
                            autoComplete="current-password"
                        />
                    </div>

                    {error && (
                        <div className="Login-error" role="alert">
                            {error}
                        </div>
                    )}

                    <button type="submit" className="Login-submit-btn">
                        Увійти
                    </button>
                </form>

                <div className="Login-divider">
                    <span>або</span>
                </div>

                <button
                    type="button"
                    className="Login-demo-btn"
                    onClick={handleDemoLogin}
                >
                    Швидкий демо-вхід ({username.trim() || profile.username || 'Anime Fan'})
                </button>

                <div className="Login-footer">
                    <Link to={ROUTES.HOME} className="Login-back-link">
                        ← Повернутися до каталогу
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
