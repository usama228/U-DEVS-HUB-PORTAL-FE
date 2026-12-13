import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { ROLES, ROLE_LIST } from './roleMenus';

/**
 * Where the current user's role comes from, in order:
 *   1. state.auth.auth.role : set by the login response (backend must send `role`)
 *   2. localStorage "devRole" : DEVELOPMENT ONLY (ignored in production builds).
 *      To preview another role's sidebar, run in the browser console:
 *        localStorage.setItem('devRole', 'student')   // admin | hr | instructor | student | customer
 *      then refresh the page.
 *   3. "admin" : default until the backend is connected
 */
export const DEV_ROLE_KEY = 'devRole';

const normalize = (role) => {
    const value = String(role || '').trim().toLowerCase();
    return ROLE_LIST.includes(value) ? value : null;
};

export const resolveRole = (authRole) =>
    normalize(authRole) ||
    (import.meta.env.DEV ? normalize(localStorage.getItem(DEV_ROLE_KEY)) : null) ||
    ROLES.ADMIN;

/** True when the role comes from the real logged-in user (backend), not the dev fallback. */
export const useHasAuthRole = () => Boolean(normalize(useSelector((state) => state.auth.auth.role)));

export const useRole = () => {
    const authRole = useSelector((state) => state.auth.auth.role);
    // Re-render on navigation so a changed role is picked up.
    useLocation();
    return resolveRole(authRole);
};
