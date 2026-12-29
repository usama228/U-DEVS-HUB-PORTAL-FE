import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { getInstructorClasses } from '../../../services/InstructorClassesService';
import { Timetable } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';

const InstructorClasses = () => {
    const { name } = useCurrentUser();
    const [classes, setClasses] = useState([]);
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
            const data = await getInstructorClasses(name);
            setClasses(data);
        } catch {
            setError(true);
            toast.error('Could not load your classes');
        } finally {
            setLoading(false);
        }
    }, [name]);

    useEffect(() => {
        loadClasses();
    }, [loadClasses]);

    return (
        <div className="row">
            <div className="col-12">
                <div className="card">
                    <div className="card-body p-2 p-md-3">
                        {error ? (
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
                        ) : (
                            <Timetable
                                classes={classes}
                                loading={loading}
                                emptyText="No classes assigned yet."
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorClasses;
