import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export const INITIAL_FAVORITES_STATE = {
    favoritesById: {}
};

export const useFavoritesStore = create(
    devtools(
        persist(
            () => ({ ...INITIAL_FAVORITES_STATE }),
            {
                name: 'anilib-favorites-store',
                version: 1
            }
        ),
        {
            name: 'FavoritesStore',
            enabled: import.meta.env.DEV
        }
    )
);
