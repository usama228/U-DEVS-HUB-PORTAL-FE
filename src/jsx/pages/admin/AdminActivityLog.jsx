import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { DataTable } from '../../components/common';

import { getActivityLogs } from '../../../services/ActivityLogService';

import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const AdminActivityLog = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    usePageHeader({
        title: 'Activity log',
    });

    useEffect(() => {
        let isActive = true;

        const loadActivities = async () => {
            setLoading(true);
            setLoadError(false);

            try {
                const data = await getActivityLogs();

                if (isActive) {
                    setActivities(data);
                }
            } catch {
                if (isActive) {
                    setLoadError(true);
                    toast.error('Could not load activity logs');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        loadActivities();

        return () => {
            isActive = false;
        };
    }, [retryCount]);

    const columns = [
        {
            key: 'by',
            title: 'By',
            render: (activity) => (
                <span className="fw-medium">
                    {activity.by}
                </span>
            ),
        },
        {
            key: 'action',
            title: 'Action',
            render: (activity) => (
                <span>{activity.action}</span>
            ),
        },
        {
            key: 'when',
            title: 'When',
            render: (activity) => (
                <span>{activity.when}</span>
            ),
        },
    ];

    return (
        <>
            <div className="card mb-0">
                <div className="card-body">
                    {loadError ? (
                        <div className="text-center py-5">
                            <p className="mb-3">
                                Activity logs could not be loaded.
                            </p>

                            <button
                                type="button"
                                className="btn btn-gradient btn-sm"
                                onClick={() =>
                                    setRetryCount((count) => count + 1)
                                }
                            >
                                Try again
                            </button>
                        </div>
                    ) : (
                        <DataTable
                            columns={columns}
                            rows={activities}
                            loading={loading}
                            pageSize={10}
                            emptyText="No activity found."
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminActivityLog;
