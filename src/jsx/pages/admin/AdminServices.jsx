import { useCallback, useEffect, useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import {
    ADMIN_SERVICE_STATS,
    approveAdminService,
    createAdminService,
    getAdminServices,
} from '../../../services/AdminServicesService';
import { WHATSAPP_DISPLAY, whatsappLink } from '../../../constants/contact';
import { DataTable, FilterTabs, FormField, InfoBand, StatCard, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const SERVICE_OPTIONS = ['Web Hosting', 'Servers', 'Cloud Server', 'VPS', 'Domain'];

const TABS = [
    { value: 'requests', label: 'Requests' },
    { value: 'web', label: 'Web hosting' },
    { value: 'servers', label: 'Servers' },
    { value: 'cloud', label: 'Cloud servers' },
    { value: 'vps', label: 'VPS' },
    { value: 'domains', label: 'Domains' },
];

const emptyService = { customer: '', service: 'Web Hosting', name: '' };

const serviceSchema = Yup.object({
    customer: Yup.string().trim().required('Customer name is required'),
    service: Yup.string().oneOf(SERVICE_OPTIONS).required('Service is required'),
    name: Yup.string().trim().required('Name / domain is required'),
});

const matchesTab = (request, tab) => {
    switch (tab) {
        case 'web': return request.service === 'Web Hosting';
        case 'servers': return request.service === 'Servers';
        case 'cloud': return request.service === 'Cloud Server';
        case 'vps': return request.service === 'VPS';
        case 'domains': return request.service === 'Domain';
        default: return true;
    }
};

const AdminServices = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [tab, setTab] = useState('requests');
    const [showForm, setShowForm] = useState(false);

    const loadRequests = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            setRequests(await getAdminServices());
        } catch {
            setError(true);
            toast.error('Could not load services');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadRequests();
    }, [loadRequests]);

    usePageHeader({
        title: 'Services',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={() => setShowForm(true)}>
                <i className="fa-solid fa-plus me-1" aria-hidden="true" /> Add service
            </button>
        ),
    });

    const tabs = useMemo(
        () => TABS.map((item) =>
            item.value === 'requests' ? { ...item, count: requests.length } : item
        ),
        [requests.length]
    );

    const filteredRequests = useMemo(
        () => requests.filter((request) => matchesTab(request, tab)),
        [requests, tab]
    );

    const handleApprove = async (request) => {
        const result = await Swal.fire({
            icon: 'question',
            title: 'Approve request?',
            text: `${request.service} · ${request.name} for ${request.customer}`,
            showCancelButton: true,
            confirmButtonText: 'Approve',
        });
        if (!result.isConfirmed) return;

        try {
            const updated = await approveAdminService(request.id);
            setRequests((current) => current.map((r) => (r.id === updated.id ? updated : r)));
            toast.success('Service request approved');
        } catch {
            toast.error('Could not approve request');
        }
    };

    const handleView = (request) => {
        Swal.fire({
            icon: 'info',
            title: `${request.service} · ${request.name}`,
            text: `Customer: ${request.customer} · Status: ${request.status} · Requested: ${request.requested}`,
        });
    };

    const handleSave = async (values, { resetForm }) => {
        try {
            const created = await createAdminService(values);
            setRequests((current) => [created, ...current]);
            toast.success('Service added');
            resetForm();
            setShowForm(false);
        } catch {
            toast.error('Could not save service');
        }
    };

    const columns = [
        { key: 'customer', title: 'Customer' },
        { key: 'service', title: 'Service' },
        { key: 'name', title: 'Name / domain' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
        { key: 'requested', title: 'Requested' },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (row) => row.status === 'pending' ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => handleApprove(row)}>
                    Approve
                </button>
            ) : (
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleView(row)}>
                    View
                </button>
            ),
        },
    ];

    return (
        <>
            <div className="row g-3 mb-4">
                {ADMIN_SERVICE_STATS.map((stat) => (
                    <div key={stat.label} className="col-xl-2 col-md-4 col-6">
                        <StatCard value={stat.value} label={stat.label} loading={loading} />
                    </div>
                ))}
            </div>

            <FilterTabs
                tabs={tabs}
                value={tab}
                onChange={setTab}
            />

            {error ? (
                <div className="card">
                    <div className="card-body text-center py-4">
                        <p className="mb-3">Services could not be loaded. Please try again.</p>
                        <button type="button" className="btn btn-primary btn-sm" onClick={loadRequests}>
                            Try again
                        </button>
                    </div>
                </div>
            ) : (
                <div className="card">
                    <div className="card-body">
                        <DataTable
                            columns={columns}
                            rows={filteredRequests}
                            loading={loading}
                            emptyText="No service requests found."
                        />
                    </div>
                </div>
            )}

            <InfoBand
                title="WhatsApp inquiries"
                text="Contact our WhatsApp for more info about pricing and service plans."
            >
                <a
                    className="btn btn-whatsapp"
                    href={whatsappLink('Hello UDevs, I would like to know more about your pricing and service plans.')}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <i className="fa-brands fa-whatsapp me-2" aria-hidden="true" />
                    {WHATSAPP_DISPLAY}
                </a>
            </InfoBand>

            <Modal show={showForm} onHide={() => setShowForm(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Add service</Modal.Title>
                </Modal.Header>
                <Formik initialValues={emptyService} validationSchema={serviceSchema} onSubmit={handleSave}>
                    {({ isSubmitting }) => (
                        <Form>
                            <Modal.Body>
                                <FormField required name="customer" label="Customer" placeholder="e.g. Ayesha Khan" />
                                <FormField required name="service" label="Service" as="select">
                                    {SERVICE_OPTIONS.map((option) => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </FormField>
                                <FormField required name="name" label="Name / domain" placeholder="e.g. portfolio-site" />
                            </Modal.Body>
                            <Modal.Footer>
                                <button type="button" className="btn btn-outline-primary" onClick={() => setShowForm(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                    Add service
                                </button>
                            </Modal.Footer>
                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    );
};

export default AdminServices;
