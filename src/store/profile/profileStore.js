import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { DEFAULT_USER_PROFILE } from '../../constants/profileConstants.js';
import { normalizeUserProfile } from '../../utils/adapters.js';

export const createInitialProfileState = () => ({
    profile: { ...DEFAULT_USER_PROFILE }
});

export const useProfileStore = create(
    devtools(
        persist(
            () => createInitialProfileState(),
            {
                name: 'anilib-profile-store',
                version: 1,
                merge: (persistedState, currentState) => ({
                    ...currentState,
                    profile: normalizeUserProfile(persistedState?.profile)
                })
            }
        ),
        {
            name: 'ProfileStore',
            enabled: import.meta.env.DEV
        }
    )
);
