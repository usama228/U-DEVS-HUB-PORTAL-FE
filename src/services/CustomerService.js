import axiosInstance from './AxiosInstance';

// TODO: copy the USE_MOCK flag exactly the way UserService.js does it
const USE_MOCK = true;

const MOCK_SERVICES = [
    { id: 1, service: 'VPS', name: 'ayeshastore-vps', status: 'active', renewal: '12 Aug 2027', action: 'Manage' },
    { id: 2, service: 'Domain', name: 'ayeshastore.com', status: 'active', renewal: '12 Aug 2027', action: 'Renew' },
    { id: 3, service: 'Web Hosting', name: 'portfolio-site', status: 'pending', renewal: 'Awaiting admin', action: null },
];

export async function getCustomerServices() {
    if (USE_MOCK) {
        return MOCK_SERVICES;
    }
    // TODO: confirm the real endpoint with Ashas
    const { data } = await axiosInstance.get('/customer/services');
    return data;
}