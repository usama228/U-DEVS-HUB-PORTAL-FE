import { Link } from 'react-router-dom';
import { StatCard, InfoCard, DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';
import { WHATSAPP_DISPLAY, whatsappLink } from '../../../constants/contact';

// Static data until the API is ready (matches the design)
const STATS = [
    { id: 1, value: 2, label: 'Active services' },
    { id: 2, value: 1, label: 'Pending request' },
    { id: 3, value: 1, label: 'Domain' },
];

const SERVICES = [
    { id: 1, service: 'VPS', name: 'ayeshastore-vps', status: 'active', renewal: '12 Aug 2027', action: 'Manage' },
    { id: 2, service: 'Domain', name: 'ayeshastore.com', status: 'active', renewal: '12 Aug 2027', action: 'Renew' },
    { id: 3, service: 'Web Hosting', name: 'portfolio-site', status: 'pending', renewal: 'Awaiting admin', action: null },
];

const CustomerOverview = () => {
    usePageHeader({ title: 'Welcome, Ayesha' });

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
                {STATS.map((s) => (
                    <div key={s.id} className="col-md-4 mb-4">
                        <StatCard value={s.value} label={s.label} />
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
                    <DataTable columns={columns} rows={SERVICES} />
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
                            href={whatsappLink('Hello UDevs, I need help with my services.')}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fa-brands fa-whatsapp me-2"></i>WhatsApp {WHATSAPP_DISPLAY}
                        </a>
                    </InfoCard>
                </div>
            </div>
        </>
    );
};

export default CustomerOverview;