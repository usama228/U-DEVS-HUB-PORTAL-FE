/**
 * DEMO PAGE: Admin → Overview
 * ---------------------------------------------------------------
 * A working example for the team. It shows the full flow of a page:
 *
 *   Page (this file)  →  Service (src/services/UserService.js)  →  API / mock data
 *        ↓
 *   Shared components (src/jsx/components/common/)
 *   UI kit classes from slide 2 (btn-gradient, chip, stat-card, field-box, ...)
 *
 * Copy this structure when building a real page:
 *   1. Load data in useEffect through a service function, keep it in useState.
 *   2. Show loading / empty states (DataTable does this for you).
 *   3. Forms: Formik + Yup with <FormField>.
 *   4. After create / update / delete: update the list and show a toast.
 *   5. Ask before destructive actions with Swal (sweetalert2).
 * ---------------------------------------------------------------
 */
import { useEffect, useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { getUsers, createUser, updateUserStatus, deleteUser } from '../../../services/UserService';
import {
    DataTable,
    StatusChip,
    StatCard,
    FormField,
    UploadBox,
    AttendanceToggle,
} from '../../components/common';

// ---------- Form setup (Formik + Yup) ----------
const emptyUser = { name: '', email: '', role: 'student', course: '' };

const userSchema = Yup.object({
    name: Yup.string().trim().required('Full name is required'),
    email: Yup.string().email('Enter a valid email').required('Email is required'),
    role: Yup.string().oneOf(['student', 'instructor', 'hr']).required(),
    course: Yup.string().when('role', {
        is: 'student',
        then: (schema) => schema.required('Choose a course for the student'),
        otherwise: (schema) => schema,
    }),
});

const COURSES = ['Full Stack Web Development', 'Graphics Designer', 'Digital Marketing'];
const WHATSAPP_NUMBER = '923249351851';

const AdminOverview = () => {
    // ---------- State ----------
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showAddUser, setShowAddUser] = useState(false);
    const [documents, setDocuments] = useState({ photo: null, cnicFront: null, cnicBack: null });
    const [attendance, setAttendance] = useState({ 1: 'present', 2: 'late', 4: 'absent' });

    // ---------- 1. Load data through the service ----------
    useEffect(() => {
        getUsers()
            .then(setUsers)
            .catch(() => toast.error('Could not load users'))
            .finally(() => setLoading(false));
    }, []);

    // ---------- Derived data (no extra state needed) ----------
    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return users;
        return users.filter((u) => `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q));
    }, [users, search]);

    const stats = useMemo(() => ({
        total: users.length,
        pending: users.filter((u) => u.status === 'pending').length,
        students: users.filter((u) => u.role === 'student').length,
        instructors: users.filter((u) => u.role === 'instructor').length,
    }), [users]);

    // ---------- 4. Actions: call the service, update the list, show a toast ----------
    const handleCreate = async (values, { resetForm }) => {
        try {
            const created = await createUser(values);
            setUsers((list) => [created, ...list]);
            toast.success(`${created.name} added`);
            resetForm();
            setDocuments({ photo: null, cnicFront: null, cnicBack: null });
            setShowAddUser(false);
        } catch {
            toast.error('Could not add user');
        }
    };

    const handleApprove = async (user) => {
        const updated = await updateUserStatus(user.id, 'approved');
        setUsers((list) => list.map((u) => (u.id === user.id ? updated : u)));
        toast.success(`${user.name} approved`);
    };

    // ---------- 5. Confirm before destructive actions ----------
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
        await deleteUser(user.id);
        setUsers((list) => list.filter((u) => u.id !== user.id));
        toast.success(`${user.name} deleted`);
    };

    // ---------- Table columns (DataTable renders them) ----------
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
        { key: 'role', title: 'Role', className: 'text-capitalize' },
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
        <>
            {/* ===== Intro: how this page is built ===== */}
            <div className="row">
                <div className="col-12">
                    <div className="card card-accent">
                        <div className="card-body">
                            <h3 className="mb-1">Developer demo: how a page is built</h3>
                            <p className="mb-3">
                                A working example of the UDevs Hub page flow. Copy this structure for every new page.
                            </p>
                            <div className="row g-3">
                                <div className="col-md-3"><strong className="d-block">Page</strong><small>src/jsx/pages/admin/AdminOverview.jsx</small></div>
                                <div className="col-md-3"><strong className="d-block">Service (API)</strong><small>src/services/UserService.js</small></div>
                                <div className="col-md-3"><strong className="d-block">Shared components</strong><small>src/jsx/components/common/</small></div>
                                <div className="col-md-3"><strong className="d-block">Route &amp; menu</strong><small>src/jsx/layouts/nav/roleMenus.js</small></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== Stat cards ===== */}
            <div className="row g-3 mb-4">
                <div className="col-6 col-lg-3"><StatCard value={stats.total} label="Users" loading={loading} /></div>
                <div className="col-6 col-lg-3"><StatCard value={stats.pending} label="Pending approval" loading={loading} /></div>
                <div className="col-6 col-lg-3"><StatCard value={stats.students} label="Students" loading={loading} /></div>
                <div className="col-6 col-lg-3"><StatCard value={stats.instructors} label="Instructors" loading={loading} /></div>
            </div>

            {/* ===== List page flow: search + table + actions ===== */}
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header border-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">
                            <h4 className="card-title mb-0">Users</h4>
                            <div className="d-flex gap-2">
                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Search name, email or role"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ maxWidth: 260 }}
                                />
                                <button type="button" className="btn btn-gradient text-nowrap" onClick={() => setShowAddUser(true)}>
                                    <i className="fa-solid fa-plus me-2"></i>Add user
                                </button>
                            </div>
                        </div>
                        <div className="card-body pt-0">
                            <DataTable columns={columns} rows={filteredUsers} loading={loading} pageSize={5} />
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== UI kit showcase ===== */}
            <div className="row">
                {/* Buttons + chips */}
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-body">
                            <h4 className="mb-3">Buttons</h4>
                            <div className="d-flex flex-wrap gap-2 mb-4">
                                <button type="button" className="btn btn-gradient">Enroll now</button>
                                <button type="button" className="btn btn-primary">Save</button>
                                <button type="button" className="btn btn-outline-primary">Cancel</button>
                                <a
                                    className="btn btn-whatsapp"
                                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, what is the price of the Graphics Designer course?')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <i className="fa-brands fa-whatsapp me-2"></i>Ask price on WhatsApp
                                </a>
                            </div>

                            <h4 className="mb-3">Status chips</h4>
                            <div className="d-flex flex-wrap gap-2">
                                <StatusChip status="approved" />
                                <StatusChip status="pending" />
                                <StatusChip status="interview" />
                                <StatusChip status="absent" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Attendance control */}
                <div className="col-xl-6">
                    <div className="card">
                        <div className="card-body">
                            <h4 className="mb-3">Attendance control</h4>
                            {users.filter((u) => attendance[u.id]).map((u) => (
                                <div key={u.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                                    <strong>{u.name}</strong>
                                    <AttendanceToggle
                                        value={attendance[u.id]}
                                        onChange={(value) => setAttendance((a) => ({ ...a, [u.id]: value }))}
                                    />
                                </div>
                            ))}
                            {loading && <p className="mb-0">Loading…</p>}
                        </div>
                    </div>
                </div>

                {/* Course card */}
                <div className="col-xl-4 col-md-6">
                    <div className="card card-accent">
                        <div className="card-body">
                            <h4 className="mb-1">Graphics Designer</h4>
                            <p className="mb-3">Photoshop and Illustrator. 3 months · Physical + Online</p>
                            <a
                                className="btn btn-whatsapp btn-sm"
                                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Ask price on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>

                {/* Panels */}
                <div className="col-xl-4 col-md-6">
                    <div className="panel-gradient p-4 mb-4" style={{ minHeight: 150 }}>
                        <h4 className="text-white mb-1">Gradient panel</h4>
                        <p className="text-white mb-0">One gradient moment per screen.</p>
                    </div>
                </div>
                <div className="col-xl-4 col-md-12">
                    <div className="panel-dashed mb-4" style={{ minHeight: 150 }}>Course poster cut-out</div>
                </div>
            </div>

            {/* ===== Form flow: Add user modal (Formik + Yup) ===== */}
            <Modal show={showAddUser} onHide={() => setShowAddUser(false)} centered>
                <Formik initialValues={emptyUser} validationSchema={userSchema} onSubmit={handleCreate}>
                    {({ values, isSubmitting }) => (
                        <Form noValidate>
                            <Modal.Header closeButton>
                                <Modal.Title>Add user</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <p className="text-caption mb-3">
                                    Students, instructors and HR cannot register themselves. Only an admin creates these accounts.
                                </p>
                                <FormField name="name" label="Full name" placeholder="Ayesha Khan" />
                                <FormField name="email" label="Email" type="email" placeholder="student@udevs.company" />
                                <FormField name="role" label="Role" as="select">
                                    <option value="student">Student</option>
                                    <option value="instructor">Instructor</option>
                                    <option value="hr">HR</option>
                                </FormField>
                                {values.role === 'student' && (
                                    <FormField name="course" label="Course" as="select">
                                        <option value="">Choose a course</option>
                                        {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
                                    </FormField>
                                )}
                                <div className="row g-2">
                                    <div className="col-4">
                                        <UploadBox label="Upload photo" file={documents.photo}
                                            onChange={(f) => setDocuments((d) => ({ ...d, photo: f }))} accept="image/*" />
                                    </div>
                                    <div className="col-4">
                                        <UploadBox label="CNIC front" file={documents.cnicFront}
                                            onChange={(f) => setDocuments((d) => ({ ...d, cnicFront: f }))} />
                                    </div>
                                    <div className="col-4">
                                        <UploadBox label="CNIC back" file={documents.cnicBack}
                                            onChange={(f) => setDocuments((d) => ({ ...d, cnicBack: f }))} />
                                    </div>
                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                <button type="button" className="btn btn-outline-primary" onClick={() => setShowAddUser(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                    {isSubmitting ? 'Saving…' : 'Save'}
                                </button>
                            </Modal.Footer>
                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    );
};

export default AdminOverview;
