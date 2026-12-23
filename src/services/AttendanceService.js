
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

const delay = (ms = 500) =>
    new Promise((resolve) => setTimeout(resolve, ms));

const INITIAL_STUDENTS = [
    { id: 1, name: 'Ayesha Khan', status: 'present' },
    { id: 2, name: 'Ali Raza', status: 'late' },
    { id: 3, name: 'Hira Noor', status: 'absent' },
    { id: 4, name: 'Zain Ahmed', status: 'present' },
    { id: 5, name: 'Maha Tariq', status: 'present' },
];

// Store mock attendance separately for each class and date.
const mockAttendance = {};

const getKey = (classCode, date) =>
    `${classCode}_${date}`;

export async function getAttendance(classCode, date) {
    if (USE_MOCK) {
        await delay();

        const key = getKey(classCode, date);

        const students = mockAttendance[key] ??
            (classCode === 'FS-01' ? INITIAL_STUDENTS : []);

        return students.map((student) => ({ ...student }));
    }

    const { data } = await axiosInstance.get('/attendance', {
        params: { classCode, date },
    });

    return data.students || [];
}

export async function saveAttendance(classCode, date, students) {
    if (USE_MOCK) {
        await delay();

        const key = getKey(classCode, date);

        mockAttendance[key] = students.map(
            (student) => ({ ...student })
        );

        return {
            success: true,
            message: 'Attendance saved successfully.',
        };
    }

    const { data } = await axiosInstance.post('/attendance', {
        classCode,
        date,
        students,
    });

    return data;
}
