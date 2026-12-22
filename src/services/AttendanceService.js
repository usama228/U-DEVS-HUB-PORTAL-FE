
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

// ---------------------------------------------------------------------
// Weekly / monthly report
// One call for a date range; the page adds up the totals.
// Real API: GET /attendance/report?classCode=FS-01&from=2026-12-14&to=2026-12-20
// returns { days: ['2026-12-14', ...], students: [{ id, name, records: { '2026-12-14': 'present', ... } }] }
// A day with no record (Sunday, future, not marked) is simply missing from records.
// ---------------------------------------------------------------------

const toIso = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
};

const fromIso = (value) => {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
};

const listDays = (from, to) => {
    const days = [];
    for (let day = fromIso(from); day <= fromIso(to); day.setDate(day.getDate() + 1)) {
        days.push(toIso(day));
    }
    return days;
};

// Same student + same day always gives the same mock mark (mostly present)
const mockMark = (studentId, isoDate) => {
    const seed = (studentId * 37 + Number(isoDate.replaceAll('-', ''))) % 10;
    if (seed < 7) return 'present';
    if (seed < 9) return 'late';
    return 'absent';
};

export async function getAttendanceReport(classCode, from, to) {
    if (USE_MOCK) {
        await delay();

        const days = listDays(from, to);
        const today = toIso(new Date());
        const roster = classCode === 'FS-01' ? INITIAL_STUDENTS : [];

        const students = roster.map((student) => {
            const records = {};
            days.forEach((day) => {
                const isSunday = fromIso(day).getDay() === 0;
                if (isSunday || day > today) return;

                const saved = mockAttendance[getKey(classCode, day)];
                const savedMark = saved?.find((row) => row.id === student.id)?.status;
                records[day] = savedMark || (day === today ? student.status : mockMark(student.id, day));
            });
            return { id: student.id, name: student.name, records };
        });

        return { days, students };
    }

    const { data } = await axiosInstance.get('/attendance/report', {
        params: { classCode, from, to },
    });

    return data;
}
