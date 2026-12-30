import { useCallback, useEffect, useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { getUsers } from '../../../services/UserService';
import { getCourses } from '../../../services/CourseService';
import { createClass, deleteClass, getClasses, updateClass } from '../../../services/ClassService';
import { WEEK_DAYS, formatTimeRange, toMinutes } from '../../../constants/schedule';
import { DataTable, DatePickerInput, FormField, Timetable } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const MODE_OPTIONS = ['Physical + Online', 'Physical', 'Online'];

const emptyClass = {
    code: '',
    course: '',
    instructor: '',
    days: ['Mon'],
    startTime: '10:00',
    endTime: '12:00',
    startDate: '',
    mode: MODE_OPTIONS[0],
};

const formatDate = (value) =>
    value ? new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';

const classSchema = Yup.object({
    code: Yup.string().trim().required('Class code is required'),
    course: Yup.string().trim().required('Course is required'),
    instructor: Yup.string().trim().required('Instructor is required'),
    days: Yup.array().min(1, 'Choose at least one day').required('Days are required'),
    startTime: Yup.string().required('Start time is required'),
    endTime: Yup.string()
        .required('End time is required')
        .test('after-start', 'End time must be after start time', function (value) {
            const { startTime } = this.parent;
            return !startTime || !value || toMinutes(value) > toMinutes(startTime);
        }),
    startDate: Yup.string().required('Start date is required'),
    mode: Yup.string().trim().required('Mode is required'),
});

const overlaps = (aStart, aEnd, bStart, bEnd) =>
    toMinutes(aStart) < toMinutes(bEnd) && toMinutes(bStart) < toMinutes(aEnd);

const AdminClasses = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingClass, setEditingClass] = useState(null);
    const [courses, setCourses] = useState([]);
    const [instructors, setInstructors] = useState([]);

    const openAdd = () => {
        setEditingClass(null);
        setShowForm(true);
    };

    const openEdit = (item) => {
        setEditingClass(item);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingClass(null);
    };

    usePageHeader({
        title: 'Classes',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={openAdd}>
                <i className="fa-solid fa-plus me-1" aria-hidden="true" /> Add class
            </button>
        ),
    });

    // Classes, courses and instructors all come from their services
    const loadClasses = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            const [classList, courseList, users] = await Promise.all([getClasses(), getCourses(), getUsers()]);
            setClasses(classList);
            setCourses(courseList);
            setInstructors(users.filter((u) => u.role === 'instructor').map((u) => u.name).filter(Boolean));
        } catch {
            setError(true);
            toast.error('Could not load classes');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadClasses();
    }, [loadClasses]);

    const courseOptions = useMemo(() => courses.map((c) => ({ value: c.name, label: c.name })), [courses]);

    // Keep an instructor who is on a class but no longer in the users list
    const instructorOptions = useMemo(
        () =>
            [...new Set([...instructors, ...classes.map((c) => c.instructor)])].map((name) => ({
                value: name,
                label: name,
            })),
        [instructors, classes]
    );

    const findInstructorConflict = (candidate) =>
        classes.find(
            (existing) =>
                (!editingClass || existing.id !== editingClass.id) &&
                existing.instructor === candidate.instructor &&
                candidate.days.some((day) => existing.days.includes(day)) &&
                overlaps(candidate.startTime, candidate.endTime, existing.startTime, existing.endTime)
        );

    const handleSave = async (values, { resetForm }) => {
        const conflict = findInstructorConflict(values);
        if (conflict) {
            toast.error(`${values.instructor} is already assigned to ${conflict.code} at an overlapping time`);
            return;
        }
        try {
            if (editingClass) {
                const updated = await updateClass(editingClass.id, values);
                setClasses((current) => current.map((c) => (c.id === updated.id ? updated : c)));
                toast.success('Class updated');
            } else {
                const created = await createClass(values);
                setClasses((current) => [...current, created]);
                toast.success('Class added');
            }
            resetForm();
            closeForm();
        } catch {
            toast.error('Could not save class');
        }
    };

    const handleDelete = async (item) => {
        const result = await Swal.fire({
            icon: 'warning',
            title: 'Delete class?',
            text: `${item.code} (${item.course}) will be removed.`,
            showCancelButton: true,
            confirmButtonText: 'Delete',
        });
        if (!result.isConfirmed) return;
        try {
            await deleteClass(item.id);
            setClasses((current) => current.filter((c) => c.id !== item.id));
            toast.success(`${item.code} deleted`);
        } catch {
            toast.error('Could not delete class');
        }
    };

    const columns = [
        { key: 'code', title: 'Class' },
        { key: 'course', title: 'Course' },
        { key: 'instructor', title: 'Instructor' },
        { key: 'days', title: 'Days', render: (c) => c.days.join(' ') },
        { key: 'time', title: 'Time', render: (c) => formatTimeRange(c.startTime, c.endTime) },
        { key: 'startDate', title: 'Starts', render: (c) => formatDate(c.startDate) },
        { key: 'mode', title: 'Mode' },
        {
            key: 'actions',
            title: 'Actions',
            className: 'text-end',
            render: (c) => (
                <div className="d-inline-flex gap-1">
                    <button
                        type="button"
                        className="udevs-icon-btn is-primary"
                        title="Edit"
                        aria-label={`Edit ${c.code}`}
                        onClick={() => openEdit(c)}
                    >
                        <i className="fa-solid fa-pen" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="udevs-icon-btn is-danger"
                        title="Delete"
                        aria-label={`Delete ${c.code}`}
                        onClick={() => handleDelete(c)}
                    >
                        <i className="fa-regular fa-trash-can" aria-hidden="true" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            {error ? (
                <div className="card">
                    <div className="card-body text-center py-4">
                        <p className="mb-3">Classes could not be loaded. Please try again.</p>
                        <button type="button" className="btn btn-gradient btn-sm" onClick={loadClasses}>
                            Try again
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="card card-accent mb-4">
                        <div className="card-body p-2">
                            <Timetable classes={classes} loading={loading} block timeHeader="" />
                        </div>
                    </div>

                    <div className="card card-accent">
                        <div className="card-body p-2">
                            <DataTable columns={columns} rows={classes} loading={loading} pageSize={10} emptyText="No classes yet." />
                        </div>
                    </div>
                </>
            )}

            <Modal show={showForm} onHide={closeForm} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{editingClass ? 'Edit class' : 'Add class'}</Modal.Title>
                </Modal.Header>
                <Formik
                    initialValues={editingClass || emptyClass}
                    validationSchema={classSchema}
                    onSubmit={handleSave}
                    enableReinitialize
                >
                    {({ errors, isSubmitting, setFieldTouched, setFieldValue, touched, values }) => (
                        <Form>
                            <Modal.Body>
                                <FormField required name="code" label="Class code" placeholder="e.g. FS-01" />
                                <FormField required name="course" label="Course" as="select">
                                    <option value="">Choose a course</option>
                                    {courseOptions.map((option) => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))}
                                </FormField>
                                <FormField required name="instructor" label="Instructor" as="select">
                                    <option value="">Choose an instructor</option>
                                    {instructorOptions.map((option) => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))}
                                </FormField>
                                <div className="field-box mb-3">
                                    <span className="field-label">
                                        Days
                                        <span className="field-required" aria-hidden="true"> *</span>
                                    </span>
                                    <div className="d-flex flex-wrap gap-3 pt-2">
                                        {WEEK_DAYS.map((day) => (
                                            <label key={day} className="mb-0">
                                                <input
                                                    type="checkbox"
                                                    className="me-1"
                                                    checked={values.days.includes(day)}
                                                    onChange={() => {
                                                        const next = values.days.includes(day)
                                                            ? values.days.filter((d) => d !== day)
                                                            : [...values.days, day];
                                                        setFieldValue('days', next);
                                                    }}
                                                />
                                                {day}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-sm-6">
                                        <FormField required name="startTime" label="Start time" type="time" />
                                    </div>
                                    <div className="col-sm-6">
                                        <FormField required name="endTime" label="End time" type="time" />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <DatePickerInput
                                        label="Start date"
                                        name="startDate"
                                        value={values.startDate}
                                        onChange={(value) => {
                                            setFieldValue('startDate', value);
                                            setFieldTouched('startDate', true, false);
                                        }}
                                    />
                                    {touched.startDate && errors.startDate && (
                                        <small className="text-danger">{errors.startDate}</small>
                                    )}
                                </div>
                                <FormField required name="mode" label="Mode" as="select">
                                    {MODE_OPTIONS.map((mode) => (
                                        <option key={mode} value={mode}>{mode}</option>
                                    ))}
                                </FormField>
                            </Modal.Body>
                            <Modal.Footer>
                                <button type="button" className="btn btn-outline-primary" onClick={closeForm}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                    {editingClass ? 'Save changes' : 'Add class'}
                                </button>
                            </Modal.Footer>
                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    );
};

export default AdminClasses;
