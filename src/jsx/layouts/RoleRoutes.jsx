import React from 'react';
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

/** Temporary page for menu items whose screen is not built yet. */
export const ComingSoon = ({ title }) => (
    <div className="row">
        <div className="col-12">
            <div className="card">
                <div className="card-body text-center py-5">
                    <h2 className="mb-2">{title}</h2>
                    <p className="mb-0">This page is coming soon.</p>
                </div>
            </div>
        </div>
    </div>
);
