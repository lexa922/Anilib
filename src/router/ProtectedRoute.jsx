import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore, selectIsAuthenticated } from '../store/index.js';
import { ROUTES } from './routes.js';

export function ProtectedRoute({ redirectTo = ROUTES.LOGIN, children }) {
    const isAuthenticated = useAuthStore(selectIsAuthenticated);
    const location = useLocation();

    if (!isAuthenticated) {
        return (
            <Navigate
                to={redirectTo}
                replace
                state={{ from: location }}
            />
        );
    }

    return children ?? <Outlet />;
}

export default ProtectedRoute;
