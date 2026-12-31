import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { whatsappLink } from '../../../constants/contact';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { useCurrentUser } from '../../layouts/nav/useCurrentUser';
import { getPublicCourses } from '../../../services/CourseService';
import { createEnrollment } from '../../../services/EnrollmentService';

const StudentCourses = () => {
    usePageHeader({ title: 'Courses' });

    const { name } = useCurrentUser();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const [enrollingId, setEnrollingId] = useState(null);

    useEffect(() => {
        let ignore = false;
        getPublicCourses()
            .then((result) => {
                if (!ignore) setCourses(result);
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

    const handleEnroll = async (course) => {
        setEnrollingId(course.id);
        try {
            // Goes to the shared EnrollmentService, so Admin -> Enrollments sees the request
            await createEnrollment({ student: name, phone: '', course: course.name, classCode: '' });
            toast.success(`Enrollment request sent for ${course.name}`);
        } catch (err) {
            toast.error('Could not send your request. Please try again.');
        } finally {
            setEnrollingId(null);
        }
    };

    if (error) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-danger">Could not load courses. Please try again.</p>
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={handleRetry}>
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="card">
                <div className="card-body">
                    <p className="text-caption mb-0">Loading courses...</p>
                </div>
            </div>
        );
    }

    if (courses.length === 0) {
        return (
            <div className="card">
                <div className="card-body text-center">
                    <p className="text-caption mb-0">No courses available yet.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="row">
            {courses.map((course) => (
                <div key={course.id} className="col-xl-3 col-md-6 mb-4">
                    <div className="card card-accent h-100">
                        <div className="card-body">
                            {/* CHECK: copy this banner element from AdminCourses.jsx so it matches exactly */}
                            <div className="card-media mb-3"></div>
                            <h3>{course.name}</h3>
                            <p className="text-caption">{course.description}</p>
                            <button
                                type="button"
                                className="btn btn-gradient btn-sm w-100 mb-2"
                                disabled={enrollingId === course.id}
                                onClick={() => handleEnroll(course)}
                            >
                                Enroll
                            </button>
                            <a
                                className="btn btn-whatsapp btn-sm w-100"
                                href={whatsappLink(`Hi, what is the price of ${course.name}?`)}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Ask price on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StudentCourses;