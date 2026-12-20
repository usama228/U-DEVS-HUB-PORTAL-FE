
/**
 * RecruitmentService: every API call for recruitment lives here.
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
const MOCK_CANDIDATES = [
    {
        id: 1,
        name: 'Sana Rehman',
        position: 'Instructor, Web',
        status: 'applied',
    },
    {
        id: 2,
        name: 'Bilal Shah',
        position: 'Graphic Designer',
        status: 'applied',
    },
    {
        id: 3,
        name: 'Noor Fatima',
        position: 'Content Creator',
        status: 'applied',
    },
    {
        id: 4,
        name: 'Hamza Ali',
        position: 'Content Creator',
        status: 'screening',
    },
    {
        id: 5,
        name: 'Maryam Iqbal',
        position: 'Instructor, React',
        status: 'interview',
    },
    {
        id: 6,
        name: 'Usman Tariq',
        position: 'Ecommerce Trainer',
        status: 'interview',
    },
    {
        id: 7,
        name: 'Daniyal Khan',
        position: 'Instructor, Node',
        status: 'offered',
    },
    {
        id: 8,
        name: 'Areeba Khan',
        position: 'Instructor, Design',
        status: 'hired',
    },
];

const delay = (ms = 500) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// ---------- API functions ----------

/** GET all recruitment candidates */
export async function getRecruitmentCandidates() {
    if (USE_MOCK) {
        await delay();
        return [...MOCK_CANDIDATES];
    }

    const { data } = await axiosInstance.get('/recruitment/candidates');
    return data;
}
