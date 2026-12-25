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