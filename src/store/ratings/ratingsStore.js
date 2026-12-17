import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export const INITIAL_RATINGS_STATE = {
    ratingsById: {}
};

export const useRatingsStore = create(
    devtools(
        () => ({ ...INITIAL_RATINGS_STATE }),
        {
            name: 'RatingsStore',
            enabled: import.meta.env.DEV
        }
    )
);
