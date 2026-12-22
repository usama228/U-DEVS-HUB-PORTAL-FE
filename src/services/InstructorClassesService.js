
/**
 * InstructorClassesService
 *
 * Handles all API calls related to Instructor My Classes.
 *
 * Pattern:
 * - Pages never call APIs directly.
 * - All data comes through service functions.
 * - USE_MOCK = true until backend API is ready.
 * - Returns plain data instead of Axios response.
 */

const USE_MOCK = true;

const MOCK_CLASSES = [
    {
        time: '10:00 to 12:00',
        classes: {
            Mon: { name: 'GD-01', color: 'primary' },
            Wed: { name: 'GD-01', color: 'primary' },
            Fri: { name: 'GD-01', color: 'primary' },
        },
    },
    {
        time: '2:00 to 4:00',
        classes: {
            Mon: { name: 'EC-01', color: 'info' },
            Tue: { name: 'AI-01', color: 'dark' },
            Wed: { name: 'EC-01', color: 'info' },
            Thu: { name: 'AI-01', color: 'dark' },
        },
    },
    {
        time: '5:00 to 7:00',
        classes: {
            Mon: { name: 'FS-01', color: 'success' },
            Wed: { name: 'FS-01', color: 'success' },
            Fri: { name: 'FS-01', color: 'success' },
            Sat: { name: 'FS-02', color: 'success' },
        },
    },
];

const mockDelay = (data) =>
    new Promise((resolve) => {
        setTimeout(() => resolve(data), 500);
    });

/**
 * Get instructor weekly class schedule.
 *
 * @returns {Promise<Array>}
 */
export const getInstructorClasses = async () => {
    if (USE_MOCK) {
        return mockDelay(MOCK_CLASSES);
    }

    // TODO: Replace with actual instructor classes API.
    // const response = await api.get('/instructor/classes');
    // return response.data;

    throw new Error('Instructor classes API is not configured.');
};
