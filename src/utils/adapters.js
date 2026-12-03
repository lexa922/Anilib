import { DEFAULT_AVATAR_URL, DEFAULT_USER_PROFILE } from '../constants/profileConstants.js';

export function normalizeAnime(rawItem) {
    if (!rawItem) return null;

    if (rawItem.attributes) {
        const attrs = rawItem.attributes;
        const rating = attrs.averageRating;
        const normalizedScore = rating ? (parseFloat(rating) / 10).toFixed(1) : null;
        const rawDate = attrs.startDate || null;
        const parsedYear = rawDate ? new Date(rawDate).getFullYear() : null;

        return {
            id: String(rawItem.id),
            title: attrs.canonicalTitle || attrs.titles?.en || attrs.titles?.en_jp || attrs.titles?.ja_jp || 'Без назви',
            canonicalTitle: attrs.canonicalTitle || '',
            englishTitle: attrs.titles?.en || '',
            japaneseTitle: attrs.titles?.ja_jp || '',
            score: normalizedScore,
            episodes: attrs.episodeCount ?? null,
            episodeLength: attrs.episodeLength ?? null,
            totalLength: attrs.totalLength ?? null,
            status: attrs.status ?? '',
            subtype: attrs.subtype || attrs.showType || '',
            ageRating: attrs.ageRating || '',
            ageRatingGuide: attrs.ageRatingGuide || '',
            userCount: attrs.userCount || 0,
            favoritesCount: attrs.favoritesCount || 0,
            popularityRank: attrs.popularityRank ?? null,
            ratingRank: attrs.ratingRank ?? null,
            youtubeVideoId: attrs.youtubeVideoId || '',
            poster: attrs.posterImage?.large || attrs.posterImage?.medium || attrs.posterImage?.small || attrs.posterImage?.original || '',
            coverImage: attrs.coverImage?.large || attrs.coverImage?.original || attrs.coverImage?.small || '',
            synopsis: attrs.synopsis || attrs.description || '',
            genres: rawItem.genres || [],
            startDate: rawDate,
            endDate: attrs.endDate || null,
            year: parsedYear
        };
    }

    const id = rawItem.id ?? rawItem.mal_id;
    const score = rawItem.score != null ? Number(rawItem.score).toFixed(1) : null;
    const poster = rawItem.poster || rawItem.images?.jpg?.image_url || '';
    const mockYear = rawItem.year ?? null;

    return {
        id: String(id),
        title: rawItem.title || 'Без назви',
        canonicalTitle: rawItem.title || '',
        englishTitle: rawItem.englishTitle || '',
        japaneseTitle: rawItem.japaneseTitle || '',
        score: score,
        episodes: rawItem.episodes ?? null,
        episodeLength: rawItem.episodeLength ?? null,
        totalLength: rawItem.totalLength ?? null,
        status: rawItem.status ?? '',
        subtype: rawItem.subtype || rawItem.type || 'TV',
        ageRating: rawItem.ageRating || '',
        ageRatingGuide: rawItem.ageRatingGuide || '',
        userCount: rawItem.userCount || 0,
        favoritesCount: rawItem.favoritesCount || 0,
        popularityRank: rawItem.popularityRank ?? null,
        ratingRank: rawItem.ratingRank ?? null,
        youtubeVideoId: rawItem.youtubeVideoId || '',
        poster: poster,
        coverImage: rawItem.coverImage || '',
        synopsis: rawItem.synopsis || '',
        genres: rawItem.genres || [],
        startDate: mockYear ? `${mockYear}-01-01` : null,
        endDate: null,
        year: mockYear
    };
}

/**
 * Converts a normalized anime entity into a compact snapshot for favorites storage.
 * @param {Object} anime
 * @returns {Object}
 */
export function toCompactFavorite(anime) {
    return {
        id: String(anime.id),
        title: anime.title || 'Без назви',
        score: anime.score ?? null,
        episodes: anime.episodes ?? null,
        status: anime.status ?? '',
        subtype: anime.subtype || '',
        startDate: anime.startDate || null,
        year: anime.year ?? null,
        userCount: anime.userCount || 0,
        poster: anime.poster || '',
        genres: Array.isArray(anime.genres) ? [...anime.genres] : []
    };
}

/**
 * Normalizes a raw API (snake_case) or cached profile object into camelCase domain format.
 * @param {Object|null|undefined} rawProfile
 * @returns {{ username: string, avatarUrl: string, bio: string, updatedAt: string|null }}
 */
export function normalizeUserProfile(rawProfile) {
    if (!rawProfile || typeof rawProfile !== 'object') {
        return { ...DEFAULT_USER_PROFILE };
    }

    const avatarUrl = rawProfile.avatarUrl ?? rawProfile.avatar_url;
    const updatedAt = rawProfile.updatedAt ?? rawProfile.updated_at ?? null;

    return {
        username: rawProfile.username || DEFAULT_USER_PROFILE.username,
        avatarUrl: avatarUrl || DEFAULT_AVATAR_URL,
        bio: rawProfile.bio !== undefined && rawProfile.bio !== null
            ? rawProfile.bio
            : DEFAULT_USER_PROFILE.bio,
        updatedAt
    };
}

/**
 * Converts frontend camelCase profile updates into the backend snake_case payload.
 * @param {{ username?: string, avatarUrl?: string, bio?: string }} profile
 * @returns {{ username: string, avatar_url: string, bio: string }}
 */
export function toUserProfilePayload(profile = {}) {
    return {
        username: profile.username ?? '',
        avatar_url: profile.avatarUrl ?? profile.avatar_url ?? '',
        bio: profile.bio ?? ''
    };
}

/**
 * Extracts a `{ [animeId]: score }` map from raw library items returned by the API.
 * @param {Array<Object>} libraryItems
 * @returns {Record<string, number>}
 */
export function extractRatingsMap(libraryItems = []) {
    if (!Array.isArray(libraryItems)) return {};

    const ratingsById = {};
    for (const item of libraryItems) {
        if (item && item.id && Number(item.user_score) > 0) {
            ratingsById[String(item.id)] = Number(item.user_score);
        }
    }
    return ratingsById;
}
