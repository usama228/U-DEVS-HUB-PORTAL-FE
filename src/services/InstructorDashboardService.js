
/**
 * InstructorDashboardService
 *
 * All instructor overview API calls live here.
 * Pages never call APIs directly.
 * USE_MOCK can be changed when backend is ready.
 */

const USE_MOCK = true;

const MOCK_OVERVIEW = {
    stats: {
        myClasses: 3,
        students: 46,
        todayClasses: '1 class',
        avgAttendance: '88%',
    },

    todayClass: {
        className: 'FS-01 Full Stack',
        time: '5:00 to 7:00 PM',
        mode: 'Physical + Online',
        students: 18,
    },

    classes: [
        {
            id: 1,
            classCode: 'FS-01',
            days: ['Mon', 'Wed', 'Fri'],
            time: '5:00 to 7:00 PM',
            students: 18,
        },
        {
            id: 2,
            classCode: 'FS-02',
            days: ['Sat'],
            time: '5:00 to 7:00 PM',
            students: 16,
        },
        {
            id: 3,
            classCode: 'FS-03',
            days: ['Tue', 'Thu'],
            time: '10:00 to 12:00',
            students: 12,
        },
    ],
};

const delay = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

export const getInstructorOverview = async () => {
    if (USE_MOCK) {
        await delay(400);
        return MOCK_OVERVIEW;
    }

    // Replace with the actual backend API when available.
    throw new Error('Instructor overview API is not configured');
};
