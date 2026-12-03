import { INITIAL_AUTH_STATE, useAuthStore } from './authStore.js';

export function loginUser({ username, role = 'user' } = {}) {
    const trimmed = String(username || '').trim();
    if (!trimmed) return null;

    const user = {
        username: trimmed,
        role,
        loggedInAt: new Date().toISOString()
    };

    useAuthStore.setState(
        {
            isAuthenticated: true,
            user
        },
        undefined,
        'auth/login'
    );

    return user;
}

export function logoutUser() {
    useAuthStore.setState(
        { ...INITIAL_AUTH_STATE },
        undefined,
        'auth/logout'
    );
}
