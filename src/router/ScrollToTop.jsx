import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTES } from './routes.js';

function isProfileTabPath(pathname) {
    return pathname === ROUTES.PROFILE_ROOT || pathname.startsWith(`${ROUTES.PROFILE_ROOT}/`);
}

export function ScrollToTop() {
    const { pathname } = useLocation();
    const prevPathnameRef = useRef(pathname);

    useEffect(() => {
        const prevPathname = prevPathnameRef.current;
        prevPathnameRef.current = pathname;

        if (isProfileTabPath(prevPathname) && isProfileTabPath(pathname)) {
            return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, [pathname]);

    return null;
}

export default ScrollToTop;
