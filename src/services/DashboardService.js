/**
 * DashboardService: data for overview pages (stats, charts, activity).
 * Same pattern as UserService: mock data until the backend endpoint exists.
 */
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

/** Admin overview: counts, enrollments per month, recent activity, admin accounts */
export async function getAdminOverview() {
    if (USE_MOCK) {
        await delay();
        return {
            stats: { students: 128, instructors: 9, courses: 4, classes: 12, candidates: 23, pending: 14 },
            enrollmentsPerMonth: [
                { label: 'Jun', value: 9 },
                { label: 'Jul', value: 13 },
                { label: 'Aug', value: 11 },
                { label: 'Sep', value: 17 },
                { label: 'Oct', value: 15 },
                { label: 'Nov', value: 21 },
                { label: 'Dec', value: 24 },
            ],
            recentActivity: [
                { id: 1, text: 'HR added candidate Sana R.', time: '10m' },
                { id: 2, text: 'Hamza moved to Interview', time: '1h' },
                { id: 3, text: 'Class FS-01 created', time: '3h' },
                { id: 4, text: 'Ayesha enrolled in Full Stack', time: '1d' },
            ],
            admins: [
                { id: 1, name: 'Usama', email: 'usama@udevs.company' },
                { id: 2, name: 'UDevs HR', email: 'hr@udevs.company' },
                { id: 3, name: 'UDevs Admin', email: 'admin@udevs.company' },
            ],
            todayClass: { code: 'FS-01', course: 'Full Stack Web Development', time: '5:00 PM to 7:00 PM', mode: 'Physical + Online', students: 18 },
            attendance: { percent: 86, present: 31, absent: 3 },
        };
    }
    const { data } = await axiosInstance.get('/dashboard/admin');
    return data;
}
