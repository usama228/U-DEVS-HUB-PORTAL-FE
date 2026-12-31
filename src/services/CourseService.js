/**
 * CourseService: the ONE place course data comes from.
 * Admin Courses edits it; Landing, Admin Classes, Enrollments and the Users filter read it.
 * Never keep your own course list in a page.
 *
 * WHO CAN CHANGE COURSES: admin only (design pack + workflow 5.3).
 *   - getCourses / getPublicCourses: every role and the public website (read only).
 *   - createCourse / updateCourse / deleteCourse: call them ONLY from admin pages.
 *     The backend must also reject them for any other role (403), not just hide the button.
 *
 * Course shape:
 *   { id, code, name, description, duration, mode, price, status, image }
 *   code:   short prefix used in class codes ('FS' -> FS-01, FS-02)
 *   price:  '' means "ask on WhatsApp"
 *   status: 'active' (shown on the website) or 'pending'
 *
 * USE_MOCK works like UserService: set it to false when the API is ready.
 */
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

// ---------- Mock data (remove when the backend is connected) ----------
let mockCourses = [
    { id: 1, code: 'FS', name: 'Full Stack Web Development', description: 'HTML5, CSS3, React, Node, MongoDB', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 2, code: 'AI', name: 'AI Content Creation', description: 'AI tools and Facebook monetization', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 3, code: 'EC', name: 'Ecommerce', description: 'Etsy and Shopify store setup', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 4, code: 'GD', name: 'Graphics Designer', description: 'Photoshop and Illustrator', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 5, code: 'UX', name: 'UI/UX Design', description: 'Figma, wireframing, prototyping and user interface design', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 6, code: 'DM', name: 'Digital Marketing', description: 'Social media marketing, paid advertising and brand development', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 7, code: 'VE', name: 'Video Editing', description: 'Adobe Premiere Pro, transitions and visual effects', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
    { id: 8, code: 'PY', name: 'Python Programming', description: 'Python fundamentals, automation and application development', duration: '3 months', mode: 'Physical + Online', price: '', status: 'active', image: '' },
];

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));
// ----------------------------------------------------------------------

/** GET all courses (admin sees every status) */
export async function getCourses() {
    if (USE_MOCK) {
        await delay();
        return mockCourses.map((course) => ({ ...course }));
    }
    const { data } = await axiosInstance.get('/courses');
    return data;
}

/** GET the courses shown on the public website (status 'active') */
export async function getPublicCourses() {
    if (USE_MOCK) {
        await delay();
        return mockCourses.filter((course) => course.status === 'active').map((course) => ({ ...course }));
    }
    const { data } = await axiosInstance.get('/courses', { params: { status: 'active' } });
    return data;
}

/** POST a new course (admin only) */
export async function createCourse(course) {
    if (USE_MOCK) {
        await delay();
        const created = { ...course, id: Date.now() };
        mockCourses = [created, ...mockCourses];
        return { ...created };
    }
    const { data } = await axiosInstance.post('/courses', course);
    return data;
}

/** PUT changes to a course (admin only) */
export async function updateCourse(id, changes) {
    if (USE_MOCK) {
        await delay();
        mockCourses = mockCourses.map((course) => (course.id === id ? { ...course, ...changes } : course));
        return { ...mockCourses.find((course) => course.id === id) };
    }
    const { data } = await axiosInstance.put(`/courses/${id}`, changes);
    return data;
}

/** DELETE a course (admin only) */
export async function deleteCourse(id) {
    if (USE_MOCK) {
        await delay();
        mockCourses = mockCourses.filter((course) => course.id !== id);
        return true;
    }
    await axiosInstance.delete(`/courses/${id}`);
    return true;
}
