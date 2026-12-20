import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { DataTable } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

// Static data until the API is ready (matches the design)
const INITIAL_USERS = [
    { id: 1, name: 'Ayesha Khan', joined: 'Joined 19 Oct', role: 'student', department: 'web', email: 'ayesha@mail.com', phone: '0324 9351851', guardian: '0300 0000000', cnic: '35202-xxxxx-0', linkedin: 'https://www.linkedin.com', status: 'active' },
    { id: 2, name: 'Sir Ahmed', joined: 'Joined 11 Oct', role: 'instructor', department: 'web', email: 'ahmed@mail.com', phone: '0301 1234567', guardian: '', cnic: '35201-xxxxx-1', linkedin: 'https://www.linkedin.com', status: 'active' },
    { id: 3, name: 'Ali Raza', joined: 'Joined 17 Oct', role: 'student', department: 'design', email: 'ali@mail.com', phone: '0333 7654321', guardian: '0321 5550000', cnic: '35202-xxxxx-4', linkedin: 'https://www.linkedin.com', status: 'inactive' },
    { id: 4, name: 'Hira Noor', joined: 'Joined 14 Oct', role: 'student', department: 'web', email: 'hira@mail.com', phone: '0345 1112223', guardian: '0300 4445556', cnic: '35202-xxxxx-7', linkedin: 'https://www.linkedin.com', status: 'active' },
    { id: 5, name: 'Hamza Mirza', joined: 'Joined 16 Oct', role: 'instructor', department: 'design', email: 'hamza100@mail.com', phone: '0330 0791900', guardian: '', cnic: '35202-xxxxx-0', linkedin: 'https://www.linkedin.com', status: 'active' },
    { id: 6, name: 'Fatima Mirza', joined: 'Joined 17 Oct', role: 'instructor', department: 'design', email: 'fatima101@mail.com', phone: '0331 0799819', guardian: '', cnic: '35202-xxxxx-1', linkedin: 'https://www.linkedin.com', status: 'inactive' },
    { id: 7, name: 'UDevs HR', joined: 'Joined 01 Oct', role: 'hr', department: 'admin', email: 'hr@udevs.company', phone: '0300 1112223', guardian: '', cnic: '35202-xxxxx-2', linkedin: '', status: 'active' },
    { id: 8, name: 'UDevs Admin', joined: 'Joined 01 Oct', role: 'admin', department: 'admin', email: 'admin@udevs.company', phone: '0300 3334445', guardian: '', cnic: '35202-xxxxx-3', linkedin: '', status: 'active' },
];

const ADMINS = [
    { name: 'Usama', email: 'usama@udevs.company' },
    { name: 'UDevs HR', email: 'hr@udevs.company' },
    { name: 'UDevs Admin', email: 'admin@udevs.company' },
];

// To add a new filter, add one more entry here (and the matching field on the user rows).
const FILTER_CONFIG = [
    {
        key: 'role',
        label: 'Role',
        options: [
            { value: 'all', label: 'All roles' },
            { value: 'admin', label: 'Admins' },
            { value: 'instructor', label: 'Instructors' },
            { value: 'student', label: 'Students' },
            { value: 'hr', label: 'HR' },
        ],
    },
    {
        key: 'status',
        label: 'Status',
        options: [
            { value: 'all', label: 'All status' },
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
        ],
    },
    {
        key: 'department',
        label: 'Department',
        options: [
            { value: 'all', label: 'All departments' },
            { value: 'web', label: 'Web Development' },
            { value: 'design', label: 'Design' },
            { value: 'admin', label: 'Administration' },
        ],
    },
];

const DEFAULT_FILTERS = FILTER_CONFIG.reduce((acc, f) => ({ ...acc, [f.key]: 'all' }), {});

const ROLE_CHIP = {
    student: 'chip chip-info',
    instructor: 'chip chip-success',
    hr: 'chip chip-warning',
    admin: 'chip chip-danger',
};

const initialsOf = (name) =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');

// Local avatar: initials are centered inside the circle
const UserAvatar = ({ name, size = 36 }) => (
    <span
        style={{
            width: size,
            height: size,
            minWidth: size,
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1e3a8a, #2aa5b8)',
            color: '#fff',
            fontSize: size * 0.34,
            fontWeight: 600,
            lineHeight: 1,
            flexShrink: 0,
        }}
    >
        {initialsOf(name)}
    </span>
);

const AdminUsers = () => {
    usePageHeader({
        title: 'Users',
        actions: (
            <Link to={ROUTES.ADMIN_ADD_USER} className="btn btn-gradient btn-sm">
                <i className="fa-solid fa-plus me-2"></i>Add user
            </Link>
        ),
    });

    const [users, setUsers] = useState(INITIAL_USERS);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [panelOpen, setPanelOpen] = useState(false);
    const panelRef = useRef(null);

    // Close the filter card when clicking outside of it
    useEffect(() => {
        if (!panelOpen) return undefined;
        const onClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                setPanelOpen(false);
            }
        };
        document.addEventListener('mousedown', onClickOutside);
        return () => document.removeEventListener('mousedown', onClickOutside);
    }, [panelOpen]);

    const activeCount = Object.values(filters).filter((v) => v !== 'all').length;

    const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

    const resetAll = () => {
        setFilters(DEFAULT_FILTERS);
        setSearch('');
        setPanelOpen(false);
    };

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users.filter((u) => {
            const matchesSearch =
                !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.includes(q);
            const matchesFilters = FILTER_CONFIG.every(
                (f) => filters[f.key] === 'all' || u[f.key] === filters[f.key]
            );
            return matchesSearch && matchesFilters;
        });
    }, [users, search, filters]);

    const handleView = (user) => {
        // TODO: open the view modal or page when it is designed
        toast.info(`Viewing ${user.name}`);
    };

    const handleEdit = (user) => {
        // TODO: open the edit form when it is designed
        toast.info(`Editing ${user.name}`);
    };

    const handleDelete = async (user) => {
        const result = await Swal.fire({
            title: `Delete ${user.name}?`,
            text: 'This cannot be undone.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Delete',
        });
        if (result.isConfirmed) {
            // TODO: call the delete service when the API is ready
            setUsers((prev) => prev.filter((u) => u.id !== user.id));
            toast.success('User deleted');
        }
    };

    const columns = [
        {
            key: 'name',
            title: 'Name',
            render: (row) => (
                <div className="d-flex align-items-center gap-2">
                    <UserAvatar name={row.name} />
                    <div>
                        <div>{row.name}</div>
                        <small className="text-caption">{row.joined}</small>
                    </div>
                </div>
            ),
        },
        {
            key: 'role',
            title: 'Role',
            render: (row) => <span className={ROLE_CHIP[row.role]}>{row.role}</span>,
        },
        { key: 'email', title: 'Email' },
        { key: 'phone', title: 'Phone' },
        { key: 'guardian', title: 'Guardian', render: (row) => row.guardian || '—' },
        { key: 'cnic', title: 'CNIC' },
        {
            key: 'linkedin',
            title: 'LinkedIn',
            render: (row) =>
                row.linkedin ? (
                    <a href={row.linkedin} target="_blank" rel="noreferrer">
                        Open
                    </a>
                ) : (
                    '—'
                ),
        },
        {
            key: 'status',
            title: 'Status',
            render: (row) => (
                <span className={row.status === 'active' ? 'chip chip-success' : 'chip chip-danger'}>
                    {row.status}
                </span>
            ),
        },
        {
            key: 'actions',
            title: 'Actions',
            className: 'text-end',
            render: (row) => (
                <div className="d-flex justify-content-end gap-1 flex-nowrap">
                    <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                        title="View"
                        aria-label={`View ${row.name}`}
                        onClick={() => handleView(row)}
                    >
                        <i className="fa-solid fa-eye"></i>
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        title="Edit"
                        aria-label={`Edit ${row.name}`}
                        onClick={() => handleEdit(row)}
                    >
                        <i className="fa-solid fa-pen"></i>
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        title="Delete"
                        aria-label={`Delete ${row.name}`}
                        onClick={() => handleDelete(row)}
                    >
                        <i className="fa-solid fa-trash"></i>
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            <div className="row">
                {ADMINS.map((a) => (
                    <div key={a.email} className="col-xl-3 col-md-6 mb-4">
                        <div className="card h-100">
                            <div className="card-body d-flex align-items-center gap-3">
                                <UserAvatar name={a.name} size={48} />
                                <div>
                                    <div className="fw-bold">{a.name}</div>
                                    <small className="text-caption">{a.email}</small>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="col-xl-3 col-md-6 mb-4 d-flex align-items-center justify-content-center">
                    <span className="chip chip-success">{ADMINS.length} admins - full access</span>
                </div>
            </div>

            {/* Toolbar: outside the table card. Search on the left, Filters and reset on the right */}
            <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                <input
                    type="text"
                    className="form-control"
                    style={{ maxWidth: 300, height: 40 }}
                    placeholder="Search name, email or role"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="d-flex align-items-center gap-2">
                    <div className="position-relative" ref={panelRef}>
                        <button
                            type="button"
                            className="btn btn-outline-secondary d-flex align-items-center gap-2"
                            aria-expanded={panelOpen}
                            onClick={() => setPanelOpen((o) => !o)}
                        >
                            <i className="fa-solid fa-sliders"></i>
                            Filters
                            {activeCount > 0 && <span className="badge rounded-pill bg-primary">{activeCount}</span>}
                        </button>

                        {panelOpen && (
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '100%',
                                    right: 0,
                                    marginTop: 8,
                                    width: 320,
                                    height: 'auto',
                                    zIndex: 1050,
                                    background: 'var(--bs-body-bg, #fff)',
                                    border: '1px solid rgba(0, 0, 0, 0.12)',
                                    borderRadius: 12,
                                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                                }}
                            >
                                <div style={{ padding: 16 }}>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h6 className="mb-0">Filters</h6>
                                        <button
                                            type="button"
                                            className="btn-close"
                                            aria-label="Close filters"
                                            onClick={() => setPanelOpen(false)}
                                        ></button>
                                    </div>

                                    {FILTER_CONFIG.map((f) => (
                                        <div key={f.key} className="mb-3">
                                            <label className="form-label" htmlFor={`filter-${f.key}`}>
                                                {f.label}
                                            </label>
                                            <select
                                                id={`filter-${f.key}`}
                                                className="form-select"
                                                value={filters[f.key]}
                                                onChange={(e) => setFilter(f.key, e.target.value)}
                                            >
                                                {f.options.map((o) => (
                                                    <option key={o.value} value={o.value}>
                                                        {o.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    ))}

                                    <div className="d-flex justify-content-between align-items-center">
                                        <button
                                            type="button"
                                            className="btn btn-link btn-sm p-0"
                                            onClick={() => setFilters(DEFAULT_FILTERS)}
                                        >
                                            Clear filters
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-primary btn-sm"
                                            onClick={() => setPanelOpen(false)}
                                        >
                                            Done
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center p-0"
                        style={{ width: 40, height: 40 }}
                        title="Reset filters"
                        aria-label="Reset filters"
                        onClick={resetAll}
                    >
                        <i className="fa-solid fa-rotate-right"></i>
                    </button>
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <DataTable columns={columns} rows={filtered} pageSize={10} emptyText="No users found." />
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminUsers;