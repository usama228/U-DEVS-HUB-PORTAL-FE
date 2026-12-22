
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { getInstructorClasses } from '../../../services/InstructorClassesService';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const InstructorMyClasses = () => {
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    usePageHeader({
        title: 'My classes',
        subtitle: 'View your weekly class schedule',
    });

    const loadClasses = useCallback(async () => {
        setLoading(true);
        setError(false);

        try {
            const data = await getInstructorClasses();
            setSchedule(data);
        } catch {
            setError(true);
            toast.error('Could not load your classes');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadClasses();
    }, [loadClasses]);

    return (
        <div className="row">
            <div className="col-12">
                <div className="card">
                    <div className="card-body p-2 p-md-3">

                        {loading ? (
                            <div className="text-center py-5">
                                <div
                                    className="spinner-border text-primary"
                                    role="status"
                                >
                                    <span className="visually-hidden">
                                        Loading...
                                    </span>
                                </div>
                                <p className="text-muted mt-2 mb-0">
                                    Loading class schedule...
                                </p>
                            </div>
                        ) : error ? (
                            <div className="text-center py-5">
                                <p className="mb-3">
                                    Classes could not be loaded. Please try again.
                                </p>

                                <button
                                    type="button"
                                    className="btn btn-gradient btn-sm"
                                    onClick={loadClasses}
                                >
                                    Try again
                                </button>
                            </div>
                        ) : schedule.length === 0 ? (
                            <div className="text-center py-5">
                                <p className="text-muted mb-0">
                                    No classes assigned yet.
                                </p>
                            </div>
                        ) : (
                            <div className="instructor-schedule-wrapper">
                                <div className="table-responsive">
                                    <table className="table instructor-schedule-table mb-0">
                                        <thead>
                                            <tr>
                                                <th className="schedule-time-heading"></th>

                                                {DAYS.map((day) => (
                                                    <th
                                                        key={day}
                                                        className="schedule-day-heading"
                                                    >
                                                        {day}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {schedule.map((slot) => (
                                                <tr key={slot.time}>
                                                    <th className="schedule-time">
                                                        {slot.time}
                                                    </th>

                                                    {DAYS.map((day) => {
                                                        const classItem =
                                                            slot.classes?.[day];

                                                        return (
                                                            <td
                                                                key={day}
                                                                className="schedule-cell"
                                                            >
                                                                {classItem && (
                                                                    <div
                                                                        className={`schedule-class-chip bg-${classItem.color}`}
                                                                    >
                                                                        {classItem.name}
                                                                    </div>
                                                                )}
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorMyClasses;
