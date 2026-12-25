/**
 * ActivityLogService: every API call for activity logs lives here.
 *
 * PATTERN FOR THE TEAM
 * - Pages never call axios directly.
 * - Each function returns plain data.
 * - USE_MOCK = true returns mock data with a short delay.
 * - When backend is ready, set USE_MOCK = false.
 */

import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

// ---------- Mock data ----------
let mockActivityLogs = [
    {
        id: 1,
        by: 'UDevs HR',
        action: 'Moved Maryam Iqbal to Interview',
        when: '2 min ago',
    },
    {
        id: 2,
        by: 'UDevs HR',
        action: 'Added candidate Sana Rehman',
        when: '1 hr ago',
    },
    {
        id: 3,
        by: 'Usama',
        action: 'Created class FS-02',
        when: 'Yesterday',
    },
    {
        id: 4,
        by: 'UDevs HR',
        action: 'Updated candidate Hamza Ali',
        when: 'Yesterday',
    },
    {
        id: 5,
        by: 'Usama',
        action: 'Approved 6 enrollments',
        when: '2 days ago',
    },
];

const delay = (ms = 500) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// ---------- API functions ----------

/** GET all activity logs */
export async function getActivityLogs() {
    if (USE_MOCK) {
        await delay();
        return [...mockActivityLogs];
    }

    const { data } = await axiosInstance.get('/activity-log');
    return data;
}

/**
 * MOCK ONLY: add an entry to the mock log, so a saved change shows in Activity log.
 * Other services call this in their USE_MOCK branch. With the real API the backend
 * writes the log itself when a change is saved; pages never call this.
 */
export function logMockActivity(by, action) {
    mockActivityLogs = [{ id: Date.now(), by, action, when: 'Just now' }, ...mockActivityLogs];
}
