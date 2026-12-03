import { useEffect } from 'react';
import { userLibraryService } from '../api/userLibraryService.js';
import { mergeUserRatings } from '../store/index.js';
import { extractRatingsMap } from '../utils/adapters.js';

/**
 * Hydrates user anime ratings from the local backend library into the ratings store on mount.
 */
export function useRatingsSync() {
    useEffect(() => {
        const controller = new AbortController();

        userLibraryService
            .getLibrary(controller.signal)
            .then((items) => {
                if (!controller.signal.aborted && Array.isArray(items)) {
                    mergeUserRatings(extractRatingsMap(items));
                }
            })
            .catch(() => {
                // Non-fatal: keep ratings empty if local server is offline
            });

        return () => controller.abort();
    }, []);
}
