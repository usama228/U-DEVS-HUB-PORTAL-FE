import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { InfoBand, InfoCard, RingCard, DataTable, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { getStudentOverview } from '../../../services/StudentService';

// TODO: use the same selector the header uses for the logged-in user
const selectCurrentUser = (state) => state.auth?.user;

const StudentOverview = () => {
    const user = useSelector(selectCurrentUser);
    const firstName = (user?.name || user?.fullName || '').split(' ')[0];
    usePageHeader({ title: firstName ? `Hi, ${firstName}` : 'Hi' }, [firstName]);

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
    }, []);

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
        return <p className="text-danger">Could not load your dashboard. Please try again.</p>;
    }

    if (loading || !data) {
        return <p className="text-caption">Loading...</p>;
    }

    const { nextClass, course, attendance, records } = data;

    return (
        <>
            <div className="mb-4">
                <InfoBand
                    title={`Next class · ${nextClass.when}`}
                    text={`${nextClass.course} · ${nextClass.batch} · ${nextClass.mode}`}
                >
                    <button type="button" className="btn btn-gradient">
                        Join class
                    </button>
                </InfoBand>
            </div>

            <div className="row">
                <div className="col-lg-4 mb-4">
                    <InfoCard title="My course" text={course.name}>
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
                        <a
                            className="btn btn-whatsapp btn-sm"
                            href="https://wa.me/923249351851"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="fa-brands fa-whatsapp me-2"></i>WhatsApp 03249351851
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