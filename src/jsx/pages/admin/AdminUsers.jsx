import { useCallback, useEffect, useMemo, useState } from 'react';
import { Dropdown, Modal } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

import { deleteUser, getUsers, updateUserStatus } from '../../../services/UserService';
import { Avatar, DataTable, ProfileCard, SelectInput, StatusMenu } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES, editUserPath } from '../../routes/paths';

const USER_STATUSES = ['active', 'inactive'];

// Filters in the Filters menu. To add one, add an entry here (key = the field on the user).
// An empty value means "all", so the label shows inside the box.
const FILTERS = [
    {
        key: 'role',
        label: 'All roles',
        options: [
            { value: 'admin', label: 'Admins' },
            { value: 'instructor', label: 'Instructors' },
            { value: 'student', label: 'Students' },
            { value: 'hr', label: 'HR' },
        ],
    },
    {
        key: 'status',
        label: 'All statuses',
        options: [
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
        ],
    },
    {
        key: 'course',
        label: 'All courses',
        options: [
            { value: 'Full Stack Web Development', label: 'Full Stack Web Development' },
            { value: 'Graphics Designer', label: 'Graphics Designer' },
            { value: 'Digital Marketing', label: 'Digital Marketing' },
        ],
    },
];

const NO_FILTERS = FILTERS.reduce((all, f) => ({ ...all, [f.key]: '' }), {});

const ROLE_CHIP = {
    student: 'chip-info',
    instructor: 'chip-success',
    hr: 'chip-warning',
    admin: 'chip-danger',
};

const RoleChip = ({ role }) => <span className={`chip ${ROLE_CHIP[role] || 'chip-muted'}`}>{role || '—'}</span>;

const formatDate = (date) => {
    const d = new Date(date);
    return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

// "20 Oct", shown under the name like the design
const formatShortDate = (date) => {
    const d = new Date(date);
    return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
};

const orDash = (value) => (value && value !== '—' ? value : '—');

const AdminUsers = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState(NO_FILTERS);
    const [viewUser, setViewUser] = useState(null); // user shown in the View panel

    usePageHeader({
        title: 'Users',
        actions: (
            <Link to={ROUTES.ADMIN_USERS_ADD} className="btn btn-gradient btn-sm">
                <i className="fa-solid fa-plus me-1" aria-hidden="true" />
                Add user
            </Link>
        ),
    });

    const loadUsers = useCallback(() => {
        setLoading(true);
        setError(false);
        getUsers()
            .then(setUsers)
            .catch(() => {
                setError(true);
                toast.error('Could not load users');
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    const admins = useMemo(() => users.filter((u) => u.role === 'admin'), [users]);

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    const setFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

    const resetAll = () => {
        setFilters(NO_FILTERS);
        setSearch('');
    };

    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users.filter(
            (u) =>
                FILTERS.every((f) => !filters[f.key] || u[f.key] === filters[f.key]) &&
                (!q || `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q))
        );
    }, [users, search, filters]);

    // Deactivating asks first; activating saves straight away
    const changeStatus = async (user, status) => {
        if (status === 'inactive') {
            const result = await Swal.fire({
                title: `Deactivate ${user.name}?`,
                text: 'They will not be able to log in until you activate them again.',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Deactivate',
            });
            if (!result.isConfirmed) return;
        }
        try {
            const updated = await updateUserStatus(user.id, status);
            setUsers((current) => current.map((u) => (u.id === user.id ? { ...u, ...updated } : u)));
            toast.success(`${user.name} is now ${status}`);
        } catch {
            toast.error('Could not change the status');
        }
    };

    const removeUser = async (user) => {
        const result = await Swal.fire({
            title: `Delete ${user.name}?`,
            text: 'This removes the user and their access. It cannot be undone.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Delete',
        });
        if (!result.isConfirmed) return;
        try {
            await deleteUser(user.id);
            setUsers((current) => current.filter((u) => u.id !== user.id));
            toast.success(`${user.name} deleted`);
        } catch {
            toast.error('Could not delete the user');
        }
    };

    // Same columns as the design; Documents is replaced by Status and Actions
    const columns = [
        {
            key: 'name',
            title: 'Name',
            render: (u) => (
                <div className="d-flex align-items-center gap-2">
                    <Avatar name={u.name} size="sm" />
                    <div>
                        <strong className="d-block">{u.name}</strong>
                        <small className="text-caption">Joined {formatShortDate(u.createdAt)}</small>
                    </div>
                </div>
            ),
        },
        { key: 'role', title: 'Role', render: (u) => <RoleChip role={u.role} /> },
        { key: 'email', title: 'Email' },
        { key: 'phone', title: 'Phone', render: (u) => orDash(u.phone) },
        { key: 'guardian', title: 'Guardian', render: (u) => orDash(u.guardian) },
        { key: 'cnic', title: 'CNIC', render: (u) => orDash(u.cnic) },
        {
            key: 'linkedin',
            title: 'LinkedIn',
            render: (u) =>
                u.linkedin ? (
                    <a href={u.linkedin} target="_blank" rel="noopener noreferrer">
                        Open
                    </a>
                ) : (
                    '—'
                ),
        },
        {
            key: 'status',
            title: 'Status',
            render: (u) => (
                <StatusMenu status={u.status} options={USER_STATUSES} onChange={(status) => changeStatus(u, status)} />
            ),
        },
        {
            key: 'actions',
            title: 'Actions',
            className: 'text-end',
            render: (u) => (
                <div className="d-inline-flex gap-1">
                    <button
                        type="button"
                        className="udevs-icon-btn"
                        title="View"
                        aria-label={`View ${u.name}`}
                        onClick={() => setViewUser(u)}
                    >
                        <i className="fa-regular fa-eye" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="udevs-icon-btn is-primary"
                        title="Edit"
                        aria-label={`Edit ${u.name}`}
                        onClick={() => navigate(editUserPath(u.id))}
                    >
                        <i className="fa-solid fa-pen" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="udevs-icon-btn is-danger"
                        title="Delete"
                        aria-label={`Delete ${u.name}`}
                        onClick={() => removeUser(u)}
                    >
                        <i className="fa-regular fa-trash-can" aria-hidden="true" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            {/* Admin cards */}
            <div className="row">
                {admins.slice(0, 3).map((a) => (
                    <div key={a.id} className="col-xl-3 col-md-6 mb-4">
                        <ProfileCard name={a.name} email={a.email} />
                    </div>
                ))}
                <div className="col-xl-3 col-md-6 mb-4">
                    <div className="card h-100">
                        <div className="card-body profile-card-note">
                            {!loading && <span className="chip chip-success">{admins.length} admins · full access</span>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Toolbar: search on the left, Filters and reset on the right */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <label className="udevs-search">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    <input
                        type="search"
                        placeholder="Search name, email or role"
                        aria-label="Search users"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>

                <div className="udevs-toolbar">
                    <Dropdown align="end" autoClose="outside">
                        <Dropdown.Toggle as="button" type="button" className="udevs-tool-btn">
                            <i className="fa-solid fa-sliders" aria-hidden="true" />
                            Filters
                            {activeFilterCount > 0 && <span className="udevs-tool-badge">{activeFilterCount}</span>}
                        </Dropdown.Toggle>
                        <Dropdown.Menu className="udevs-tool-menu udevs-filter-panel">
                            <Dropdown.Header>Filter users</Dropdown.Header>
                            {FILTERS.map((f) => (
                                <SelectInput
                                    key={f.key}
                                    label={f.label}
                                    name={`filter-${f.key}`}
                                    value={filters[f.key]}
                                    options={f.options}
                                    onChange={(value) => setFilter(f.key, value)}
                                    isClearable
                                />
                            ))}
                            <button
                                type="button"
                                className="btn btn-link btn-sm p-0 align-self-start"
                                disabled={activeFilterCount === 0}
                                onClick={() => setFilters(NO_FILTERS)}
                            >
                                Clear filters
                            </button>
                        </Dropdown.Menu>
                    </Dropdown>

                    <button
                        type="button"
                        className="udevs-tool-btn is-icon"
                        title="Reset search and filters"
                        aria-label="Reset search and filters"
                        onClick={resetAll}
                    >
                        <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                    </button>
                </div>
            </div>

            {/* Users table */}
            <div className="card">
                <div className="card-body">
                    {error ? (
                        <div className="text-center py-4">
                            <p className="mb-3">Users could not be loaded. Check your connection and try again.</p>
                            <button type="button" className="btn btn-gradient btn-sm" onClick={loadUsers}>
                                Try again
                            </button>
                        </div>
                    ) : (
                        <DataTable
                            columns={columns}
                            rows={filteredUsers}
                            loading={loading}
                            pageSize={10}
                            emptyText="No users match your search or filters."
                        />
                    )}
                </div>
            </div>

            {/* View panel: full profile */}
            <Modal show={Boolean(viewUser)} onHide={() => setViewUser(null)} centered>
                {viewUser && (
                    <>
                        <Modal.Header closeButton>
                            <div className="d-flex align-items-center gap-3">
                                <Avatar name={viewUser.name} />
                                <div>
                                    <Modal.Title as="h3" className="mb-1">
                                        {viewUser.name}
                                    </Modal.Title>
                                    <RoleChip role={viewUser.role} />
                                </div>
                            </div>
                        </Modal.Header>
                        <Modal.Body>
                            {[
                                ['Email', viewUser.email],
                                ['Phone', viewUser.phone],
                                ['Course', viewUser.course],
                                ['Guardian', viewUser.guardian],
                                ['CNIC', viewUser.cnic],
                                ['Joined', formatDate(viewUser.createdAt)],
                            ].map(([label, value]) => (
                                <div key={label} className="d-flex justify-content-between gap-3 py-2 border-bottom">
                                    <span className="text-caption">{label}</span>
                                    <strong className="text-end text-break">{orDash(value)}</strong>
                                </div>
                            ))}
                            <div className="d-flex justify-content-between gap-3 py-2">
                                <span className="text-caption">LinkedIn</span>
                                {viewUser.linkedin ? (
                                    <a href={viewUser.linkedin} target="_blank" rel="noopener noreferrer">
                                        Open profile
                                    </a>
                                ) : (
                                    <strong>—</strong>
                                )}
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setViewUser(null)}>
                                Close
                            </button>
                            <button
                                type="button"
                                className="btn btn-gradient btn-sm"
                                onClick={() => navigate(editUserPath(viewUser.id))}
                            >
                                <i className="fa-solid fa-pen me-1" aria-hidden="true" />
                                Edit
                            </button>
                        </Modal.Footer>
                    </>
                )}
            </Modal>
        </>
    );
};

export default AdminUsers;
