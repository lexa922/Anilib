import { useCallback, useEffect, useState } from 'react';
import { userLibraryService } from '../api/userLibraryService.js';
import { setUserProfile, updateUserProfile } from '../store/index.js';
import { toUserProfilePayload } from '../utils/adapters.js';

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
            .catch(() => {});

        return () => controller.abort();
    }, []);
}

export function useUpdateUserProfile() {
    const [isUpdating, setIsUpdating] = useState(false);

    const updateProfile = useCallback(async (updates) => {
        setIsUpdating(true);
        try {
            const saved = await userLibraryService.updateUserProfile(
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

            return updateUserProfile(updates);
        } finally {
            setIsUpdating(false);
        }
    }, []);

    return { updateProfile, isUpdating };
}
