/**
 * EnrollmentService: every API call for "enrollments" lives here.
 *
 * TEMPORARY MOCK: added so the app runs while the real file is missing
 * from PR #23. Replace it with the owner's version when it is pushed.
 *
 * Same pattern as UserService: USE_MOCK = true returns fake data with a short
 * delay. When the backend endpoint exists, set USE_MOCK = false.
 */
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

// ---------- Mock data (remove when the backend is connected) ----------
let mockEnrollments = [
    { id: 1, student: 'Hamza Sheikh', phone: '0312 4567890', course: 'Full Stack', classCode: 'FS-01', status: 'pending' },
    { id: 2, student: 'Fatima Malik', phone: '0321 7654321', course: 'Graphics Designer', classCode: 'GD-02', status: 'pending' },
    { id: 3, student: 'Bilal Butt', phone: '0333 1122334', course: 'Ecommerce', classCode: 'EC-01', status: 'approved' },
    { id: 4, student: 'Noor Chaudhry', phone: '0345 9988776', course: 'AI Content', classCode: 'AI-01', status: 'approved' },
    { id: 5, student: 'Saad Qureshi', phone: '0300 5566778', course: 'Full Stack', classCode: 'FS-01', status: 'rejected' },
    { id: 6, student: 'Maryam Mirza', phone: '0311 2233445', course: 'Graphics Designer', classCode: 'GD-02', status: 'pending' },
];

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const countByStatus = (list) => ({
    all: list.length,
    pending: list.filter((e) => e.status === 'pending').length,
    approved: list.filter((e) => e.status === 'approved').length,
    rejected: list.filter((e) => e.status === 'rejected').length,
});

// ---------- Service functions ----------

/** Returns { enrollments, counts }. */
export const getEnrollmentData = async () => {
    if (USE_MOCK) {
        await delay();
        return { enrollments: [...mockEnrollments], counts: countByStatus(mockEnrollments) };
    }
    const { data } = await axiosInstance.get('/enrollments');
    return data;
};

/** Creates a pending enrollment and returns it. */
export const createEnrollment = async (values) => {
    if (USE_MOCK) {
        await delay();
        const created = { id: Date.now(), status: 'pending', ...values };
        mockEnrollments = [created, ...mockEnrollments];
        return created;
    }
    const { data } = await axiosInstance.post('/enrollments', values);
    return data;
};

/** Updates fields (status, classCode, ...) and returns the updated enrollment. */
export const updateEnrollment = async (id, changes) => {
    if (USE_MOCK) {
        await delay();
        const current = mockEnrollments.find((e) => e.id === id);
        if (!current) throw new Error('Enrollment not found');
        const updated = { ...current, ...changes };
        mockEnrollments = mockEnrollments.map((e) => (e.id === id ? updated : e));
        return updated;
    }
    const { data } = await axiosInstance.patch(`/enrollments/${id}`, changes);
    return data;
};
