import { useRatingsStore } from './ratingsStore.js';

export function setUserRating(animeId, score) {
    if (!animeId) return;
    const key = String(animeId);

    useRatingsStore.setState(
        (state) => ({
            ratingsById: {
                ...state.ratingsById,
                [key]: Number(score)
            }
        }),
        undefined,
        'ratings/setUserRating'
    );
}

export function deleteUserRating(animeId) {
    if (!animeId) return;
    const key = String(animeId);

    useRatingsStore.setState(
        (state) => {
            if (!Object.hasOwn(state.ratingsById, key)) return state;
            const nextRatings = { ...state.ratingsById };
            delete nextRatings[key];
            return { ratingsById: nextRatings };
        },
        undefined,
        'ratings/deleteUserRating'
    );
}

export function mergeUserRatings(ratingsMap = {}) {
    if (!ratingsMap || typeof ratingsMap !== 'object') return;

    useRatingsStore.setState(
        (state) => ({
            ratingsById: {
                ...ratingsMap,
                ...state.ratingsById
            }
        }),
        undefined,
        'ratings/mergeUserRatings'
    );
}
