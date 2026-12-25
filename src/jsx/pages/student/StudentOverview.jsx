import { useEffect, useMemo, useState } from 'react';
import { InfoBand, InfoCard, RingCard, DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';
import { WHATSAPP_DISPLAY, whatsappLink } from '../../../constants/contact';
import { getStudentOverview } from '../../../services/StudentService';

const StudentOverview = () => {
    const { firstName } = useCurrentUser();
    usePageHeader({ title: firstName ? `Hi, ${firstName}` : 'Hi' }, [firstName]);

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;
        getStudentOverview()
            .then((result) => {
                if (!ignore) setData(result);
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

    // Attendance % is worked out from the counts
    const attendancePercent = useMemo(() => {
        if (!data) return 0;
        const { present, late, absent } = data.attendance;
        const total = present + late + absent;
        return total ? Math.round((present / total) * 100) : 0;
    }, [data]);

    const columns = [
        { key: 'date', title: 'Date' },
        { key: 'class', title: 'Class' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
    ];

    if (error) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-danger">Could not load your dashboard. Please try again.</p>
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={handleRetry}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    if (loading || !data) {
        return (
            <div className="card">
                <div className="card-body">
                    <p className="text-caption mb-0">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    const { nextClass, course, attendance, records } = data;

    return (
        <>
            <div className="mb-4">
                <InfoBand
                    title={`Next class · ${nextClass.when}`}
                    text={`${nextClass.course} · ${nextClass.batch} · ${nextClass.mode}`}
                >
                    {nextClass.joinUrl ? (
                        <a className="btn btn-gradient" href={nextClass.joinUrl} target="_blank" rel="noreferrer">
                            Join class
                        </a>
                    ) : (
                        <button type="button" className="btn btn-gradient" disabled>
                            Join class
                        </button>
                    )}
                </InfoBand>
            </div>

            <div className="row">
                <div className="col-lg-4 mb-4">
                    <InfoCard accent title="My course" text={course.name}>
                        <div className="d-flex gap-2">
                            <StatusChip status={course.status} />
                            <span className="chip chip-info">{course.days}</span>
                        </div>
                    </InfoCard>
                </div>
                <div className="col-lg-4 mb-4">
                    <RingCard
                        value={attendancePercent}
                        title="Attendance"
                        text={`${attendance.present} present · ${attendance.absent} absent`}
                    />
                </div>
                <div className="col-lg-4 mb-4">
                    <InfoCard title="Need help?" text="Ask about fees or timings.">
                        <a className="btn btn-whatsapp btn-sm" href={whatsappLink()} target="_blank" rel="noreferrer">
                            <i className="fa-brands fa-whatsapp me-2"></i>WhatsApp {WHATSAPP_DISPLAY}
                        </a>
                    </InfoCard>
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <DataTable columns={columns} rows={records} emptyText="No attendance yet." />
                </div>
            </div>
        </>
    );
};

export default StudentOverview;