/**
 * Role based sidebar menus (from the UDevs Hub UI/UX design pack).
 *
 * Every role has its own list. Each item:
 *   title  - text shown in the sidebar
 *   to     - route path, always from ROUTES (src/jsx/routes/paths.js)
 *   icon   - Font Awesome 6 class. Not shown in the sidebar for now: the design uses the same
 *            small square for every item. Kept so icons can be switched on later.
 *   action - instead of `to`, a special action handled by the sidebar ("logout")
 *
 * Only the leads (Ayesha / Muneeb) edit this file. Each item's page is connected
 * in src/jsx/index.jsx to a placeholder file in src/jsx/pages/<role>/.
 */

import { ROUTES } from '../../routes/paths';

export const ROLES = {
    ADMIN: 'admin',
    HR: 'hr',
    INSTRUCTOR: 'instructor',
    STUDENT: 'student',
    CUSTOMER: 'customer',
};

export const ROLE_LIST = Object.values(ROLES);

export const ROLE_LABELS = {
    [ROLES.ADMIN]: 'Admin',
    [ROLES.HR]: 'HR',
    [ROLES.INSTRUCTOR]: 'Instructor',
    [ROLES.STUDENT]: 'Student',
    [ROLES.CUSTOMER]: 'Customer',
};

const LOGOUT = { title: 'Log out', action: 'logout', icon: 'fa-solid fa-right-from-bracket' };

export const ROLE_MENUS = {
    // Admin (Usama, UDevs HR, UDevs Admin): full access
    [ROLES.ADMIN]: [
        { title: 'Overview',     to: ROUTES.ADMIN_OVERVIEW,     icon: 'fa-solid fa-gauge-high' },
        { title: 'Users',        to: ROUTES.ADMIN_USERS,        icon: 'fa-solid fa-users' },
        { title: 'Courses',      to: ROUTES.ADMIN_COURSES,      icon: 'fa-solid fa-book-open' },
        { title: 'Classes',      to: ROUTES.ADMIN_CLASSES,      icon: 'fa-solid fa-chalkboard-user' },
        { title: 'Enrollments',  to: ROUTES.ADMIN_ENROLLMENTS,  icon: 'fa-solid fa-user-check' },
        { title: 'Attendance',   to: ROUTES.ADMIN_ATTENDANCE,   icon: 'fa-solid fa-clipboard-check' },
        { title: 'Recruitment',  to: ROUTES.ADMIN_RECRUITMENT,  icon: 'fa-solid fa-user-tie' },
        { title: 'Activity log', to: ROUTES.ADMIN_ACTIVITY_LOG, icon: 'fa-solid fa-clock-rotate-left' },
        { title: 'Services',     to: ROUTES.ADMIN_SERVICES,     icon: 'fa-solid fa-server' },
        { title: 'AI Assistant', to: ROUTES.ADMIN_AI_ASSISTANT, icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // HR: recruitment board, people (view only), activity log
    [ROLES.HR]: [
        { title: 'Overview',     to: ROUTES.HR_OVERVIEW,     icon: 'fa-solid fa-gauge-high' },
        { title: 'Recruitment',  to: ROUTES.HR_RECRUITMENT,  icon: 'fa-solid fa-user-tie' },
        { title: 'People',       to: ROUTES.HR_PEOPLE,       icon: 'fa-solid fa-address-book' },
        { title: 'Activity log', to: ROUTES.HR_ACTIVITY_LOG, icon: 'fa-solid fa-clock-rotate-left' },
        { title: 'AI Assistant', to: ROUTES.HR_AI_ASSISTANT, icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // Instructor: only their own classes and students
    [ROLES.INSTRUCTOR]: [
        { title: 'Overview',     to: ROUTES.INSTRUCTOR_OVERVIEW,     icon: 'fa-solid fa-gauge-high' },
        { title: 'My classes',   to: ROUTES.INSTRUCTOR_CLASSES,      icon: 'fa-solid fa-chalkboard-user' },
        { title: 'My students',  to: ROUTES.INSTRUCTOR_STUDENTS,     icon: 'fa-solid fa-graduation-cap' },
        { title: 'Attendance',   to: ROUTES.INSTRUCTOR_ATTENDANCE,   icon: 'fa-solid fa-clipboard-check' },
        { title: 'Profile',      to: ROUTES.INSTRUCTOR_PROFILE,      icon: 'fa-solid fa-user' },
        { title: 'AI Assistant', to: ROUTES.INSTRUCTOR_AI_ASSISTANT, icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // Student
    [ROLES.STUDENT]: [
        { title: 'Overview',       to: ROUTES.STUDENT_OVERVIEW,      icon: 'fa-solid fa-gauge-high' },
        { title: 'Courses',        to: ROUTES.STUDENT_COURSES,       icon: 'fa-solid fa-book-open' },
        { title: 'Class timings',  to: ROUTES.STUDENT_CLASS_TIMINGS, icon: 'fa-solid fa-calendar-days' },
        { title: 'My enrollments', to: ROUTES.STUDENT_ENROLLMENTS,   icon: 'fa-solid fa-user-check' },
        { title: 'My attendance',  to: ROUTES.STUDENT_ATTENDANCE,    icon: 'fa-solid fa-clipboard-check' },
        { title: 'Profile',        to: ROUTES.STUDENT_PROFILE,       icon: 'fa-solid fa-user' },
        { title: 'AI Assistant',   to: ROUTES.STUDENT_AI_ASSISTANT,  icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // Customer (public sign up): services and courses
    [ROLES.CUSTOMER]: [
        { title: 'Overview',     to: ROUTES.CUSTOMER_OVERVIEW,     icon: 'fa-solid fa-gauge-high' },
        { title: 'Services',     to: ROUTES.CUSTOMER_SERVICES,     icon: 'fa-solid fa-server' },
        { title: 'Courses',      to: ROUTES.CUSTOMER_COURSES,      icon: 'fa-solid fa-book-open' },
        { title: 'AI Assistant', to: ROUTES.CUSTOMER_AI_ASSISTANT, icon: 'fa-solid fa-robot' },
        { title: 'Profile',      to: ROUTES.CUSTOMER_PROFILE,      icon: 'fa-solid fa-user' },
        LOGOUT,
    ],
};

/**
 * Pages a role can open from the top header (icon buttons next to the avatar)
 * instead of the sidebar. They get a route like menu items do.
 *   title - page title and tooltip
 *   to    - route path
 *   icon  - Font Awesome 6 class shown in the header
 */
export const ROLE_HEADER_LINKS = {
    [ROLES.ADMIN]: [
        { title: 'Settings', to: ROUTES.ADMIN_SETTINGS, icon: 'fa-solid fa-gear' },
    ],
};

/** Every routed page of a role: sidebar items + header links. */
export const rolePages = (role) => [...(ROLE_MENUS[role] || []), ...(ROLE_HEADER_LINKS[role] || [])].filter((item) => item.to);

/** Where each role lands after login. */
export const roleHomePath = (role) => ROUTES[`${role.toUpperCase()}_OVERVIEW`] || ROUTES.LOGIN;
