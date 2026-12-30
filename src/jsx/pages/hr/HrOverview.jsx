import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import { getRecruitmentStats } from '../../../constants/recruitment';
import { getHrOverview } from '../../../services/HrDashboardService';
import { ActivityCard, BarChartCard, DataTable, InfoBand, StatCard, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';
import { ROUTES } from '../../routes/paths';

/**
 * HR → Overview  (/hr/overview)
 *
 * The design pack has no HR overview screen, so this follows the Admin and Instructor
 * overviews: stat cards, a "next step" band, chart + recent activity, and a short table.
 * Only recruitment data: HR has no access to enrollments, attendance or services.
 * All numbers come from HrDashboardService (built on RecruitmentService), so they match
 * the Recruitment page.
 */

const formatDate = (value) =>
    value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';

const columns = [
    { key: 'name', title: 'Name' },
    { key: 'position', title: 'Position' },
    { key: 'status', title: 'Stage', render: (row) => <StatusChip status={row.status} /> },
    { key: 'appliedOn', title: 'Applied', render: (row) => formatDate(row.appliedOn) },
];

const HrOverview = () => {
    const { firstName } = useCurrentUser();

    const [overview, setOverview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    usePageHeader({ title: `Welcome, ${firstName}` }, [firstName]);

    const loadOverview = useCallback(async () => {
        setLoading(true);
        setLoadError(false);
        try {
            setOverview(await getHrOverview());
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

    if (loadError) {
        return (
            <div className="card">
                <div className="card-body text-center py-5">
                    <p className="mb-3">The overview could not be loaded. Check your connection and try again.</p>
                    <button type="button" className="btn btn-gradient btn-sm" onClick={loadOverview}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    const boardLink = (
        <Link to={ROUTES.HR_RECRUITMENT} className="btn btn-gradient btn-sm">
            Open board
        </Link>
    );

    return (
        <>
            {/* Same four cards as the Recruitment page */}
            <div className="row g-3 mb-3">
                {(overview?.stats || getRecruitmentStats([])).map((stat) => (
                    <div key={stat.key} className="col-6 col-xl-3">
                        <StatCard value={stat.value} label={stat.label} loading={loading} />
                    </div>
                ))}
            </div>

            {/* What needs HR's attention first */}
            {!loading && (
                <div className="mb-3">
                    {overview?.nextStep ? (
                        <InfoBand title={overview.nextStep.title} text={overview.nextStep.text}>
                            {boardLink}
                        </InfoBand>
                    ) : (
                        <InfoBand title="Pipeline is clear" text="No candidates are waiting. Add one when a new application comes in.">
                            <Link to={ROUTES.HR_RECRUITMENT_ADD} className="btn btn-gradient btn-sm">
                                Add candidate
                            </Link>
                        </InfoBand>
                    )}
                </div>
            )}

            {/* Candidates per stage and recent activity */}
            <div className="row g-3 mb-3">
                <div className="col-xl-8">
                    <BarChartCard title="Candidates per stage" data={overview?.pipeline} loading={loading} showLabels />
                </div>
                <div className="col-xl-4">
                    <ActivityCard title="Recent activity" items={overview?.recentActivity} loading={loading} />
                </div>
            </div>

            {/* Newest candidates (full list: Recruitment) */}
            <div className="card mb-0">
                <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                        <h3 className="mb-0">Recent candidates</h3>
                        <Link to={ROUTES.HR_RECRUITMENT} className="btn btn-outline-primary btn-sm">
                            View board
                        </Link>
                    </div>
                    <DataTable
                        columns={columns}
                        rows={overview?.recentCandidates || []}
                        loading={loading}
                        pageSize={5}
                        emptyText="No candidates yet."
                    />
                </div>
            </div>
        </>
    );
};

export default HrOverview;
