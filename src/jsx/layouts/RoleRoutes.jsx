import { Navigate, Outlet } from 'react-router-dom';
import { useRole } from './nav/useRole';
import { roleHomePath } from './nav/roleMenus';

/**
 * Wraps all routes of one role. If the logged-in user has a different role,
 * they are sent to their own overview page instead.
 */
export const RequireRole = ({ role }) => {
    const currentRole = useRole();
    if (currentRole !== role) {
        return <Navigate to={roleHomePath(currentRole)} replace />;
    }
    return <Outlet />;
};

/** "/" and "/dashboard": send each user to their own role's overview. */
export const RoleHome = () => {
    const role = useRole();
    return <Navigate to={roleHomePath(role)} replace />;
};
