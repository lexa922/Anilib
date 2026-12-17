import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export const INITIAL_AUTH_STATE = {
    isAuthenticated: false,
    user: null
};

export const useAuthStore = create(
    devtools(
        persist(
            () => ({ ...INITIAL_AUTH_STATE }),
            {
                name: 'anilib-auth-store',
                version: 1
            }
        ),
        {
            name: 'AuthStore',
            enabled: import.meta.env.DEV
        }
    )
);
