/**
 * UserService: every API call for "users" lives here.
 *
 * PATTERN FOR THE TEAM
 *  - Pages never call axios directly. They call a service function.
 *  - Each function returns a Promise with plain data (not the axios response).
 *  - While the backend is not ready, USE_MOCK = true returns fake data with a
 *    short delay, so loading states can be built and tested.
 *  - When the backend endpoint exists: set USE_MOCK = false. Pages don't change.
 */
import axiosInstance from './AxiosInstance';

const USE_MOCK = true;

// ---------- Mock data (remove when the backend is connected) ----------
// Totals match the design: All 142 = Admins 3 + Instructors 9 + Students 129 + HR 1
const FIRST = ['Hamza', 'Fatima', 'Bilal', 'Noor', 'Saad', 'Maryam', 'Usman', 'Iqra', 'Talha', 'Areeba', 'Daniyal', 'Laiba', 'Faizan', 'Mahnoor', 'Rehan', 'Sana', 'Waqas', 'Zoya', 'Hassan', 'Kinza'];
const LAST = ['Sheikh', 'Malik', 'Butt', 'Chaudhry', 'Qureshi', 'Mirza', 'Siddiqui', 'Javed', 'Raza', 'Hussain'];
const COURSES = ['Full Stack Web Development', 'Graphics Designer', 'Digital Marketing'];
const pad = (n, w) => String(n).padStart(w, '0');

const makeUser = (id, role) => {
    const first = FIRST[id % FIRST.length];
    const last = LAST[Math.floor(id / FIRST.length) % LAST.length];
    return {
        id,
        name: `${first} ${last}`,
        email: `${first.toLowerCase()}${id}@mail.com`,
        role,
        course: COURSES[id % COURSES.length],
        status: 'approved',
        phone: `03${10 + (id % 40)} ${pad((id * 7919) % 10000000, 7)}`,
        guardian: role === 'student' ? `03${10 + ((id + 7) % 40)} ${pad((id * 104729) % 10000000, 7)}` : '',
        cnic: `35202-xxxxx-${id % 10}`,
        linkedin: `https://linkedin.com/in/${first.toLowerCase()}${id}`,
        createdAt: `2026-10-${pad(1 + (id % 28), 2)}`,
    };
};
const makeMany = (start, count, role) => Array.from({ length: count }, (_, i) => makeUser(start + i, role));

let mockUsers = [
    // Named users, same as the design
    { id: 1, name: 'Ayesha Khan', email: 'ayesha@mail.com', role: 'student', course: 'Full Stack Web Development', status: 'approved', phone: '0324 9351851', guardian: '0300 0000000', cnic: '35202-xxxxx-0', linkedin: 'https://linkedin.com/in/ayesha', createdAt: '2026-10-20' },
    { id: 2, name: 'Sir Ahmed', email: 'ahmed@mail.com', role: 'instructor', course: 'Full Stack Web Development', status: 'approved', phone: '0301 1234567', guardian: '', cnic: '35201-xxxxx-1', linkedin: 'https://linkedin.com/in/ahmed', createdAt: '2026-10-12' },
    { id: 3, name: 'Ali Raza', email: 'ali@mail.com', role: 'student', course: 'Graphics Designer', status: 'approved', phone: '0333 7654321', guardian: '0321 5550000', cnic: '35202-xxxxx-4', linkedin: 'https://linkedin.com/in/ali', createdAt: '2026-10-18' },
    { id: 4, name: 'Hira Noor', email: 'hira@mail.com', role: 'student', course: 'Digital Marketing', status: 'approved', phone: '0345 1112223', guardian: '0300 4445556', cnic: '35202-xxxxx-7', linkedin: 'https://linkedin.com/in/hira', createdAt: '2026-10-15' },

    // Generated users to reach the totals above
    ...makeMany(100, 8, 'instructor'), // 1 + 8 = 9 instructors
    ...makeMany(200, 126, 'student'), // 3 + 126 = 129 students
    { id: 5, name: 'Sara Malik', email: 'sara@mail.com', role: 'hr', course: '—', status: 'approved', phone: '0312 5558899', guardian: '', cnic: '35202-xxxxx-2', linkedin: 'https://linkedin.com/in/sara', createdAt: '2026-10-02' },

    // Admins (the 3 cards at the top)
    { id: 6, name: 'Usama', email: 'usama@udevs.company', role: 'admin', course: '—', status: 'approved', phone: '0300 1112233', guardian: '', cnic: '35202-xxxxx-9', linkedin: '', createdAt: '2026-09-01' },
    { id: 7, name: 'UDevs HR', email: 'hr@udevs.company', role: 'admin', course: '—', status: 'approved', phone: '0300 2223344', guardian: '', cnic: '35202-xxxxx-8', linkedin: '', createdAt: '2026-09-01' },
    { id: 8, name: 'UDevs Admin', email: 'admin@udevs.company', role: 'admin', course: '—', status: 'approved', phone: '0300 3334455', guardian: '', cnic: '35202-xxxxx-6', linkedin: '', createdAt: '2026-09-01' },
];
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));
// ----------------------------------------------------------------------

/** GET all users */
export async function getUsers() {
    if (USE_MOCK) {
        await delay();
        return [...mockUsers];
    }
    const { data } = await axiosInstance.get('/users');
    return data;
}

/** POST a new user. `user` = { name, email, role, phone, guardian, cnic, linkedin, course } */
export async function createUser(user) {
    if (USE_MOCK) {
        await delay();
        const created = { ...user, id: Date.now(), status: 'pending', createdAt: new Date().toISOString() };
        mockUsers = [created, ...mockUsers];
        return created;
    }
    const { data } = await axiosInstance.post('/users', user);
    return data;
}

/** PATCH a user's status (approve / reject) */
export async function updateUserStatus(id, status) {
    if (USE_MOCK) {
        await delay(300);
        mockUsers = mockUsers.map((u) => (u.id === id ? { ...u, status } : u));
        return mockUsers.find((u) => u.id === id);
    }
    const { data } = await axiosInstance.patch(`/users/${id}`, { status });
    return data;
}

/** DELETE a user */
export async function deleteUser(id) {
    if (USE_MOCK) {
        await delay(300);
        mockUsers = mockUsers.filter((u) => u.id !== id);
        return true;
    }
    await axiosInstance.delete(`/users/${id}`);
    return true;
}