import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { getUsers } from '../../../services/UserService';
import { Avatar, DataTable, FilterTabs, ProfileCard } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

const ROLE_TABS = [
    { value: 'all', label: 'All' },
    { value: 'admin', label: 'Admins' },
    { value: 'instructor', label: 'Instructors' },
    { value: 'student', label: 'Students' },
    { value: 'hr', label: 'HR' },
];

// Role label colours come from the UI kit chip classes (no hard-coded colours)
const ROLE_CHIP = {
    admin: 'chip chip-info',
    instructor: 'chip chip-success',
    hr: 'chip chip-warning',
    student: 'tag-pill',
};

const roleLabel = (role) => (role || '').toLowerCase();

const joinedText = (date) => {
    if (!date) return '';

    const d = new Date(date);

    if (Number.isNaN(d.getTime())) return '';

    return `Joined ${d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}`;
};

const RoleChip = ({ role }) => {
    const label = roleLabel(role);

    if (!label) return '—';

    return <span className={ROLE_CHIP[label] || ROLE_CHIP.student}>{label}</span>;
};

const AdminUsers = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [roleTab, setRoleTab] = useState('all');

    usePageHeader({
        title: 'Users',
        actions: (
            <button
                type="button"
                className="btn btn-gradient btn-sm"
                onClick={() => navigate(ROUTES.ADMIN_USERS_ADD)}
            >
                <i className="fa-solid fa-plus me-1" />
                Add user
            </button>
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

    const filteredUsers = useMemo(
        () => users.filter((u) => roleTab === 'all' || u.role === roleTab),
        [users, roleTab]
    );

    const roleTabs = useMemo(
        () =>
            ROLE_TABS.map((tab) => ({
                ...tab,
                count:
                    tab.value === 'all'
                        ? users.length
                        : users.filter((u) => u.role === tab.value).length,
            })),
        [users]
    );

    const columns = [
        {
            key: 'name',
            title: 'Name',
            render: (u) => (
                <div className="d-flex align-items-center gap-2">
                    <Avatar name={u.name} size="sm" />
                    <div>
                        <strong className="d-block">{u.name}</strong>
                        <small className="text-caption">{joinedText(u.createdAt || u.joinedAt)}</small>
                    </div>
                </div>
            ),
        },
        { key: 'role', title: 'Role', render: (u) => <RoleChip role={u.role} /> },
        { key: 'email', title: 'Email' },
        { key: 'phone', title: 'Phone' },
        { key: 'guardian', title: 'Guardian', render: (u) => u.guardian || '—' },
        { key: 'cnic', title: 'CNIC', render: (u) => u.cnic || '—' },
        {
            key: 'linkedin',
            title: 'LinkedIn',
            render: (u) =>
                u.linkedin ? (
                    <a href={u.linkedin} target="_blank" rel="noreferrer">
                        Open
                    </a>
                ) : (
                    '—'
                ),
        },
        {
            key: 'documents',
            title: 'Documents',
            render: (u) => (
                <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => navigate(`${ROUTES.ADMIN_USERS}/${u.id}/documents`)}
                >
                    View
                </button>
            ),
        },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (u) => (
                <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`${ROUTES.ADMIN_USERS}/${u.id}/edit`)}
                >
                    Edit
                </button>
            ),
        },
    ];

    return (
        <div className="row">
            {/* First three admins */}
            {admins.slice(0, 3).map((a) => (
                <div className="col-12 col-md-6 col-xl-3 mb-0" key={a.id}>
                    <ProfileCard name={a.name} email={a.email} />
                </div>
            ))}

            {/* Admin count: centered chip, same card height as the admin cards */}
            <div className="col-12 col-md-6 col-xl-3 mb-0">
                <div className="card">
                    <div className="card-body position-relative d-flex align-items-center">
                        {/* Invisible avatar keeps the height identical to the ProfileCards */}
                        <span className="invisible">
                            <Avatar name="Admins" />
                        </span>
                        <span className="chip chip-success position-absolute top-50 start-50 translate-middle text-nowrap">
                            {admins.length} admins · full access
                        </span>
                    </div>
                </div>
            </div>

            {/* Users table */}
            <div className="col-12">
                <div className="card">
                    <div className="card-header border-0">
                        <FilterTabs tabs={roleTabs} value={roleTab} onChange={setRoleTab} />
                    </div>

                    <div className="card-body pt-0">
                        {error ? (
                            <div className="text-center py-4">
                                <p className="text-danger mb-3">
                                    Could not load users. Check your connection and try again.
                                </p>
                                <button type="button" className="btn btn-primary btn-sm" onClick={loadUsers}>
                                    Try again
                                </button>
                            </div>
                        ) : (
                            <DataTable
                                columns={columns}
                                rows={filteredUsers}
                                loading={loading}
                                pageSize={10}
                                emptyText="No users found."
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;