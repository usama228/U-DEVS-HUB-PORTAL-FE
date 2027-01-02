/**
 * RecruitmentService: every API call for recruitment lives here.
 *
 * PATTERN FOR THE TEAM
 * - Pages never call axios directly.
 * - Each function returns plain data.
 * - USE_MOCK = true returns mock data with a short delay.
 * - When backend is ready, set USE_MOCK = false.
 *
 * Candidate: { id, name, position, status (a RECRUITMENT_STAGES key), email, phone, notes,
 *             documentName (the uploaded CV), appliedOn 'YYYY-MM-DD', hiredOn 'YYYY-MM-DD' (only when status is 'hired') }
 *
 * Admin and HR both use these (same recruitment page). Every change is written to the
 * activity log: by the backend for real, by logMockActivity while USE_MOCK is on.
 */

import { RECRUITMENT_STAGES } from '../constants/recruitment';
import { logMockActivity } from './ActivityLogService';
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

// ---------- Mock data ----------
let mockCandidates = [
    {
        id: 1,
        name: 'Sana Rehman',
        position: 'Instructor, Web',
        status: 'applied',
        appliedOn: '2026-12-18',
    },
    {
        id: 2,
        name: 'Bilal Shah',
        position: 'Graphic Designer',
        status: 'applied',
        appliedOn: '2026-12-17',
    },
    {
        id: 3,
        name: 'Noor Fatima',
        position: 'Content Creator',
        status: 'applied',
        appliedOn: '2026-12-12',
    },
    {
        id: 4,
        name: 'Hamza Ali',
        position: 'Content Creator',
        status: 'screening',
        appliedOn: '2026-12-10',
    },
    {
        id: 5,
        name: 'Maryam Iqbal',
        position: 'Instructor, React',
        status: 'interview',
        appliedOn: '2026-12-05',
    },
    {
        id: 6,
        name: 'Usman Tariq',
        position: 'Ecommerce Trainer',
        status: 'interview',
        appliedOn: '2026-12-03',
    },
    {
        id: 7,
        name: 'Daniyal Khan',
        position: 'Instructor, Node',
        status: 'offered',
        appliedOn: '2026-11-26',
    },
    {
        id: 8,
        name: 'Areeba Khan',
        position: 'Instructor, Design',
        status: 'hired',
        appliedOn: '2026-11-15',
        hiredOn: '2026-12-08',
    },
];

const delay = (ms = 500) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// 'YYYY-MM-DD' of today
const today = () => new Date().toISOString().slice(0, 10);

const stageLabel = (key) => RECRUITMENT_STAGES.find((stage) => stage.key === key)?.label || key;

// ---------- API functions ----------

/** GET all recruitment candidates */
export async function getRecruitmentCandidates() {
    if (USE_MOCK) {
        await delay();
        return [...mockCandidates];
    }

    const { data } = await axiosInstance.get('/recruitment/candidates');
    return data;
}

/**
 * POST a new candidate. `candidate` = { name, position, status, email, phone, notes }.
 * `by` is the logged-in user's name, used only by the mock log (the backend reads it from the token).
 */
export async function createCandidate(candidate, by) {
    if (USE_MOCK) {
        await delay();
        const created = {
            ...candidate,
            id: Date.now(),
            appliedOn: today(),
            ...(candidate.status === 'hired' ? { hiredOn: today() } : {}),
        };
        mockCandidates = [created, ...mockCandidates];
        logMockActivity(by, `Added candidate ${created.name}`);
        return created;
    }

    const { data } = await axiosInstance.post('/recruitment/candidates', candidate);
    return data;
}

/** PATCH a candidate's stage (the board's "move stage"). Returns the updated candidate. */
export async function updateCandidateStage(id, status, by) {
    if (USE_MOCK) {
        await delay(300);
        const current = mockCandidates.find((c) => c.id === id);
        if (!current) throw new Error('Candidate not found');
        const updated = { ...current, status, hiredOn: status === 'hired' ? today() : undefined };
        mockCandidates = mockCandidates.map((c) => (c.id === id ? updated : c));
        logMockActivity(by, `Moved ${updated.name} to ${stageLabel(status)}`);
        return updated;
    }

    const { data } = await axiosInstance.patch(`/recruitment/candidates/${id}`, { status });
    return data;
}
