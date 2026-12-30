import { useEffect, useMemo, useState } from 'react';
import { DataTable, RoleChip, StatCard, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { getStudentAttendance } from '../../../services/StudentService';

const columns = [
    { key: 'date', title: 'Date' },
    { key: 'class', title: 'Class' },
    { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
];

const StudentAttendance = () => {
    usePageHeader({ actions: <RoleChip role="student" /> }, []);

    const [attendance, setAttendance] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;
        getStudentAttendance()
            .then((result) => {
                if (!ignore) setAttendance(result);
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

    const attendancePercent = useMemo(() => {
        if (!attendance) return 0;
        const { present, late, absent } = attendance.attendance;
        const total = present + late + absent;
        return total ? Math.round((present / total) * 100) : 0;
    }, [attendance]);

    const handleRetry = () => {
        setError(null);
        setLoading(true);
        setAttempt((value) => value + 1);
    };

    if (error) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-danger">Could not load your attendance. Please try again.</p>
                    <button type="button" className="btn btn-gradient btn-sm" onClick={handleRetry}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    if (loading || !attendance) {
        return (
            <div className="card">
                <div className="card-body">
                    <p className="text-caption mb-0">Loading your attendance...</p>
                </div>
            </div>
        );
    }

    const { present, late, absent } = attendance.attendance;

    return (
        <div className="student-attendance">
            <div className="row student-attendance__overview">
                <div className="col-lg-6 mb-3">
                    <section className="card student-attendance__calendar-card" aria-label="Monthly attendance">
                        <div
                            className="ring student-attendance__ring"
                            style={{ '--ring-value': `${attendancePercent}%` }}
                            role="img"
                            aria-label={`Attendance: ${attendancePercent}%`}
                        >
                            <span className="ring-inner">{attendancePercent}%</span>
                        </div>
                        <div className="student-attendance__calendar" aria-label="Daily attendance marks">
                            {attendance.calendar.map(({ day, status }) => (
                                <span
                                    className={`student-attendance__day is-${status}`}
                                    key={day}
                                    aria-label={`${day}: ${status}`}
                                >
                                    {day}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="col-lg-6 mb-3">
                    <div className="student-attendance__summary">
                        <StatCard value={present} label="Present" />
                        <StatCard value={late} label="Late" />
                        <StatCard value={absent} label="Absent" />
                    </div>
                    <p className="student-attendance__legend">
                        Green present · Amber late · Coral absent
                    </p>
                </div>
            </div>

            <section className="card student-attendance__records" aria-label="Recent attendance">
                <div className="card-body">
                    <DataTable columns={columns} rows={attendance.records} emptyText="No attendance records yet." />
                </div>
            </section>
        </div>
    );
};

export default StudentAttendance;
