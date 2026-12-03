import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore, selectIsAuthenticated } from '../store/index.js';
import { ROUTES } from './routes.js';

export function PublicOnlyRoute({ fallbackTo = ROUTES.PROFILE_LIBRARY, children }) {
    const isAuthenticated = useAuthStore(selectIsAuthenticated);
    const location = useLocation();

    if (isAuthenticated) {
        const fromLocation = location.state?.from;
        const target = fromLocation?.pathname
            ? `${fromLocation.pathname}${fromLocation.search || ''}`
            : fallbackTo;

        return <Navigate to={target} replace />;
    }

    return children ?? <Outlet />;
}

export default PublicOnlyRoute;
