import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeContext } from './ThemeContext.js';

const THEME_STORAGE_KEY = 'anilib_theme';

function readInitialTheme() {
    try {
        if (typeof localStorage !== 'undefined') {
            const saved = localStorage.getItem(THEME_STORAGE_KEY);
            if (saved === 'light' || saved === 'dark') {
                return saved;
            }
        }
    } catch {
        // Ignore storage read errors
    }
    return 'dark';
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(readInitialTheme);
    const isDark = theme === 'dark';

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // Ignore storage write errors
        }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }, []);

    const value = useMemo(() => ({
        theme,
        isDark,
        setTheme,
        toggleTheme
    }), [theme, isDark, toggleTheme]);

    return (
        <ThemeContext.Provider value={value}>
            <div className={`app-theme-wrapper ${isDark ? 'dark-theme' : 'light-theme'}`}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;
