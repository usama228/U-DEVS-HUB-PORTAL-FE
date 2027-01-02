/**
 * ProfileService: the logged-in user's own profile and password.
 * Same pattern as UserService: USE_MOCK = true until the backend endpoints exist.
 */
import axiosInstance from './AxiosInstance';
import { getUsers } from './UserService';

const USE_MOCK = true;

// ---------- Mock data (remove when the backend is connected) ----------
let mockProfile = {
    name: 'Usama',
    email: 'usama@udevs.company',
    phone: '+92 324 9351851',
    role: 'admin',
    joinedOn: '2024-01-15',
    passwordChangedOn: '2025-11-02',
};
const MOCK_DEMO_USER_ID = { student: 1, instructor: 9 }; // Ayesha Khan, Affaq (see UserService)
const MOCK_PASSWORD = 'Admin@123'; // mock only: lets you test the "wrong current password" error
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));
// ----------------------------------------------------------------------

/** GET the logged-in user's profile */
export async function getMyProfile() {
    if (USE_MOCK) {
        await delay();
        return { ...mockProfile };
    }
    const { data } = await axiosInstance.get('/me');
    return data;
}

/**
 * GET the logged-in student's or instructor's profile, with cnic, linkedin and status
 * (and guardian for students). `email` and `role` are only used by the mock; the backend knows the user from the token.
 */
export async function getMyRoleProfile(email, role) {
    if (USE_MOCK) {
        const users = (await getUsers()).filter((u) => u.role === role);
        // The demo login has no user record, so it shows the sample user of that role
        return users.find((u) => u.email === email) || users.find((u) => u.id === MOCK_DEMO_USER_ID[role]) || null;
    }
    const { data } = await axiosInstance.get('/me');
    return data;
}

/** PATCH name / email / phone. `changes` = { name, email, phone } */
export async function updateMyProfile(changes) {
    if (USE_MOCK) {
        await delay();
        mockProfile = { ...mockProfile, ...changes };
        return { ...mockProfile };
    }
    const { data } = await axiosInstance.patch('/me', changes);
    return data;
}

/** POST a password change. Rejects with an Error if the current password is wrong. */
export async function changeMyPassword({ currentPassword, newPassword }) {
    if (USE_MOCK) {
        await delay();
        if (currentPassword !== MOCK_PASSWORD) throw new Error('Current password is incorrect');
        mockProfile = { ...mockProfile, passwordChangedOn: new Date().toISOString().slice(0, 10) };
        return { ...mockProfile };
    }
    const { data } = await axiosInstance.post('/me/password', { currentPassword, newPassword });
    return data;
}
