/**
 * AdminServicesService: API calls for Admin → Services (service list and customer requests).
 * Pages never call axios directly; USE_MOCK returns design data with a short delay.
 */

import axiosInstance from './AxiosInstance';
import { logMockActivity } from './ActivityLogService';

const USE_MOCK = true;

// Matches the design slide: Admin → Services ("Services and orders")
export const ADMIN_SERVICE_STATS = [
    { value: 24, label: 'Web hosting' },
    { value: 8, label: 'Servers' },
    { value: 9, label: 'Cloud servers' },
    { value: 14, label: 'VPS' },
    { value: 61, label: 'Domains' },
    { value: 5, label: 'Pending requests' },
];

let mockRequests = [
    { id: 1, customer: 'Ayesha Khan', service: 'Web Hosting', name: 'portfolio-site', status: 'pending', requested: '10 Dec' },
    { id: 2, customer: 'Bilal Traders', service: 'VPS', name: 'bilal-erp', status: 'pending', requested: '09 Dec' },
    { id: 3, customer: 'Sana Rehman', service: 'Domain', name: 'sanastudio.com', status: 'pending', requested: '09 Dec' },
    { id: 4, customer: 'Hamza Ali', service: 'Cloud Server', name: 'hamza-cloud', status: 'active', requested: '02 Dec' },
    { id: 5, customer: 'Ayesha Khan', service: 'Domain', name: 'ayeshastore.com', status: 'active', requested: '12 Aug' },
];

const delay = (ms = 400) =>
    new Promise((resolve) => setTimeout(resolve, ms));

export async function getAdminServices() {
    if (USE_MOCK) {
        await delay();
        return [...mockRequests];
    }

    const { data } = await axiosInstance.get('/admin/services');
    return data;
}

export async function approveAdminService(id) {
    if (USE_MOCK) {
        await delay();
        mockRequests = mockRequests.map((request) =>
            request.id === id ? { ...request, status: 'active' } : request
        );
        const approved = mockRequests.find((request) => request.id === id);
        if (approved) {
            logMockActivity('Usama', `Approved ${approved.service} request for ${approved.customer}`);
        }
        return approved;
    }

    const { data } = await axiosInstance.post(`/admin/services/${id}/approve`);
    return data;
}

export async function createAdminService(payload) {
    if (USE_MOCK) {
        await delay();
        const created = {
            id: Date.now(),
            ...payload,
            status: 'active',
            requested: 'Today',
        };
        mockRequests = [created, ...mockRequests];
        logMockActivity('Usama', `Added ${created.service} for ${created.customer}`);
        return created;
    }

    const { data } = await axiosInstance.post('/admin/services', payload);
    return data;
}
