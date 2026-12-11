import { DEFAULT_USER_PROFILE } from '../../constants/profileConstants.js';
import { normalizeUserProfile } from '../../utils/adapters.js';
import { useProfileStore } from './profileStore.js';

export function setUserProfile(rawProfile) {
    const normalized = normalizeUserProfile(rawProfile);
    useProfileStore.setState(
        { profile: normalized },
        undefined,
        'profile/setUserProfile'
    );
    return normalized;
}

export function updateUserProfile(updates = {}) {
    let nextProfile = null;
    useProfileStore.setState(
        (state) => {
            nextProfile = normalizeUserProfile({
                ...state.profile,
                ...updates
            });
            return { profile: nextProfile };
        },
        undefined,
        'profile/updateUserProfile'
    );
    return nextProfile;
}

export function resetUserProfile() {
    useProfileStore.setState(
        { profile: { ...DEFAULT_USER_PROFILE } },
        undefined,
        'profile/resetUserProfile'
    );
}
