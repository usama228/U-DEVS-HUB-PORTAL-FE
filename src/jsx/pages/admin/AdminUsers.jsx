
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { getUsers, updateUserStatus, deleteUser } from '../../../services/UserService';
import { DataTable, StatusChip, FilterTabs } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

// TODO: replace with the constant from paths.js (open it and copy the name,
// do not edit that file). This string is only here so the page works today.
const ADD_USER_PATH = '/admin/users/add';

const ROLE_TABS = [
    { value: 'all', label: 'All' },
    { value: 'student', label: 'Students' },
    { value: 'instructor', label: 'Instructors' },
    { value: 'hr', label: 'HR' },
    { value: 'customer', label: 'Customers' },
];

// Display names for the Role column (so "hr" shows as "HR", not "Hr")
const ROLE_LABELS = { student: 'Student', instructor: 'Instructor', hr: 'HR', customer: 'Customer' };

const AdminUsers = () => {
    const navigate = useNavigate();

    // ---------- State ----------
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState('');
    const [roleTab, setRoleTab] = useState('all');

    // ---------- Header (title + Add user button) ----------
    usePageHeader({
        title: 'Users',
        subtitle: 'Manage students, instructors, HR and customers',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={() => navigate(ADD_USER_PATH)}>
                <i className="fa-solid fa-plus me-1" /> Add user
            </button>
        ),
    });

    // ---------- Load data ----------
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

    // ---------- Derived data ----------
    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users
            .filter((u) => roleTab === 'all' || u.role === roleTab)
            .filter((u) => !q || `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q));
    }, [users, search, roleTab]);

    const roleTabs = useMemo(
        () =>
            ROLE_TABS.map((tab) => ({
                ...tab,
                count: tab.value === 'all' ? users.length : users.filter((u) => u.role === tab.value).length,
            })),
        [users]
    );

    // ---------- Actions ----------
    const handleApprove = async (user) => {
        try {
            const updated = await updateUserStatus(user.id, 'approved');
            setUsers((list) => list.map((u) => (u.id === user.id ? updated : u)));
            toast.success(`${user.name} approved`);
        } catch {
            toast.error('Could not approve user');
        }
    };

    const handleDelete = async (user) => {
        const result = await Swal.fire({
            icon: 'warning',
            title: 'Delete user?',
            text: `${user.name} will be removed.`,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            confirmButtonColor: '#E5566D',
        });
        if (!result.isConfirmed) return;
        try {
            await deleteUser(user.id);
            setUsers((list) => list.filter((u) => u.id !== user.id));
            toast.success(`${user.name} deleted`);
        } catch {
            toast.error('Could not delete user');
        }
    };

    // ---------- Table columns ----------
    const columns = [
        {
            key: 'name',
            title: 'Name',
            render: (u) => (
                <div>
                    <strong className="d-block">{u.name}</strong>
                    <small className="text-caption">{u.email}</small>
                </div>
            ),
        },
        { key: 'role', title: 'Role', render: (u) => ROLE_LABELS[u.role] || u.role },
        { key: 'course', title: 'Course' },
        { key: 'status', title: 'Status', render: (u) => <StatusChip status={u.status} /> },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (u) => (
                <div className="d-flex gap-2 justify-content-end">
                    {u.status === 'pending' && (
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => handleApprove(u)}>
                            Approve
                        </button>
                    )}
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleDelete(u)}>
                        Delete
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="row">
            <div className="col-12">
                <div className="card">
                    <div className="card-header border-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">
                        <FilterTabs tabs={roleTabs} value={roleTab} onChange={setRoleTab} />
                        <input
                            type="search"
                            className="form-control"
                            placeholder="Search name, email or role"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ maxWidth: 260 }}
                        />
                    </div>
                    <div className="card-body pt-0">
                        {error ? (
                            <div className="text-center py-4">
                                <p className="mb-3">Users could not be loaded. Check your connection and try again.</p>
                                <button type="button" className="btn btn-primary btn-sm" onClick={loadUsers}>
                                    Try again
                                </button>
                            </div>
                        ) : (
                            <DataTable columns={columns} rows={filteredUsers} loading={loading} pageSize={10} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
