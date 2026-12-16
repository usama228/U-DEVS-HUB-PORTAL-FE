import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import {
    StatCard,
    BarChartCard,
    DataTable,
    StatusChip,
} from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

// Static data until the API is ready (matches the design)
const STATS = [
    { id: 'students', value: 128, label: 'Students' },
    { id: 'instructors', value: 9, label: 'Instructors' },
    { id: 'courses', value: 4, label: 'Courses' },
    { id: 'classes', value: 12, label: 'Classes' },
    { id: 'candidates', value: 23, label: 'Candidates' },
    { id: 'pending', value: 14, label: 'Pending' },
];

const ENROLLMENTS_PER_MONTH = [
    { label: 'Jun', value: 12 },
    { label: 'Jul', value: 17 },
    { label: 'Aug', value: 14 },
    { label: 'Sep', value: 22 },
    { label: 'Oct', value: 20 },
    { label: 'Nov', value: 27 },
    { label: 'Dec', value: 31 },
];

const RECENT_ACTIVITY = [
    { id: 1, text: 'HR added candidate Sana R.' },
    { id: 2, text: 'Hamza moved to Interview' },
    { id: 3, text: 'Class FS-01 created' },
    { id: 4, text: 'Ayesha enrolled in Full Stack' },
];

const ENROLLMENTS = [
    { id: 1, student: 'Ayesha Khan', course: 'Full Stack', classCode: 'FS-01', status: 'pending' },
    { id: 2, student: 'Ali Raza', course: 'Graphics Designer', classCode: 'GD-02', status: 'pending' },
    { id: 3, student: 'Hira Noor', course: 'Ecommerce', classCode: 'EC-01', status: 'approved' },
    { id: 4, student: 'Zain Ahmed', course: 'AI Content', classCode: 'AI-01', status: 'approved' },
];

const AdminOverview = () => {
    const navigate = useNavigate();
    const [enrollments, setEnrollments] = useState(ENROLLMENTS);

    // Later: replace these with values from the store (selectors)
    const loading = false;
    const error = null;

    usePageHeader({
        title: 'Admin overview',
        actions: (
            <button
                type="button"
                className="btn btn-gradient btn-sm"
                onClick={() => navigate(ROUTES.ADMIN_ADD_USER)}
            >
                <i className="fa-solid fa-plus me-2"></i>Add user
            </button>
        ),
    });

    const handleApprove = async (row) => {
        const result = await Swal.fire({
            title: `Approve ${row.student}?`,
            text: `${row.course} · ${row.classCode}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Approve',
        });
        if (!result.isConfirmed) return;

        // Later: call the service here instead of updating local state
        setEnrollments((prev) =>
            prev.map((item) => (item.id === row.id ? { ...item, status: 'approved' } : item))
        );
        toast.success('Enrollment approved');
    };

    const columns = [
        { key: 'student', title: 'Student' },
        { key: 'course', title: 'Course' },
        { key: 'classCode', title: 'Class' },
        {
            key: 'status',
            title: 'Status',
            render: (row) => <StatusChip status={row.status} />,
        },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (row) =>
                row.status === 'pending' ? (
                    <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleApprove(row)}
                    >
                        Approve
                    </button>
                ) : null,
        },
    ];

    return (
        <>
            {error && (
                <p className="text-danger">Could not load the overview. Please try again.</p>
            )}

            {/* Stat cards */}
            <div className="row">
                {STATS.map((stat) => (
                    <div key={stat.id} className="col-xl-2 col-md-4 col-6 mb-4">
                        <StatCard value={stat.value} label={stat.label} loading={loading} />
                    </div>
                ))}
            </div>

            {/* Chart + recent activity */}
            <div className="row">
                <div className="col-xl-8">
                    <BarChartCard
                        title="Enrollments per month"
                        data={ENROLLMENTS_PER_MONTH}
                        loading={loading}
                    />
                </div>
                <div className="col-xl-4 d-flex flex-column">
                    <div className="card flex-grow-1">
                        <div className="card-body">
                            <h3 className="mb-3">Recent activity</h3>
                            {RECENT_ACTIVITY.map((item) => (
                                <p key={item.id} className="mb-2">{item.text}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Enrollments table */}
            <div className="card">
                <div className="card-body">
                    <DataTable
                        columns={columns}
                        rows={enrollments}
                        loading={loading}
                        pageSize={10}
                        emptyText="No enrollments yet."
                    />
                </div>
            </div>
        </>
    );
};

export default AdminOverview;