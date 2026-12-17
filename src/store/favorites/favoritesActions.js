import { toCompactFavorite } from '../../utils/adapters.js';
import { useFavoritesStore } from './favoritesStore.js';

export function toggleFavorite(anime) {
    if (!anime?.id) return;
    const key = String(anime.id);

    useFavoritesStore.setState(
        (state) => {
            if (state.favoritesById[key]) {
                const nextFavorites = { ...state.favoritesById };
                delete nextFavorites[key];
                return { favoritesById: nextFavorites };
            }

            return {
                favoritesById: {
                    ...state.favoritesById,
                    [key]: toCompactFavorite(anime)
                }
            };
        },
        undefined,
        'favorites/toggle'
    );
}

export function deleteAllFavorites() {
    useFavoritesStore.setState(
        { favoritesById: {} },
        undefined,
        'favorites/deleteAll'
    );
}
