import { useCallback, useEffect, useMemo, useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Modal } from 'react-bootstrap';
import { toast } from 'react-toastify';

import {
    createEnrollment,
    getEnrollmentData,
    updateEnrollment,
} from '../../../services/EnrollmentService';
import { getCourses } from '../../../services/CourseService';
import { getClasses } from '../../../services/ClassService';
import { Avatar, DataTable, FilterTabs, FormField, StatusChip } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const ENROLLMENT_FORM_INITIAL_VALUES = {
    student: '',
    phone: '',
    course: '',
    classCode: '',
};

const enrollmentSchema = Yup.object({
    student: Yup.string().trim().required('Student name is required'),
    phone: Yup.string().trim().required('Phone number is required'),
    course: Yup.string().required('Choose a course'),
    classCode: Yup.string().required('Choose a class'),
});

const AdminEnrollments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [counts, setCounts] = useState({ all: 0, pending: 0, approved: 0, rejected: 0 });
    const [statusFilter, setStatusFilter] = useState('pending');
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [savingId, setSavingId] = useState(null);
    const [showEnrollModal, setShowEnrollModal] = useState(false);
    const [courses, setCourses] = useState([]);
    const [classes, setClasses] = useState([]);

    const loadEnrollments = useCallback(async () => {
        setLoading(true);
        setLoadError(false);
        try {
            // Course and class lists come from their services, not from this page
            const [data, courseList, classList] = await Promise.all([getEnrollmentData(), getCourses(), getClasses()]);
            setEnrollments(data.enrollments);
            setCounts(data.counts);
            setCourses(courseList);
            setClasses(classList);
        } catch {
            setLoadError(true);
            toast.error('Could not load enrollments');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadEnrollments();
    }, [loadEnrollments]);

    usePageHeader({
        title: 'Enrollments',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={() => setShowEnrollModal(true)}>
                Enroll student
            </button>
        ),
    });

    const tabs = useMemo(
        () => [
            { value: 'all', label: 'All', count: counts.all },
            { value: 'pending', label: 'Pending', count: counts.pending },
            { value: 'approved', label: 'Approved', count: counts.approved },
            { value: 'rejected', label: 'Rejected', count: counts.rejected },
        ],
        [counts],
    );

    const visibleEnrollments = useMemo(
        () => statusFilter === 'all'
            ? enrollments
            : enrollments.filter((enrollment) => enrollment.status === statusFilter),
        [enrollments, statusFilter],
    );

    // Only classes that belong to the chosen course
    const classesFor = (course) => classes.filter((item) => item.course === course);

    const changeEnrollment = async (enrollment, changes) => {
        setSavingId(enrollment.id);
        try {
            const updated = await updateEnrollment(enrollment.id, changes);
            setEnrollments((current) => current.map((item) => item.id === updated.id ? updated : item));
            if (changes.status && changes.status !== enrollment.status) {
                setCounts((current) => ({
                    ...current,
                    [enrollment.status]: current[enrollment.status] - 1,
                    [changes.status]: current[changes.status] + 1,
                }));
                toast.success(`${enrollment.student} ${changes.status}`);
            } else {
                toast.success('Class assignment updated');
            }
        } catch {
            toast.error('Could not update enrollment');
        } finally {
            setSavingId(null);
        }
    };

    const columns = [
        {
            key: 'student',
            title: 'Student',
            render: (enrollment) => (
                <div className="d-flex align-items-center gap-2">
                    <Avatar name={enrollment.student} size="sm" />
                    <strong>{enrollment.student}</strong>
                </div>
            ),
        },
        { key: 'phone', title: 'Phone' },
        { key: 'course', title: 'Course' },
        {
            key: 'classCode',
            title: 'Assign class',
            render: (enrollment) => (
                <select
                    className="form-select form-select-sm"
                    aria-label={`Assign class to ${enrollment.student}`}
                    value={enrollment.classCode}
                    disabled={savingId === enrollment.id}
                    onChange={(event) => changeEnrollment(enrollment, { classCode: event.target.value })}
                >
                    {classesFor(enrollment.course).map((item) => (
                        <option key={item.id} value={item.code}>{item.code}</option>
                    ))}
                </select>
            ),
        },
        {
            key: 'status',
            title: 'Status',
            render: (enrollment) => <StatusChip status={enrollment.status} />,
        },
        {
            key: 'actions',
            title: 'Action',
            render: (enrollment) => enrollment.status === 'pending' ? (
                <div className="d-flex flex-wrap gap-1">
                    <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={savingId === enrollment.id}
                        onClick={() => changeEnrollment(enrollment, { status: 'approved' })}
                    >
                        Approve
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                        disabled={savingId === enrollment.id}
                        onClick={() => changeEnrollment(enrollment, { status: 'rejected' })}
                    >
                        Reject
                    </button>
                </div>
            ) : null,
        },
    ];

    return (
        <>
            <div className="row">
                <div className="col-12">
                    <div className="mb-3">
                        <FilterTabs tabs={tabs} value={statusFilter} onChange={setStatusFilter} />
                    </div>
                    <div className="card border rounded-4">
                        <div className="card-body p-2">
                            {loadError ? (
                                <div className="text-center py-4">
                                    <p className="mb-3">Enrollments could not be loaded. Check your connection and try again.</p>
                                    <button type="button" className="btn btn-primary btn-sm" onClick={loadEnrollments}>
                                        Try again
                                    </button>
                                </div>
                            ) : (
                                <DataTable
                                    columns={columns}
                                    rows={visibleEnrollments}
                                    loading={loading}
                                    pageSize={10}
                                    emptyText={`No ${statusFilter === 'all' ? '' : `${statusFilter} `}enrollments found.`}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={showEnrollModal} onHide={() => setShowEnrollModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Enroll student</Modal.Title>
                </Modal.Header>
                <Formik
                    initialValues={ENROLLMENT_FORM_INITIAL_VALUES}
                    validationSchema={enrollmentSchema}
                    onSubmit={async (values, { resetForm, setSubmitting, setFieldError }) => {
                        // The course may have changed after a class was picked
                        if (!classesFor(values.course).some((item) => item.code === values.classCode)) {
                            setFieldError('classCode', 'Choose a class for this course');
                            setSubmitting(false);
                            return;
                        }
                        try {
                            const created = await createEnrollment(values);
                            setEnrollments((current) => [created, ...current]);
                            setCounts((current) => ({
                                ...current,
                                all: current.all + 1,
                                pending: current.pending + 1,
                            }));
                            setStatusFilter('pending');
                            setShowEnrollModal(false);
                            resetForm();
                            toast.success(`${created.student} enrolled`);
                        } catch {
                            toast.error('Could not enroll student');
                        } finally {
                            setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting, values }) => (
                        <Form>
                            <Modal.Body>
                                <FormField name="student" label="Student name" placeholder="Student name" />
                                <FormField name="phone" label="Phone number" placeholder="Phone number" />
                                <FormField name="course" label="Course" as="select">
                                    <option value="">Choose a course</option>
                                    {courses.map((course) => (
                                        <option key={course.id} value={course.name}>{course.name}</option>
                                    ))}
                                </FormField>
                                <FormField name="classCode" label="Assign class" as="select" disabled={!values.course}>
                                    <option value="">{values.course ? 'Choose a class' : 'Choose a course first'}</option>
                                    {classesFor(values.course).map((item) => (
                                        <option key={item.id} value={item.code}>{item.code}</option>
                                    ))}
                                </FormField>
                            </Modal.Body>
                            <Modal.Footer>
                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={() => setShowEnrollModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                    {isSubmitting ? 'Enrolling…' : 'Enroll student'}
                                </button>
                            </Modal.Footer>
                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    );
};

export default AdminEnrollments;
