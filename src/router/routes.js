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

/**
 * Checks whether a dynamic `:id` route parameter is a valid positive numeric anime ID.
 * @param {string|number|undefined|null} id
 * @returns {boolean}
 */
export function isValidAnimeId(id) {
    return typeof id === 'string' || typeof id === 'number'
        ? VALID_ANIME_ID_REGEX.test(String(id).trim())
        : false;
}

/**
 * Builds the path for an anime detail page.
 * @param {string|number} id
 * @returns {string}
 */
export function buildAnimeDetailPath(id) {
    return `${ROUTES.ANIME_ROOT}/${encodeURIComponent(String(id))}`;
}

/**
 * Builds the path for a profile section tab.
 * @param {'library'|'favorites'} tab
 * @returns {string}
 */
export function buildProfileTabPath(tab) {
    return tab === 'favorites' ? ROUTES.PROFILE_FAVORITES : ROUTES.PROFILE_LIBRARY;
}
