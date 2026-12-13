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
import { getAdminOverview } from '../../../services/DashboardService';
import {
    DataTable,
    StatusChip,
    FilterTabs,
    StatCard,
    InfoCard,
    ProfileCard,
    InfoBand,
    RingCard,
    BarChartCard,
    ActivityCard,
    FormField,
    UploadBox,
    AttendanceToggle,
} from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const ROLE_TABS = [
    { value: 'all', label: 'All' },
    { value: 'student', label: 'Students' },
    { value: 'instructor', label: 'Instructors' },
    { value: 'hr', label: 'HR' },
    { value: 'customer', label: 'Customers' },
];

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
    const [roleTab, setRoleTab] = useState('all');
    const [overview, setOverview] = useState(null);
    const [overviewLoading, setOverviewLoading] = useState(true);

    // ---------- 0. Customise the top header (title, subtitle, action buttons) ----------
    usePageHeader({
        title: 'Welcome, Usama',
        subtitle: '',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={() => setShowAddUser(true)}>
                <i className="fa-solid fa-plus me-1" /> Add user
            </button>
        ),
    });

    // ---------- 1. Load data through the services ----------
    useEffect(() => {
        getUsers()
            .then(setUsers)
            .catch(() => toast.error('Could not load users'))
            .finally(() => setLoading(false));

        getAdminOverview()
            .then(setOverview)
            .catch(() => toast.error('Could not load overview'))
            .finally(() => setOverviewLoading(false));
    }, []);

    // ---------- Derived data (no extra state needed) ----------
    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users
            .filter((u) => roleTab === 'all' || u.role === roleTab)
            .filter((u) => !q || `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q));
    }, [users, search, roleTab]);

    const roleTabs = useMemo(
        () => ROLE_TABS.map((tab) => ({
            ...tab,
            count: tab.value === 'all' ? users.length : users.filter((u) => u.role === tab.value).length,
        })),
        [users]
    );

    const stats = overview?.stats || {};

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
                            <span className="tag-pill">Developer demo</span>
                            <h2 className="mt-2 mb-1">How a page is built</h2>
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

            {/* ===== CARD TYPE 1: Stat cards (all overviews) ===== */}
            <div className="row g-3 mb-4">
                {[
                    ['students', 'Students'],
                    ['instructors', 'Instructors'],
                    ['courses', 'Courses'],
                    ['classes', 'Classes'],
                    ['candidates', 'Candidates'],
                    ['pending', 'Pending'],
                ].map(([key, label]) => (
                    <div key={key} className="col-6 col-md-4 col-xl-2">
                        <StatCard value={stats[key]} label={label} loading={overviewLoading} />
                    </div>
                ))}
            </div>

            {/* ===== CARD TYPES 2 + 3: Bar chart + Activity list (Admin overview) ===== */}
            <div className="row">
                <div className="col-xl-8">
                    <BarChartCard
                        title="Enrollments per month"
                        data={overview?.enrollmentsPerMonth}
                        loading={overviewLoading}
                    />
                </div>
                <div className="col-xl-4">
                    <ActivityCard
                        title="Recent activity"
                        items={overview?.recentActivity}
                        loading={overviewLoading}
                    />
                </div>
            </div>

            {/* ===== CARD TYPE 4: Info band (Instructor / Student overview) ===== */}
            {overview?.todayClass && (
                <InfoBand
                    title={`Today · ${overview.todayClass.code} ${overview.todayClass.course}`}
                    text={`${overview.todayClass.time} · ${overview.todayClass.mode} · ${overview.todayClass.students} students`}
                >
                    <button type="button" className="btn btn-gradient">Mark attendance</button>
                </InfoBand>
            )}

            {/* ===== CARD TYPES 5 + 6: Profile cards + summary card (Admin → Users) ===== */}
            <div className="row">
                {(overview?.admins || []).map((admin) => (
                    <div key={admin.id} className="col-md-6 col-xl-3">
                        <ProfileCard name={admin.name} email={admin.email} />
                    </div>
                ))}
                {overview?.admins && (
                    <div className="col-md-6 col-xl-3">
                        <div className="card">
                            <div className="card-body d-grid" style={{ placeItems: 'center' }}>
                                <span className="chip chip-success">{overview.admins.length} admins · full access</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ===== CARD TYPES 7 + 8: Info cards with accent + Progress ring (Customer / Student overview) ===== */}
            <div className="row">
                <div className="col-md-6 col-xl-3">
                    <InfoCard accent title="My course" text="Full Stack Web Development">
                        <div className="d-flex gap-2">
                            <StatusChip status="approved" />
                            <span className="chip chip-info">Mon Wed Fri</span>
                        </div>
                    </InfoCard>
                </div>
                <div className="col-md-6 col-xl-3">
                    {overview?.attendance && (
                        <RingCard
                            value={overview.attendance.percent}
                            title="Attendance"
                            text={`${overview.attendance.present} present · ${overview.attendance.absent} absent`}
                        />
                    )}
                </div>
                <div className="col-md-6 col-xl-3">
                    <InfoCard accent title="Order a service" text="Web Hosting · Servers · Cloud Servers · VPS · Domains">
                        <button type="button" className="btn btn-primary btn-sm">Browse services</button>
                    </InfoCard>
                </div>
                <div className="col-md-6 col-xl-3">
                    <InfoCard accent title="Need help?" text="Ask the AI Assistant or message us.">
                        <a className="btn btn-whatsapp btn-sm" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
                            WhatsApp 03249351851
                        </a>
                    </InfoCard>
                </div>
            </div>

            {/* ===== List page flow: filter tabs + search + table + actions ===== */}
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header border-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">
                            <div className="d-flex flex-column gap-2">
                                <h3 className="mb-0">Users</h3>
                                {/* CARD TYPE 9: Filter tabs (Admin → Users) */}
                                <FilterTabs tabs={roleTabs} value={roleTab} onChange={setRoleTab} />
                            </div>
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
                            <h3 className="mb-3">Buttons</h3>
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

                            <h3 className="mb-3">Status chips</h3>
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
                            <h3 className="mb-3">Attendance control</h3>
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
                            <h3 className="mb-1">Graphics Designer</h3>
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
                    {/* Size, padding and text placement come from the UI kit */}
                    <div className="panel-gradient mb-4">
                        <span>Gradient panel</span>
                    </div>
                </div>
                <div className="col-xl-4 col-md-12">
                    <div className="panel-dashed mb-4">Course poster cut-out</div>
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
