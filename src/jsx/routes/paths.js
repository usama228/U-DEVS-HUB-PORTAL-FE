/**
 * Every route path of UDevs Hub, in one place.
 *
 * Never type a path as text. Import it from here:
 *   import { ROUTES } from '../../routes/paths';
 *   <Link to={ROUTES.ADMIN_USERS}>Users</Link>
 *   navigate(ROUTES.ADMIN_USERS_ADD);
 *
 * Adding or renaming a path is done by the leads (Ayesha / Muneeb).
 */
export const ROUTES = {
    // Public (no login)
    HOME: '/',
    SERVICES: '/services',
    LOGIN: '/login',
    SIGNUP: '/signup',

    // After login: sends each user to their own role's overview
    DASHBOARD: '/dashboard',

    // Admin
    ADMIN_OVERVIEW: '/admin/overview',
    ADMIN_USERS: '/admin/users',
    ADMIN_USERS_ADD: '/admin/users/add',
    ADMIN_USERS_EDIT: '/admin/users/:id/edit', // link with editUserPath(id)
    ADMIN_COURSES: '/admin/courses',
    ADMIN_CLASSES: '/admin/classes',
    ADMIN_ENROLLMENTS: '/admin/enrollments',
    ADMIN_ATTENDANCE: '/admin/attendance',
    ADMIN_RECRUITMENT: '/admin/recruitment',
    ADMIN_RECRUITMENT_ADD: '/admin/recruitment/add',
    ADMIN_ACTIVITY_LOG: '/admin/activity-log',
    ADMIN_SERVICES: '/admin/services',
    ADMIN_AI_ASSISTANT: '/admin/ai-assistant',
    ADMIN_SETTINGS: '/admin/settings',

    // HR
    HR_OVERVIEW: '/hr/overview',
    HR_RECRUITMENT: '/hr/recruitment',
    HR_RECRUITMENT_ADD: '/hr/recruitment/add',
    HR_PEOPLE: '/hr/people',
    HR_ACTIVITY_LOG: '/hr/activity-log',
    HR_AI_ASSISTANT: '/hr/ai-assistant',

    // Instructor
    INSTRUCTOR_OVERVIEW: '/instructor/overview',
    INSTRUCTOR_CLASSES: '/instructor/classes',
    INSTRUCTOR_STUDENTS: '/instructor/students',
    INSTRUCTOR_ATTENDANCE: '/instructor/attendance',
    INSTRUCTOR_PROFILE: '/instructor/profile',
    INSTRUCTOR_AI_ASSISTANT: '/instructor/ai-assistant',

    // Student
    STUDENT_OVERVIEW: '/student/overview',
    STUDENT_COURSES: '/student/courses',
    STUDENT_CLASS_TIMINGS: '/student/class-timings',
    STUDENT_ENROLLMENTS: '/student/enrollments',
    STUDENT_ATTENDANCE: '/student/attendance',
    STUDENT_PROFILE: '/student/profile',
    STUDENT_AI_ASSISTANT: '/student/ai-assistant',

    // Customer
    CUSTOMER_OVERVIEW: '/customer/overview',
    CUSTOMER_SERVICES: '/customer/services',
    CUSTOMER_COURSES: '/customer/courses',
    CUSTOMER_AI_ASSISTANT: '/customer/ai-assistant',
    CUSTOMER_PROFILE: '/customer/profile',

    // Error pages
    ERROR_403: '/page-error-403',
    ERROR_404: '/page-error-404',
    ERROR_500: '/page-error-500',
};

/** Edit user link: editUserPath(5) -> '/admin/users/5/edit' */
export const editUserPath = (id) => ROUTES.ADMIN_USERS_EDIT.replace(':id', id);
