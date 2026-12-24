import axiosInstance from './AxiosInstance';

// TODO: copy the USE_MOCK flag exactly the way UserService.js does it
const USE_MOCK = true;

const MOCK_OVERVIEW = {
    nextClass: {
        when: 'today 5:00 PM',
        course: 'Full Stack Web Development',
        batch: 'FS-01',
        mode: 'Physical + Online',
    },
    course: { name: 'Full Stack Web Development', status: 'approved', days: 'Mon Wed Fri' },
    attendance: { present: 31, late: 2, absent: 3 },
    records: [
        { id: 1, date: '28 Oct', class: 'FS-01', status: 'present' },
        { id: 2, date: '26 Oct', class: 'FS-01', status: 'late' },
        { id: 3, date: '24 Oct', class: 'FS-01', status: 'absent' },
    ],
};

export async function getStudentOverview() {
    if (USE_MOCK) {
        return MOCK_OVERVIEW;
    }
    // TODO: confirm the real endpoint with Ashas
    const { data } = await axiosInstance.get('/student/overview');
    return data;
}
const MOCK_CLASS_TIMINGS = {
    classes: [
        { id: 1, batch: 'GD-01', days: ['Mon', 'Wed', 'Fri'], time: '10:00 to 12:00', start: 10 },
        { id: 2, batch: 'EC-01', days: ['Mon', 'Wed'], time: '2:00 to 4:00', start: 14 },
        { id: 3, batch: 'AI-01', days: ['Tue', 'Thu'], time: '2:00 to 4:00', start: 14 },
        { id: 4, batch: 'FS-01', days: ['Mon', 'Wed', 'Fri'], time: '5:00 to 7:00', start: 17 },
        { id: 5, batch: 'FS-02', days: ['Sat'], time: '5:00 to 7:00', start: 17 },
    ],
    myClass: {
        batch: 'FS-01',
        instructor: 'Sir Ahmed',
        days: 'Mon Wed Fri',
        time: '5:00 to 7:00 PM',
        starts: 'Starts 3 Nov',
        mode: 'Physical + Online',
    },
};

export async function getClassTimings() {
    if (USE_MOCK) {
        return MOCK_CLASS_TIMINGS;
    }
    // TODO: confirm the real endpoint with Ashas
    const { data } = await axiosInstance.get('/student/class-timings');
    return data;
}