import { Link } from 'react-router-dom';
import { DataTable } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

// Static data until the API is ready (matches the design)
const ENROLLMENTS = [
    { id: 1, course: 'Full Stack Web Development', className: 'FS-01', status: 'approved' },
    { id: 2, course: 'Graphics Designer', className: '', status: 'pending' },
];

const STATUS_CHIP = {
    approved: 'chip chip-success',
    pending: 'chip chip-warning',
    rejected: 'chip chip-danger',
};

const StudentEnrollments = () => {
    usePageHeader({
        title: 'My enrollments',
        actions: (
            <Link to={ROUTES.STUDENT_COURSES} className="btn btn-gradient btn-sm">
                Enroll in a course
            </Link>
        ),
    });

    const columns = [
        { key: 'course', title: 'Course' },
        {
            key: 'className',
            title: 'Class',
            render: (row) => row.className || <span className="text-muted">Not assigned yet</span>,
        },
        {
            key: 'status',
            title: 'Status',
            render: (row) => <span className={STATUS_CHIP[row.status]}>{row.status}</span>,
        },
    ];

    return (
        <div className="card">
            <div className="card-body">
                <div className="table-responsive">
                    <DataTable
                        columns={columns}
                        rows={ENROLLMENTS}
                        pageSize={10}
                        emptyText="You have not enrolled in any course yet."
                    />
                </div>
            </div>
        </div>
    );
};

export default StudentEnrollments;