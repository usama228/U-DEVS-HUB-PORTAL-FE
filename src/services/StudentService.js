/**
 * StudentService: data for the logged-in student's pages.
 * Class details come from ClassService (the one source for classes), so the
 * student timetable always matches what the admin set up in Admin -> Classes.
 *
 * USE_MOCK works like UserService: set it to false when the API is ready.
 */
import axiosInstance from './AxiosInstance';
import { getClasses } from './ClassService';
import { formatTime } from '../constants/schedule';

const USE_MOCK = true;

// ---------- Mock data (remove when the backend is connected) ----------
// The class the demo student is enrolled in
const MOCK_MY_CLASS_CODE = 'FS-01';

// Placeholder link for "Join class" until the real class links exist
const MOCK_JOIN_URL = 'https://meet.google.com';

const MOCK_ATTENDANCE = {
    attendance: { present: 31, late: 2, absent: 3 },
    records: [
        { id: 1, date: '28 Oct', class: MOCK_MY_CLASS_CODE, status: 'present' },
        { id: 2, date: '26 Oct', class: MOCK_MY_CLASS_CODE, status: 'late' },
        { id: 3, date: '24 Oct', class: MOCK_MY_CLASS_CODE, status: 'absent' },
    ],
};

const MOCK_ATTENDANCE_EXCEPTIONS = {
    5: 'late',
    9: 'absent',
    14: 'late',
    19: 'absent',
    26: 'late',
};

// Courses a student can browse and enroll in
const MOCK_COURSES = [
    { id: 1, name: 'Full Stack Web Development', description: 'HTML5, CSS3, React, Node, MongoDB' },
    { id: 2, name: 'AI Content Creation', description: 'AI tools and Facebook monetization' },
    { id: 3, name: 'Ecommerce', description: 'Etsy and Shopify store setup' },
    { id: 4, name: 'Graphics Designer', description: 'Photoshop and Illustrator' },
];
// ----------------------------------------------------------------------

/** Student dashboard: next class, course, attendance summary and recent records */
export async function getStudentOverview() {
    if (USE_MOCK) {
        const classes = await getClasses();
        const myClass = classes.find((item) => item.code === MOCK_MY_CLASS_CODE);
        return {
            nextClass: {
                when: `today ${formatTime(myClass.startTime)}`,
                course: myClass.course,
                batch: myClass.code,
                mode: myClass.mode,
                joinUrl: myClass.joinUrl || MOCK_JOIN_URL,
            },
            course: { name: myClass.course, status: 'approved', days: myClass.days.join(' ') },
            ...MOCK_ATTENDANCE,
        };
    }
    // Real endpoint, used once USE_MOCK is false
    const { data } = await axiosInstance.get('/student/overview');
    return data;
}

/** Monthly calendar, summary counts and recent records for the student's attendance page */
export async function getStudentAttendance() {
    if (USE_MOCK) {
        return {
            ...MOCK_ATTENDANCE,
            calendar: Array.from({ length: 29 }, (_, index) => {
                const day = index + 1;
                return { day, status: MOCK_ATTENDANCE_EXCEPTIONS[day] || 'present' };
            }),
        };
    }

    const { data } = await axiosInstance.get('/student/attendance');
    return data;
}

/** Class timings: every class (for the timetable) and the code of the student's own class */
export async function getClassTimings() {
    if (USE_MOCK) {
        const classes = await getClasses();
        return { classes, myClassCode: MOCK_MY_CLASS_CODE };
    }
    // Real endpoint, used once USE_MOCK is false
    const { data } = await axiosInstance.get('/student/class-timings');
    return data;
}

/** Courses a student can browse and enroll in */
export async function getStudentCourses() {
    if (USE_MOCK) {
        return MOCK_COURSES;
    }
    // Real endpoint, used once USE_MOCK is false
    const { data } = await axiosInstance.get('/student/courses');
    return data;
}

/** Sends an enrollment request for a course */
export async function requestEnrollment(courseId) {
    if (USE_MOCK) {
        return { courseId, status: 'pending' };
    }
    // Real endpoint, used once USE_MOCK is false
    const { data } = await axiosInstance.post('/student/enrollments', { courseId });
    return data;
}