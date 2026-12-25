import { useEffect, useMemo, useState } from 'react';
import { InfoBand } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { getClassTimings } from '../../../services/StudentService';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Block colour by batch prefix (the classes are defined in the SCSS, see the note below)
const pillClass = (batch) => {
    if (batch.startsWith('GD')) return 'class-pill class-pill-ocean';
    if (batch.startsWith('EC')) return 'class-pill class-pill-cyan';
    if (batch.startsWith('AI')) return 'class-pill class-pill-navy';
    return 'class-pill class-pill-green';
};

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

    // One row per time slot, one column per day, built from the class list
    const slots = useMemo(() => {
        if (!data) return [];
        const map = {};
        data.classes.forEach((c) => {
            if (!map[c.time]) map[c.time] = { time: c.time, start: c.start, cells: {} };
            c.days.forEach((day) => {
                map[c.time].cells[day] = [...(map[c.time].cells[day] || []), c.batch];
            });
        });
        return Object.values(map).sort((a, b) => a.start - b.start);
    }, [data]);

    if (error) {
        return <p className="text-danger">Could not load class timings. Please try again.</p>;
    }

    if (loading || !data) {
        return <p className="text-caption">Loading...</p>;
    }

    const my = data.myClass;

    return (
        <>
            <div className="card mb-4">
                <div className="card-body">
                    {slots.length === 0 ? (
                        <p className="text-caption mb-0">No classes scheduled yet.</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="table align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th></th>
                                        {DAYS.map((day) => (
                                            <th key={day}>{day}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {slots.map((slot) => (
                                        <tr key={slot.time}>
                                            <td className="text-nowrap">
                                                <strong>{slot.time}</strong>
                                            </td>
                                            {DAYS.map((day) => (
                                                <td key={day}>
                                                    {(slot.cells[day] || []).map((batch) => (
                                                        <span key={batch} className={pillClass(batch)}>
                                                            {batch}
                                                        </span>
                                                    ))}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {my && (
                <InfoBand
                    title={`${my.batch} · ${my.instructor}`}
                    text={`${my.days} · ${my.time} · ${my.starts}`}
                >
                    <strong>{my.mode}</strong>
                </InfoBand>
            )}
        </>
    );
};

export default StudentClassTimings;