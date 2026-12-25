import { useEffect, useState } from 'react';
import { InfoBand, Timetable } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { getClassTimings } from '../../../services/StudentService';
import { formatTimeRange } from '../../../constants/schedule';

const formatDate = (value) =>
    value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';

const StudentClassTimings = () => {
    usePageHeader({ title: 'Class timings' });

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;
        getClassTimings()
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

    if (error) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-danger">Could not load class timings. Please try again.</p>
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
                    <p className="text-caption mb-0">Loading class timings...</p>
                </div>
            </div>
        );
    }

    const my = data.classes.find((item) => item.code === data.myClassCode);

    return (
        <>
            <div className="card mb-4">
                <div className="card-body">
                    <Timetable classes={data.classes} block timeHeader="" />
                </div>
            </div>

            {my && (
                <InfoBand
                    title={`${my.code} · ${my.instructor}`}
                    text={`${my.days.join(' ')} · ${formatTimeRange(my.startTime, my.endTime)} · Starts ${formatDate(my.startDate)}`}
                >
                    <strong>{my.mode}</strong>
                </InfoBand>
            )}
        </>
    );
};

export default StudentClassTimings;