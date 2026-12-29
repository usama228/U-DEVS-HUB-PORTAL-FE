import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import { getInstructorOverview } from '../../../services/InstructorDashboardService';
import { DataTable, InfoBand, StatCard } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';
import { ROUTES } from '../../routes/paths';

const STAT_ITEMS = [
    { key: 'myClasses', label: 'My classes' },
    { key: 'students', label: 'Students' },
    { key: 'todayClasses', label: 'Today' },
    { key: 'avgAttendance', label: 'Avg attendance' },
];

const InstructorOverview = () => {
    const { name, firstName } = useCurrentUser();

    const [overview, setOverview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    usePageHeader({ title: `Hi, ${firstName}` }, [firstName]);

    const loadOverview = useCallback(async () => {
        setLoading(true);
        setLoadError(false);

        try {
            const data = await getInstructorOverview(name);
            setOverview(data);
        } catch {
            setLoadError(true);
            toast.error('Could not load instructor overview');
        } finally {
            setLoading(false);
        }
    }, [name]);

    useEffect(() => {
        loadOverview();
    }, [loadOverview]);

    const classColumns = [
        {
            key: 'classCode',
            title: 'Class',
        },
        {
            key: 'days',
            title: 'Days',
            render: (row) => row.days.join(' '),
        },
        {
            key: 'time',
            title: 'Time',
        },
        {
            key: 'students',
            title: 'Students',
            render: () => '—',
        },
    ];

    if (loadError) {
        return (
            <div className="card">
                <div className="card-body text-center py-5">
                    <p className="mb-3">
                        Instructor overview could not be loaded.
                        Please try again.
                    </p>

                    <button
                        type="button"
                        className="btn btn-gradient btn-sm"
                        onClick={loadOverview}
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="row g-3 mb-3">
                {STAT_ITEMS.map((item) => (
                    <div
                        key={item.key}
                        className="col-6 col-xl-3"
                    >
                        <StatCard
                            value={overview?.stats?.[item.key]}
                            label={item.label}
                            loading={loading}
                        />
                    </div>
                ))}
            </div>

            {loading ? (
                <div className="info-band mb-3">
                    <div className="placeholder-glow">
                        <span className="placeholder col-5" />
                        <br />
                        <span className="placeholder col-7 mt-2" />
                    </div>
                </div>
            ) : overview?.todayClass ? (
                <div className="mb-3">
                    <InfoBand
                        title={`Today · ${overview.todayClass.classCode} ${overview.todayClass.className}`}
                        text={`${overview.todayClass.time}${overview.todayClass.mode ? ` · ${overview.todayClass.mode}` : ''}`}
                    >
                        <Link
                            className="btn btn-gradient px-4 py-2"
                            to={ROUTES.INSTRUCTOR_ATTENDANCE}
                        >
                            Mark attendance
                        </Link>
                    </InfoBand>
                </div>
            ) : (
                <div className="mb-3">
                    <InfoBand
                        title="Today's class"
                        text="No class scheduled for today."
                    />
                </div>
            )}

            <div className="card mb-0">
                <div className="card-body p-3">
                    <DataTable
                        columns={classColumns}
                        rows={overview?.classes || []}
                        loading={loading}
                        pageSize={5}
                        emptyText="No classes assigned yet."
                    />
                </div>
            </div>
        </>
    );
};

export default InstructorOverview;
