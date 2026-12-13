/**
 * Role based sidebar menus (from the UDevs Hub UI/UX design pack).
 *
 * Every role has its own list. Each item:
 *   title  - text shown in the sidebar
 *   to     - route path (also registered as a route in jsx/index.jsx)
 *   icon   - Font Awesome 6 class. Not shown in the sidebar for now: the design uses the same
 *            small square for every item. Kept so icons can be switched on later.
 *   action - instead of `to`, a special action handled by the sidebar ("logout")
 *
 * To add a menu item: add it to the role's list below. The route is created
 * automatically and shows a "coming soon" page until the real page is built.
 */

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
        { title: 'Overview',     to: '/admin/overview',     icon: 'fa-solid fa-gauge-high' },
        { title: 'Users',        to: '/admin/users',        icon: 'fa-solid fa-users' },
        { title: 'Courses',      to: '/admin/courses',      icon: 'fa-solid fa-book-open' },
        { title: 'Classes',      to: '/admin/classes',      icon: 'fa-solid fa-chalkboard-user' },
        { title: 'Enrollments',  to: '/admin/enrollments',  icon: 'fa-solid fa-user-check' },
        { title: 'Attendance',   to: '/admin/attendance',   icon: 'fa-solid fa-clipboard-check' },
        { title: 'Recruitment',  to: '/admin/recruitment',  icon: 'fa-solid fa-user-tie' },
        { title: 'Activity log', to: '/admin/activity-log', icon: 'fa-solid fa-clock-rotate-left' },
        { title: 'Services',     to: '/admin/services',     icon: 'fa-solid fa-server' },
        { title: 'AI Assistant', to: '/admin/ai-assistant', icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // HR: recruitment board, people (view only), activity log
    [ROLES.HR]: [
        { title: 'Overview',     to: '/hr/overview',     icon: 'fa-solid fa-gauge-high' },
        { title: 'Recruitment',  to: '/hr/recruitment',  icon: 'fa-solid fa-user-tie' },
        { title: 'People',       to: '/hr/people',       icon: 'fa-solid fa-address-book' },
        { title: 'Activity log', to: '/hr/activity-log', icon: 'fa-solid fa-clock-rotate-left' },
        { title: 'AI Assistant', to: '/hr/ai-assistant', icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // Instructor: only their own classes and students
    [ROLES.INSTRUCTOR]: [
        { title: 'Overview',     to: '/instructor/overview',     icon: 'fa-solid fa-gauge-high' },
        { title: 'My classes',   to: '/instructor/classes',      icon: 'fa-solid fa-chalkboard-user' },
        { title: 'My students',  to: '/instructor/students',     icon: 'fa-solid fa-graduation-cap' },
        { title: 'Attendance',   to: '/instructor/attendance',   icon: 'fa-solid fa-clipboard-check' },
        { title: 'Profile',      to: '/instructor/profile',      icon: 'fa-solid fa-user' },
        { title: 'AI Assistant', to: '/instructor/ai-assistant', icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // Student
    [ROLES.STUDENT]: [
        { title: 'Overview',       to: '/student/overview',      icon: 'fa-solid fa-gauge-high' },
        { title: 'Courses',        to: '/student/courses',       icon: 'fa-solid fa-book-open' },
        { title: 'Class timings',  to: '/student/class-timings', icon: 'fa-solid fa-calendar-days' },
        { title: 'My enrollments', to: '/student/enrollments',   icon: 'fa-solid fa-user-check' },
        { title: 'My attendance',  to: '/student/attendance',    icon: 'fa-solid fa-clipboard-check' },
        { title: 'Profile',        to: '/student/profile',       icon: 'fa-solid fa-user' },
        { title: 'AI Assistant',   to: '/student/ai-assistant',  icon: 'fa-solid fa-robot' },
        LOGOUT,
    ],

    // Customer (public sign up): services and courses
    [ROLES.CUSTOMER]: [
        { title: 'Overview',     to: '/customer/overview',     icon: 'fa-solid fa-gauge-high' },
        { title: 'Services',     to: '/customer/services',     icon: 'fa-solid fa-server' },
        { title: 'Courses',      to: '/customer/courses',      icon: 'fa-solid fa-book-open' },
        { title: 'AI Assistant', to: '/customer/ai-assistant', icon: 'fa-solid fa-robot' },
        { title: 'Profile',      to: '/customer/profile',      icon: 'fa-solid fa-user' },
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
        { title: 'Settings', to: '/admin/settings', icon: 'fa-solid fa-gear' },
    ],
};

/** Every routed page of a role: sidebar items + header links. */
export const rolePages = (role) => [...(ROLE_MENUS[role] || []), ...(ROLE_HEADER_LINKS[role] || [])].filter((item) => item.to);

/** Where each role lands after login. */
export const roleHomePath = (role) => `/${role}/overview`;
