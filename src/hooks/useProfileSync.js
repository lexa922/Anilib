import { useCallback, useEffect, useState } from 'react';
import { userLibraryService } from '../api/userLibraryService.js';
import { setUserProfile, patchUserProfile } from '../store/index.js';
import { toUserProfilePayload } from '../utils/adapters.js';

/**
 * Syncs the user profile from the local backend into the profile store on mount.
 */
export function useProfileSync() {
    useEffect(() => {
        const controller = new AbortController();

        userLibraryService
            .getUserProfile(controller.signal)
            .then((data) => {
                if (!controller.signal.aborted && data?.username) {
                    setUserProfile(data);
                }
            })
            .catch(() => {
                // Non-fatal: keep cached/default profile if local server is offline
            });

        return () => controller.abort();
    }, []);
}

/**
 * Provides an async mutation function to save user profile updates to the backend
 * and update the profile store.
 */
export function useSaveUserProfile() {
    const [isSaving, setIsSaving] = useState(false);

    const saveProfile = useCallback(async (updates) => {
        setIsSaving(true);
        try {
            const saved = await userLibraryService.saveUserProfile(
                toUserProfilePayload(updates)
            );

            if (saved?.username) {
                return setUserProfile({
                    username: saved.username,
                    avatarUrl: saved.avatar_url || updates.avatarUrl,
                    bio: saved.bio !== undefined && saved.bio !== null ? saved.bio : updates.bio,
                    updatedAt: saved.updated_at ?? null
                });
            }

            return patchUserProfile(updates);
        } finally {
            setIsSaving(false);
        }
    }, []);

    return { saveProfile, isSaving };
}
