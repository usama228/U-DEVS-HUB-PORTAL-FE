import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';
import { ROUTES } from '../../routes/paths';
import { getEnrollmentData } from '../../../services/EnrollmentService';

const StudentEnrollments = () => {
    usePageHeader({
        title: 'My enrollments',
        actions: (
            <Link to={ROUTES.STUDENT_COURSES} className="btn btn-gradient btn-sm">
                Enroll in a course
            </Link>
        ),
    });

    const { name } = useCurrentUser();
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;
        getEnrollmentData()
            .then((result) => {
                if (!ignore) setEnrollments(result.enrollments);
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [attempt]);

    const handleRetry = () => {
        setError(null);
        setLoading(true);
        setAttempt((n) => n + 1);
    };

    // Only this student's rows (the real API will return just these)
    const myEnrollments = useMemo(
        () => enrollments.filter((item) => item.student === name),
        [enrollments, name]
    );

    const columns = [
        { key: 'course', title: 'Course' },
        {
            key: 'classCode',
            title: 'Class',
            render: (row) => row.classCode || <span className="text-caption">Not assigned yet</span>,
        },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
    ];

    if (error) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-danger">Could not load your enrollments. Please try again.</p>
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={handleRetry}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-body">
                <DataTable
                    columns={columns}
                    rows={myEnrollments}
                    loading={loading}
                    pageSize={10}
                    emptyText="You have not enrolled in any course yet."
                />
            </div>
        </div>
    );
};

export default StudentEnrollments;