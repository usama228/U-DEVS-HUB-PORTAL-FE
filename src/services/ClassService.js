/**
 * ClassService: the ONE place class (batch) data comes from.
 * Admin Classes edits it; Student class timings, Attendance and Enrollments read it.
 * Never keep your own class list in a page.
 *
 * WHO CAN CHANGE CLASSES: admin only (design pack + workflow 5.4).
 *   - getClasses: every role (the backend returns admin: all, instructor: own, student: own).
 *   - createClass / updateClass / deleteClass: call them ONLY from admin pages.
 *     The backend must also reject them for any other role (403), not just hide the button.
 *
 * Class shape:
 *   { id, code, course, instructor, days, startTime, endTime, startDate, mode }
 *   code:      'FS-01' (course code + number)
 *   course:    the course name, exactly as in CourseService
 *   days:      ['Mon', 'Wed', 'Fri']
 *   startTime, endTime: 24-hour 'HH:MM' ('17:00'); show them with formatTimeRange()
 *   startDate: 'YYYY-MM-DD'
 *
 * USE_MOCK works like UserService: set it to false when the API is ready.
 */
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

// ---------- Mock data (remove when the backend is connected) ----------
let mockClasses = [
    { id: 1, code: 'FS-01', course: 'Full Stack Web Development', instructor: 'Sir Ahmed', days: ['Mon', 'Wed', 'Fri'], startTime: '17:00', endTime: '19:00', startDate: '2026-11-03', mode: 'Physical + Online' },
    { id: 2, code: 'FS-02', course: 'Full Stack Web Development', instructor: 'Sir Ahmed', days: ['Sat'], startTime: '17:00', endTime: '19:00', startDate: '2026-11-08', mode: 'Online' },
    { id: 3, code: 'GD-01', course: 'Graphics Designer', instructor: 'Ms Sara', days: ['Mon', 'Wed', 'Fri'], startTime: '10:00', endTime: '12:00', startDate: '2026-11-04', mode: 'Physical' },
    { id: 4, code: 'EC-01', course: 'Ecommerce', instructor: 'Mr Bilal', days: ['Mon', 'Wed'], startTime: '14:00', endTime: '16:00', startDate: '2026-11-05', mode: 'Online' },
    { id: 5, code: 'AI-01', course: 'AI Content Creation', instructor: 'Mr Bilal', days: ['Tue', 'Thu'], startTime: '14:00', endTime: '16:00', startDate: '2026-11-06', mode: 'Physical + Online' },
];
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));
// ----------------------------------------------------------------------

/** GET all classes */
export async function getClasses() {
    if (USE_MOCK) {
        await delay();
        return mockClasses.map((item) => ({ ...item, days: [...item.days] }));
    }
    const { data } = await axiosInstance.get('/classes');
    return data;
}

/** POST a new class (admin only) */
export async function createClass(item) {
    if (USE_MOCK) {
        await delay();
        const created = { ...item, id: Date.now() };
        mockClasses = [...mockClasses, created];
        return { ...created };
    }
    const { data } = await axiosInstance.post('/classes', item);
    return data;
}

/** PUT changes to a class (admin only) */
export async function updateClass(id, changes) {
    if (USE_MOCK) {
        await delay();
        mockClasses = mockClasses.map((item) => (item.id === id ? { ...item, ...changes } : item));
        return { ...mockClasses.find((item) => item.id === id) };
    }
    const { data } = await axiosInstance.put(`/classes/${id}`, changes);
    return data;
}

/** DELETE a class (admin only) */
export async function deleteClass(id) {
    if (USE_MOCK) {
        await delay();
        mockClasses = mockClasses.filter((item) => item.id !== id);
        return true;
    }
    await axiosInstance.delete(`/classes/${id}`);
    return true;
}
