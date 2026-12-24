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
    }, []);

    if (error) {
        return <p className="text-danger">Could not load class timings. Please try again.</p>;
    }

    if (loading || !data) {
        return <p className="text-caption">Loading...</p>;
    }

    const my = data.classes.find((item) => item.code === data.myClassCode);

    return (
        <>
            <div className="card mb-4">
                <div className="card-body">
                    <Timetable classes={data.classes} />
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