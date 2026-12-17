import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import { getAdminOverview } from '../../../services/DashboardService';
import { getEnrollmentData, updateEnrollment } from '../../../services/EnrollmentService';
import { ActivityCard, BarChartCard, DataTable, StatCard, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';

/**
 * Admin → Overview (design: "Admin dashboard").
 *
 * REFERENCE PAGE for the team. It shows the expected pattern:
 *  1. Data comes from services (DashboardService, EnrollmentService), never typed into the page.
 *  2. Only shared components (StatCard, BarChartCard, ActivityCard, DataTable, StatusChip):
 *     no page CSS file, no inline styles, no hard-coded colours.
 *  3. Loading, empty and error states are handled.
 *  4. The header is set with usePageHeader; cards sit in a Bootstrap grid (g-3 gaps).
 */

// Stat cards in the order of the design. `key` is the field in DashboardService's `stats`.
const STAT_ITEMS = [
    { key: 'students', label: 'Students' },
    { key: 'instructors', label: 'Instructors' },
    { key: 'courses', label: 'Courses' },
    { key: 'classes', label: 'Classes' },
    { key: 'candidates', label: 'Candidates' },
    { key: 'pending', label: 'Pending' },
];

// "Pending enrollments are the first thing admins see": show pending first, then the latest others.
const REQUESTS_SHOWN = 4;

const AdminOverview = () => {
    const { firstName } = useCurrentUser();

    const [overview, setOverview] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [savingId, setSavingId] = useState(null);

    usePageHeader({ title: `Welcome, ${firstName}` }, [firstName]);

    const loadOverview = useCallback(async () => {
        setLoading(true);
        setLoadError(false);
        try {
            // Both requests run at the same time
            const [overviewData, enrollmentData] = await Promise.all([
                getAdminOverview(),
                getEnrollmentData(),
            ]);
            setOverview(overviewData);
            setEnrollments(enrollmentData.enrollments);
        } catch {
            setLoadError(true);
            toast.error('Could not load the overview');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadOverview();
    }, [loadOverview]);

    const latestRequests = useMemo(
        () => [...enrollments]
            .sort((a, b) => Number(b.status === 'pending') - Number(a.status === 'pending'))
            .slice(0, REQUESTS_SHOWN),
        [enrollments],
    );

    // Same service call as Admin → Enrollments, so both pages stay in sync
    const handleApprove = async (enrollment) => {
        setSavingId(enrollment.id);
        try {
            const updated = await updateEnrollment(enrollment.id, { status: 'approved' });
            setEnrollments((current) => current.map((item) => (item.id === updated.id ? updated : item)));
            setOverview((current) => ({
                ...current,
                stats: { ...current.stats, pending: Math.max(0, current.stats.pending - 1) },
            }));
            toast.success(`${enrollment.student} approved`);
        } catch {
            toast.error('Could not approve the enrollment');
        } finally {
            setSavingId(null);
        }
    };

    const columns = [
        { key: 'student', title: 'Student' },
        { key: 'course', title: 'Course' },
        { key: 'classCode', title: 'Class' },
        { key: 'status', title: 'Status', render: (row) => <StatusChip status={row.status} /> },
        {
            key: 'action',
            title: '',
            render: (row) => row.status === 'pending' && (
                <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={savingId === row.id}
                    onClick={() => handleApprove(row)}
                >
                    {savingId === row.id ? 'Approving…' : 'Approve'}
                </button>
            ),
        },
    ];

    if (loadError) {
        return (
            <div className="card">
                <div className="card-body text-center py-5">
                    <p className="mb-3">The overview could not be loaded. Check your connection and try again.</p>
                    <button type="button" className="btn btn-primary btn-sm" onClick={loadOverview}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Counts */}
            <div className="row g-3 mb-3">
                {STAT_ITEMS.map((item) => (
                    <div key={item.key} className="col-6 col-md-4 col-xl-2">
                        <StatCard value={overview?.stats[item.key]} label={item.label} loading={loading} />
                    </div>
                ))}
            </div>

            {/* Chart and recent activity */}
            <div className="row g-3 mb-3">
                <div className="col-xl-8">
                    <BarChartCard
                        title="Enrollments per month"
                        data={overview?.enrollmentsPerMonth}
                        loading={loading}
                    />
                </div>
                <div className="col-xl-4">
                    <ActivityCard title="Recent activity" items={overview?.recentActivity} loading={loading} />
                </div>
            </div>

            {/* Latest enrollment requests (full list: Admin → Enrollments) */}
            <div className="card mb-0">
                <div className="card-body">
                    <DataTable
                        columns={columns}
                        rows={latestRequests}
                        loading={loading}
                        pageSize={REQUESTS_SHOWN}
                        emptyText="No enrollment requests yet."
                    />
                </div>
            </div>
        </>
    );
};

export default AdminOverview;
