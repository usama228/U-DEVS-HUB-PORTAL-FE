import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { getUsers } from '../../../services/UserService';
import { DataTable, FilterTabs } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const ADD_USER_PATH = '/admin/users/add';
const EDIT_USER_PATH = (id) => `/admin/users/${id}/edit`;
const USER_DOCUMENTS_PATH = (id) => `/admin/users/${id}/documents`;

const ROLE_TABS = [
    { value: 'all', label: 'All' },
    { value: 'admin', label: 'Admins' },
    { value: 'instructor', label: 'Instructors' },
    { value: 'student', label: 'Students' },
    { value: 'hr', label: 'HR' },
];

// Role pill colors (inline styles, so they don't depend on Bootstrap version)
const ROLE_COLORS = {
    admin: { bg: '#e8eaf6', fg: '#283593' },
    instructor: { bg: '#e0f2f1', fg: '#00695c' },
    student: { bg: '#e6f3f8', fg: '#1a6a8a' },
    hr: { bg: '#fff3e0', fg: '#e65100' },
};

const roleLabel = (role) => (role || '').toLowerCase();

const joinedText = (date) => {
    if (!date) return '';

    const d = new Date(date);

    if (Number.isNaN(d.getTime())) return '';

    const formattedDate = d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
    });

    return 'Joined ' + formattedDate;
};

const initialOf = (name) =>
    (name || '?').trim().charAt(0).toUpperCase();

const Avatar = ({ name, size = 40 }) => (
    <span
        className="d-inline-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0 rounded-circle"
        style={{
            width: size,
            height: size,
            background: 'linear-gradient(135deg,#1b2f6b,#1fa3b8)',
        }}
    >
        {initialOf(name)}
    </span>
);

const RolePill = ({ role }) => {
    const label = roleLabel(role);
    const c = ROLE_COLORS[label] || ROLE_COLORS.student;

    if (!label) return '—';

    return (
        <span
            style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '999px',
                backgroundColor: c.bg,
                color: c.fg,
                fontSize: '12px',
                fontWeight: 600,
                lineHeight: 1.5,
            }}
        >
            {label}
        </span>
    );
};

const AdminUsers = () => {
    const navigate = useNavigate();

    // State
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState('');
    const [roleTab, setRoleTab] = useState('all');

    // Page Header
    usePageHeader({
        title: 'Users',
        actions: (
            <button
                type="button"
                className="btn btn-gradient btn-sm"
                onClick={() => navigate(ADD_USER_PATH)}
            >
                <i className="fa-solid fa-plus me-1" />
                Add user
            </button>
        ),
    });

    // Load Users
    const loadUsers = useCallback(() => {
        setLoading(true);
        setError(false);

        getUsers()
            .then((data) => {
                setUsers(data);
            })
            .catch(() => {
                setError(true);
                toast.error('Could not load users');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    // Admins
    const admins = useMemo(
        () => users.filter((u) => u.role === 'admin'),
        [users]
    );

    // Search and Filter
    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();

        return users
            .filter(
                (u) => roleTab === 'all' || u.role === roleTab
            )
            .filter(
                (u) =>
                    !q ||
                    `${u.name} ${u.email} ${u.role}`
                        .toLowerCase()
                        .includes(q)
            );
    }, [users, search, roleTab]);

    // Filter Counts
    const roleTabs = useMemo(
        () =>
            ROLE_TABS.map((tab) => ({
                ...tab,
                count:
                    tab.value === 'all'
                        ? users.length
                        : users.filter(
                              (u) => u.role === tab.value
                          ).length,
            })),
        [users]
    );

    // Table Columns
    const columns = [
        {
            key: 'name',
            title: 'Name',
            render: (u) => (
                <div className="d-flex align-items-center gap-2">
                    <Avatar name={u.name} />

                    <div>
                        <strong className="d-block">
                            {u.name}
                        </strong>

                        <small className="text-caption">
                            {joinedText(
                                u.createdAt || u.joinedAt
                            )}
                        </small>
                    </div>
                </div>
            ),
        },
        {
            key: 'role',
            title: 'Role',
            render: (u) => <RolePill role={u.role} />,
        },
        {
            key: 'email',
            title: 'Email',
        },
        {
            key: 'phone',
            title: 'Phone',
        },
        {
            key: 'guardian',
            title: 'Guardian',
            render: (u) => u.guardian || '—',
        },
        {
            key: 'cnic',
            title: 'CNIC',
            render: (u) => u.cnic || '—',
        },
        {
            key: 'linkedin',
            title: 'LinkedIn',
            render: (u) =>
                u.linkedin ? (
                    <a
                        href={u.linkedin}
                        target="_blank"
                        rel="noreferrer"
                    >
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
                    onClick={() =>
                        navigate(USER_DOCUMENTS_PATH(u.id))
                    }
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
                    onClick={() =>
                        navigate(EDIT_USER_PATH(u.id))
                    }
                >
                    Edit
                </button>
            ),
        },
    ];

    return (
        <div className="row">

            {/* First Three Admin Cards */}
            {admins.slice(0, 3).map((a) => (
                <div
                    className="col-12 col-md-6 col-xl-3 mb-3"
                    key={a.id}
                >
                    <div
                        className="card h-100"
                        style={{
                            borderTop: '4px solid #36778a',
                            borderRadius: '14px',
                        }}
                    >
                        <div className="card-body d-flex align-items-center gap-3">

                            <Avatar
                                name={a.name}
                                size={52}
                            />

                            <div className="min-w-0">
                                <strong className="d-block fs-5">
                                    {a.name}
                                </strong>

                                <small className="text-caption text-break">
                                    {a.email}
                                </small>
                            </div>

                        </div>
                    </div>
                </div>
            ))}

            {/* Fourth Box - Admin Full Access */}
            <div className="col-12 col-md-6 col-xl-3 mb-3">
                <div
                    className="card h-100"
                    style={{
                        minHeight: '108px',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <div className="card-body d-flex align-items-center justify-content-center">

                        <span
                            style={{
                                backgroundColor: '#e5f5ed',
                                color: '#26845b',
                                padding: '7px 14px',
                                borderRadius: '30px',
                                fontSize: '12px',
                                fontWeight: '600',
                                display: 'inline-block',
                            }}
                        >
                            {admins.length} admins - full access
                        </span>

                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="col-12">
                <div className="card">

                    {/* Filters and Search */}
                    <div className="card-header border-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">

                        <FilterTabs
                            tabs={roleTabs}
                            value={roleTab}
                            onChange={setRoleTab}
                        />

                        <input
                            type="search"
                            className="form-control"
                            placeholder="Search name, email or role"
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            style={{ maxWidth: 260 }}
                        />

                    </div>

                    {/* Table Content */}
                    <div className="card-body pt-0">

                        {error ? (
                            <div className="text-center py-4">

                                <p className="mb-3">
                                    Users could not be loaded.
                                    Check your connection and try again.
                                </p>

                                <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={loadUsers}
                                >
                                    Try again
                                </button>

                            </div>
                        ) : (
                            <DataTable
                                columns={columns}
                                rows={filteredUsers}
                                loading={loading}
                                pageSize={10}
                            />
                        )}

                    </div>
                </div>
            </div>

        </div>
    );
};

export default AdminUsers;