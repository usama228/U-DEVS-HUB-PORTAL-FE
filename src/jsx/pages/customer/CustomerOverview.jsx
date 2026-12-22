import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { StatCard, InfoCard, DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';
import { getCustomerServices } from '../../../services/CustomerService';

// TODO: confirm this selector matches where the logged-in user is stored in the Redux store
const selectCurrentUser = (state) => state.auth?.user;

const CustomerOverview = () => {
    // 1. Name comes from the logged-in user
    const user = useSelector(selectCurrentUser);
    const firstName = (user?.name || user?.fullName || '').split(' ')[0];
    usePageHeader({ title: firstName ? `Welcome, ${firstName}` : 'Welcome' }, [firstName]);

    // 3. Data comes from the service, with loading and error states
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;
        getCustomerServices()
            .then((data) => {
                if (!ignore) setServices(data);
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, []);

    // 2. Counts are worked out from the data
    const stats = useMemo(
        () => [
            { id: 1, value: services.filter((s) => s.status === 'active').length, label: 'Active services' },
            { id: 2, value: services.filter((s) => s.status === 'pending').length, label: 'Pending request' },
            { id: 3, value: services.filter((s) => s.service === 'Domain').length, label: 'Domain' },
        ],
        [services]
    );

    const columns = [
        { key: 'service', title: 'Service' },
        { key: 'name', title: 'Name / domain' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
        { key: 'renewal', title: 'Renewal' },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (row) =>
                row.action ? (
                    <button type="button" className="btn btn-outline-primary btn-sm">
                        {row.action}
                    </button>
                ) : null,
        },
    ];

    return (
        <>
            <div className="row">
                {stats.map((s) => (
                    <div key={s.id} className="col-md-4 mb-4">
                        <StatCard value={s.value} label={s.label} loading={loading} />
                    </div>
                ))}
            </div>

            <div className="card mb-4">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h3 className="mb-0">My services</h3>
                        <button type="button" className="btn btn-gradient btn-sm">
                            Request new service
                        </button>
                    </div>
                    {error && <p className="text-danger">Could not load services. Please try again.</p>}
                    <DataTable columns={columns} rows={services} loading={loading} emptyText="No services yet." />
                </div>
            </div>

            <div className="row">
                <div className="col-md-4 mb-4">
                    <InfoCard
                        accent
                        title="Order a service"
                        text="Web Hosting · Servers · Cloud Servers · VPS · Domains"
                    >
                        <Link to={ROUTES.CUSTOMER_SERVICES} className="btn btn-primary btn-sm">
                            Browse services
                        </Link>
                    </InfoCard>
                </div>
                <div className="col-md-4 mb-4">
                    <InfoCard
                        accent
                        title="Courses"
                        text="Browse courses and send an enrollment request. Learning access starts after admin adds you as a student."
                    >
                        <Link to={ROUTES.CUSTOMER_COURSES} className="btn btn-outline-primary btn-sm">
                            View courses
                        </Link>
                    </InfoCard>
                </div>
                <div className="col-md-4 mb-4">
                    <InfoCard accent title="Need help?" text="Ask the AI Assistant or message us.">
                        <a
                            className="btn btn-whatsapp btn-sm"
                            href="https://wa.me/923249351851"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="fa-brands fa-whatsapp me-2"></i>WhatsApp 03249351851
                        </a>
                    </InfoCard>
                </div>
            </div>
        </>
    );
};

export default CustomerOverview;