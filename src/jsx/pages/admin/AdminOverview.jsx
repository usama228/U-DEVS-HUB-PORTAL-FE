import { useState } from 'react';

import { BarChartCard, DataTable, StatCard, StatusChip } from '../../components/common';

// Static data until the API is ready (matches the design)
const STATS = [
    { value: 128, label: 'Students' },
    { value: 9, label: 'Instructors' },
    { value: 4, label: 'Courses' },
    { value: 12, label: 'Classes' },
    { value: 23, label: 'Candidates' },
    { value: 14, label: 'Pending' },
];

const ENROLLMENTS = [
    { label: 'Jun', value: 50 },
    { label: 'Jul', value: 60 },
    { label: 'Aug', value: 50 },
    { label: 'Sep', value: 74 },
    { label: 'Oct', value: 64 },
    { label: 'Nov', value: 90},
    { label: 'Dec', value: 100 },
];

const ACTIVITY = [
    { id: 1, text: 'HR added candidate Sana R.' },
    { id: 2, text: 'Hamza moved to Interview' },
    { id: 3, text: 'Class FS-01 created' },
    { id: 4, text: 'Ayesha enrolled in Full Stack' },
];

const INITIAL_STUDENTS = [
    { id: 1, name: 'Ayesha Khan', course: 'Full Stack', cls: 'FS-01', status: 'pending' },
    { id: 2, name: 'Ali Raza', course: 'Graphics Designer', cls: 'GD-02', status: 'pending' },
    { id: 3, name: 'Hira Noor', course: 'Ecommerce', cls: 'EC-01', status: 'approved' },
    { id: 4, name: 'Zain Ahmed', course: 'AI Content', cls: 'AI-01', status: 'approved' },
];

const AdminOverview = () => {
    const [students, setStudents] = useState(INITIAL_STUDENTS);

    const approve = (id) => {
        setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status: 'approved' } : s)));
    };

    const columns = [
        { key: 'name', title: 'Student' },
        { key: 'course', title: 'Course' },
        { key: 'cls', title: 'Class' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (row) =>
                row.status === 'pending' && (
                    <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => approve(row.id)}
                    >
                        Approve
                    </button>
                ),
        },
    ];

    return (
        <>
            {/* Statistics */}
            <div className="row">
                {STATS.map((s) => (
                    <div className="col-xl-2 col-md-4 col-6 mb-4" key={s.label}>
                        <StatCard value={s.value} label={s.label} />
                    </div>
                ))}
            </div>

            {/* Chart and recent activity */}
            <div className="row">
                <div className="col-lg-8 mb-2">
                    <BarChartCard title="Enrollments per month" data={ENROLLMENTS} height={320} />
                </div>
                <div className="col-lg-4 mb-2">
                    <div className="card h-100">
                        <div className="card-body">
                            <h3 className="mb-3">Recent activity</h3>
                            <ul className="list-unstyled mb-0">
                                {ACTIVITY.map((item) => (
                                    <li key={item.id} className="mb-3">
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Students table */}
            <div className="card">
                <div className="card-body">
                    <h3 className="mb-3">Students</h3>
                    <DataTable
                        columns={columns}
                        rows={students}
                        pageSize={5}
                        emptyText="No students yet."
                    />
                </div>
            </div>
        </>
    );
};

export default AdminOverview;
