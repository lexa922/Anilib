export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    ANIME_ROOT: '/anime',
    ANIME_DETAIL: '/anime/:id',
    PROFILE_ROOT: '/profile',
    PROFILE_LIBRARY: '/profile/library',
    PROFILE_FAVORITES: '/profile/favorites',
    NOT_FOUND: '*'
};

const VALID_ANIME_ID_REGEX = /^\d+$/;

export function isValidAnimeId(id) {
    return typeof id === 'string' || typeof id === 'number'
        ? VALID_ANIME_ID_REGEX.test(String(id).trim())
        : false;
}

export function buildAnimeDetailPath(id) {
    return `${ROUTES.ANIME_ROOT}/${encodeURIComponent(String(id))}`;
}

export function buildProfileTabPath(tab) {
    return tab === 'favorites' ? ROUTES.PROFILE_FAVORITES : ROUTES.PROFILE_LIBRARY;
}
