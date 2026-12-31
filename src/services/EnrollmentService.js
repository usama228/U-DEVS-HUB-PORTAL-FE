/**
 * EnrollmentService: enrollment data and mutations for the admin workflow.
 * The mock rows are representative examples; counts mirror the design totals.
 */
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

let mockEnrollments = [
    { id: 101, student: 'Demo Student', phone: '', course: 'Full Stack Web Development', classCode: 'FS-01', status: 'approved' },
    { id: 102, student: 'Demo Student', phone: '', course: 'Graphics Designer', classCode: '', status: 'pending' },
    { id: 1, student: 'Ayesha Khan', phone: '0324 9351851', course: 'Full Stack Web Development', classCode: 'FS-01', status: 'pending' },
    { id: 2, student: 'Ali Raza', phone: '0333 7654321', course: 'Graphics Designer', classCode: 'GD-01', status: 'pending' },
    { id: 3, student: 'Hira Noor', phone: '0345 1112223', course: 'Ecommerce', classCode: 'EC-01', status: 'pending' },
    { id: 4, student: 'Zain Ahmed', phone: '0300 9998887', course: 'AI Content Creation', classCode: 'AI-01', status: 'pending' },
    { id: 5, student: 'Fatima Iqbal', phone: '0301 5556677', course: 'Graphics Designer', classCode: 'GD-01', status: 'approved' },
    { id: 6, student: 'Sara Malik', phone: '0302 4445566', course: 'Full Stack Web Development', classCode: 'FS-01', status: 'approved' },
    { id: 7, student: 'Usman Tariq', phone: '0303 7778899', course: 'Ecommerce', classCode: 'EC-01', status: 'rejected' },
];

let mockCounts = { all: 86, pending: 14, approved: 68, rejected: 4 };

export async function getEnrollmentData() {
    if (USE_MOCK) {
        await delay();
        return {
            enrollments: mockEnrollments.map((enrollment) => ({ ...enrollment })),
            counts: { ...mockCounts },
        };
    }

    const { data } = await axiosInstance.get('/enrollments');
    return data;
}

export async function createEnrollment(enrollment) {
    if (USE_MOCK) {
        await delay();
        const created = { ...enrollment, id: Date.now(), status: 'pending' };
        mockEnrollments = [created, ...mockEnrollments];
        mockCounts = { ...mockCounts, all: mockCounts.all + 1, pending: mockCounts.pending + 1 };
        return { ...created };
    }

    const { data } = await axiosInstance.post('/enrollments', enrollment);
    return data;
}

export async function updateEnrollment(id, changes) {
    if (USE_MOCK) {
        await delay();
        const existing = mockEnrollments.find((enrollment) => enrollment.id === id);
        if (!existing) {
            throw new Error(`Enrollment ${id} was not found.`);
        }

        const updated = { ...existing, ...changes };
        mockEnrollments = mockEnrollments.map((enrollment) => enrollment.id === id ? updated : enrollment);
        if (changes.status && changes.status !== existing.status) {
            mockCounts = {
                ...mockCounts,
                [existing.status]: mockCounts[existing.status] - 1,
                [changes.status]: mockCounts[changes.status] + 1,
            };
        }
        return { ...updated };
    }

    const { data } = await axiosInstance.patch(`/enrollments/${id}`, changes);
    return data;
}
