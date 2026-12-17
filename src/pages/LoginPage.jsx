import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    loginUser,
    useProfileStore,
    selectUserProfile,
    updateUserProfile
} from '../store/index.js';
import { ROUTES } from '../router/routes.js';
import { Card, Badge, Button, Input, FormField } from '../design-system/index.js';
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
            updateUserProfile({ username: trimmedName });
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
            <Card variant="elevated" padding="lg" className="Login-card">
                <div className="Login-header">
                    <Badge variant="primary" size="md" pill>🔒 Особистий кабінет</Badge>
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
                    <FormField label="Ім'я користувача" htmlFor="login-username" required>
                        <Input
                            id="login-username"
                            type="text"
                            size="md"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder="Anime Fan"
                            autoComplete="username"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            maxLength={30}
                        />
                    </FormField>

                    <FormField
                        label="Пароль (демо)"
                        htmlFor="login-password"
                        required
                        error={error || undefined}
                    >
                        <Input
                            id="login-password"
                            type="password"
                            size="md"
                            invalid={Boolean(error)}
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder="Мінімум 4 символи"
                            autoComplete="current-password"
                        />
                    </FormField>

                    <Button type="submit" variant="primary" size="lg" fullWidth>
                        Увійти
                    </Button>
                </form>

                <div className="Login-divider">
                    <span>або</span>
                </div>

                <Button variant="outline" size="md" fullWidth onClick={handleDemoLogin}>
                    Швидкий демо-вхід ({username.trim() || profile.username || 'Anime Fan'})
                </Button>

                <div className="Login-footer">
                    <Link to={ROUTES.HOME} className="Login-back-link">
                        ← Повернутися до каталогу
                    </Link>
                </div>
            </Card>
        </div>
    );
}

export default LoginPage;
