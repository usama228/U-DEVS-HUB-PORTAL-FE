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
let mockUsers = [
    { id: 1, name: 'Ayesha Khan', email: 'ayesha@udevs.company', role: 'student', course: 'Full Stack Web Development', status: 'approved' },
    { id: 2, name: 'Ali Raza', email: 'ali@udevs.company', role: 'student', course: 'Graphics Designer', status: 'pending' },
    { id: 3, name: 'Hira Noor', email: 'hira@udevs.company', role: 'instructor', course: 'Full Stack Web Development', status: 'approved' },
    { id: 4, name: 'Zain Ahmed', email: 'zain@udevs.company', role: 'student', course: 'Digital Marketing', status: 'pending' },
    { id: 5, name: 'Sara Malik', email: 'sara@udevs.company', role: 'hr', course: '—', status: 'approved' },
    { id: 6, name: 'Usman Tariq', email: 'usman@mail.com', role: 'customer', course: '—', status: 'interview' },
    { id: 7, name: 'Fatima Iqbal', email: 'fatima@udevs.company', role: 'student', course: 'Graphics Designer', status: 'rejected' },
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

/** POST a new user. `user` = { name, email, role, course } */
export async function createUser(user) {
    if (USE_MOCK) {
        await delay();
        const created = { ...user, id: Date.now(), status: 'pending' };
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
