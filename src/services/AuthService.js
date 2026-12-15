import axios from 'axios';
import {
    loginConfirmedAction,
    Logout,
} from '../store/actions/AuthActions';

const USE_MOCK = true;
const MOCK_USERS_KEY = 'mockUsers';
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const DEMO_LOGIN = { email: 'demo@example.com', password: '123456' };

function createAuthError(message) {
    return { response: { data: { error: { message } } } };
}

function readMockUsers() {
    const storedUsers = localStorage.getItem(MOCK_USERS_KEY);
    if (!storedUsers) return [];

    const users = JSON.parse(storedUsers);
    if (!Array.isArray(users)) {
        throw new Error('Stored mock user data is invalid.');
    }
    return users;
}

function createAuthResponse(email, name, role) {
    return {
        data: {
            idToken: `mock-token-${role}`,
            email,
            name,
            role,
            expiresIn: '86400',
        },
    };
}

export async function signUp({ name, email, phone, businessName, preference, password }) {
    if (!USE_MOCK) {
        // TODO: backend
        return axios.post(
            `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyD3RPAp3nuETDn9OQimqn_YF6zdzqWITII`,
            { email, password, returnSecureToken: true },
        );
    }

    await delay();
    const normalizedEmail = email.trim().toLowerCase();
    const users = readMockUsers();
    if (
        normalizedEmail === DEMO_LOGIN.email ||
        users.some((user) => user.email.toLowerCase() === normalizedEmail)
    ) {
        throw createAuthError('EMAIL_EXISTS');
    }

    const newUser = {
        name: name.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        businessName: businessName.trim(),
        preference,
        password,
        role: 'customer',
    };
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify([...users, newUser]));
    return createAuthResponse(newUser.email, newUser.name, newUser.role);
}

export async function login(email, password, role) {
    if (!USE_MOCK) {
        // TODO: backend
        return axios.post(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyD3RPAp3nuETDn9OQimqn_YF6zdzqWITII`,
            { email, password, returnSecureToken: true },
        );
    }

    await delay();
    const normalizedEmail = email.trim().toLowerCase();
    if (
        normalizedEmail === DEMO_LOGIN.email &&
        password === DEMO_LOGIN.password
    ) {
        const selectedRole = String(role).toLowerCase();
        const displayRole = selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);
        return createAuthResponse(email, `Demo ${displayRole}`, selectedRole);
    }

    const customer = readMockUsers().find(
        (user) =>
            user.email.toLowerCase() === normalizedEmail &&
            user.password === password,
    );
    if (customer) {
        return createAuthResponse(customer.email, customer.name, 'customer');
    }

    throw createAuthError('INVALID_LOGIN');
}

export function formatError(errorResponse) {
    const errorCode = errorResponse && errorResponse.error
        ? errorResponse.error.message
        : '';

    switch (errorCode) {
        case 'EMAIL_EXISTS':
            return 'Email already exists';
        case 'INVALID_LOGIN':
        case 'INVALID_PASSWORD':
        case 'EMAIL_NOT_FOUND':
            return 'Wrong email or password';
        case 'USER_DISABLED':
            return 'User Disabled';
        default:
            return errorCode || 'Something went wrong. Please try again.';
    }
}

export function saveTokenInLocalStorage(tokenDetails) {
    tokenDetails.expireDate = new Date(
        new Date().getTime() + tokenDetails.expiresIn * 1000,
    );
    localStorage.setItem('userDetails', JSON.stringify(tokenDetails));
}

export function runLogoutTimer(dispatch, timer, navigate) {
    setTimeout(() => {
        dispatch(Logout(navigate));
    }, timer);
}

export function checkAutoLogin(dispatch, navigate) {
    const tokenDetailsString = localStorage.getItem('userDetails');
    let tokenDetails = '';
    // Not logged in: stay on the current public page (landing, services, login, sign up)
    if (!tokenDetailsString) {
        return;
    }

    tokenDetails = JSON.parse(tokenDetailsString);
    let expireDate = new Date(tokenDetails.expireDate);
    let todaysDate = new Date();

    if (todaysDate > expireDate) {
        dispatch(Logout(navigate));
        return;
    }

    dispatch(loginConfirmedAction(tokenDetails));

    const timer = expireDate.getTime() - todaysDate.getTime();
    runLogoutTimer(dispatch, timer, navigate);
}

export function isLogin() {
    const tokenDetailsString = localStorage.getItem('userDetails');

    if (tokenDetailsString) {
        return true;
    } else {
        return false;
    }
}
