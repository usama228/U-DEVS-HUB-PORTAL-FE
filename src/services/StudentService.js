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
