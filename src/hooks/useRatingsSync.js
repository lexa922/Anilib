import { useEffect } from 'react';
import { userLibraryService } from '../api/userLibraryService.js';
import { mergeUserRatings } from '../store/index.js';
import { extractRatingsMap } from '../utils/adapters.js';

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
            .catch(() => {});

        return () => controller.abort();
    }, []);
}
