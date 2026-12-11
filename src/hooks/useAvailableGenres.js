import { useCallback, useMemo } from 'react';
import { animeApiClient } from '../services/index.js';
import { useFetch } from './useFetch.js';

export function useAvailableGenres(animeList = []) {
    const getCategories = useCallback((signal) => {
        return animeApiClient.getCategories(40, signal);
    }, []);

    const { data: categoriesData } = useFetch(getCategories, []);

    return useMemo(() => {
        const categories = Array.isArray(categoriesData) ? categoriesData : [];
        const uniqueGenres = new Set();

        categories.forEach((cat) => {
            const name = typeof cat === 'string' ? cat : (cat.title || cat.name || cat.slug);
            if (name) uniqueGenres.add(name);
        });

        animeList.forEach((anime) => {
            (anime.genres || []).forEach((genre) => {
                const name = typeof genre === 'string' ? genre : genre.name;
                if (name) uniqueGenres.add(name);
            });
        });

        return Array.from(uniqueGenres).sort();
    }, [categoriesData, animeList]);
}

export default useAvailableGenres;
