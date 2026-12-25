import { useCallback, useEffect, useMemo, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { getUsers } from '../../../services/UserService';
import { DataTable, FormField } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const STORAGE_KEY = 'udevs-hub-admin-classes-v3';
const COURSES_STORAGE_KEY = 'udevs-hub-admin-courses';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_OPTIONS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MODE_OPTIONS = ['Physical + Online', 'Physical', 'Online'];
const DEFAULT_COURSES = ['Full Stack', 'Graphics Designer', 'Ecommerce', 'AI Content Creation'];
const DEFAULT_INSTRUCTORS = ['Sir Ahmed', 'Ms Sara', 'Mr Bilal'];

const TIME_SLOTS = [
    { label: '10:00 to 12:00', start: '10:00', end: '12:00' },
    { label: '2:00 to 4:00 PM', start: '14:00', end: '16:00' },
    { label: '5:00 to 7:00 PM', start: '17:00', end: '19:00' },
];

// Seed data until the classes API is ready. Changes are kept in localStorage.
const INITIAL_CLASSES = [
    { id: 1, name: 'FS-01', course: 'Full Stack', instructor: 'Sir Ahmed', days: ['Mon', 'Wed', 'Fri'], startTime: '17:00', endTime: '19:00', timeLabel: '5:00 to 7:00 PM', starts: '3 Nov', mode: 'Physical + Online' },
    { id: 2, name: 'GD-01', course: 'Graphics Designer', instructor: 'Ms Sara', days: ['Mon', 'Wed', 'Fri'], startTime: '10:00', endTime: '12:00', timeLabel: '10:00 to 12:00', starts: '4 Nov', mode: 'Physical' },
    { id: 3, name: 'EC-01', course: 'Ecommerce', instructor: 'Mr Bilal', days: ['Mon', 'Wed'], startTime: '14:00', endTime: '16:00', timeLabel: '2:00 to 4:00 PM', starts: '5 Nov', mode: 'Online' },
];

const emptyClass = {
    name: '',
    course: DEFAULT_COURSES[0],
    instructor: DEFAULT_INSTRUCTORS[0],
    days: ['Mon'],
    startTime: '10:00',
    endTime: '12:00',
    starts: '',
    mode: MODE_OPTIONS[0],
};

const toMinutes = (value) => {
    const [h, m] = (value || '0:0').split(':').map(Number);
    return h * 60 + m;
};

const formatTime = (value) => {
    if (!value) return '';
    const [h, m] = value.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour = ((h + 11) % 12) + 1;
    const minutes = String(m).padStart(2, '0');
    return `${hour}:${minutes} ${suffix}`;
};

const formatRange = (start, end) => {
    if (!start || !end) return '';
    const [sh] = start.split(':').map(Number);
    const [eh] = end.split(':').map(Number);
    const samePeriod = (sh >= 12) === (eh >= 12);
    if (samePeriod) {
        const endFmt = formatTime(end);
        const suffix = sh >= 12 ? ' PM' : ' AM';
        const [h, m] = start.split(':').map(Number);
        const hour = ((h + 11) % 12) + 1;
        const minutes = String(m).padStart(2, '0');
        return `${hour}:${minutes} to ${endFmt.replace(' AM', '').replace(' PM', '')}${suffix}`.replace('  ', ' ');
    }
    return `${formatTime(start)} to ${formatTime(end)}`;
};

const classSchema = Yup.object({
    name: Yup.string().trim().required('Class code is required'),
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
    starts: Yup.string().trim().required('Start date is required'),
    mode: Yup.string().trim().required('Mode is required'),
});

const readStoredClasses = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : INITIAL_CLASSES;
    } catch {
        return INITIAL_CLASSES;
    }
};

const persistClasses = (list) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
        toast.error('Could not save class changes');
    }
};

const readStoredCourseNames = () => {
    try {
        const saved = localStorage.getItem(COURSES_STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];
        return Array.isArray(parsed) ? parsed.map((c) => c.name).filter(Boolean) : [];
    } catch {
        return [];
    }
};

const colorForClass = (item) => {
    const code = (item.name || '').split('-')[0].toUpperCase();
    const colors = {
        GD: 'var(--ocean)',   // steel blue
        EC: 'var(--cyan)',    // teal
        AI: 'var(--indigo)',  // dark navy
        FS: '#1FA67A',        // green (brand green)
    };
    return colors[code] || 'var(--ocean)';
};

const overlaps = (aStart, aEnd, bStart, bEnd) =>
    toMinutes(aStart) < toMinutes(bEnd) && toMinutes(bStart) < toMinutes(aEnd);

const fitsSlot = (item, slot) =>
    toMinutes(item.startTime) < toMinutes(slot.end) && toMinutes(slot.start) < toMinutes(item.endTime);

const AdminClasses = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingClass, setEditingClass] = useState(null);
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
        title: 'Classes and timings',
        subtitle: 'Create classes, assign instructors and set the weekly timing. Students see this as their timetable.',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={openAdd}>
                <i className="fa-solid fa-plus me-1" /> Add class
            </button>
        ),
    });

    const loadClasses = useCallback(() => {
        setLoading(true);
        setError(false);
        try {
            setClasses(readStoredClasses());
        } catch {
            setError(true);
            toast.error('Could not load classes');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadClasses();
        getUsers()
            .then((users) => {
                const names = users
                    .filter((u) => u.role === 'instructor')
                    .map((u) => u.name)
                    .filter(Boolean);
                setInstructors(names.length ? names : DEFAULT_INSTRUCTORS);
            })
            .catch(() => setInstructors(DEFAULT_INSTRUCTORS));
    }, [loadClasses]);

    const courseOptions = useMemo(() => {
        const stored = readStoredCourseNames();
        const base = stored.length ? stored : DEFAULT_COURSES;
        return [...new Set([...base, ...classes.map((c) => c.course)])];
    }, [classes]);

    const instructorOptions = useMemo(
        () => [...new Set([...instructors, ...classes.map((c) => c.instructor)])],
        [instructors, classes]
    );

    const timetable = useMemo(
        () =>
            TIME_SLOTS.map((slot) => ({
                slot,
                cells: WEEK_DAYS.map((day) =>
                    classes.filter((c) => c.days.includes(day) && fitsSlot(c, slot))
                ),
            })),
        [classes]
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
            toast.error(`${values.instructor} is already assigned to ${conflict.name} at an overlapping time`);
            return;
        }
        const payload = { ...values, timeLabel: formatRange(values.startTime, values.endTime) };
        try {
            let next;
            if (editingClass) {
                next = classes.map((c) => (c.id === editingClass.id ? { ...c, ...payload } : c));
                toast.success('Class updated');
            } else {
                next = [...classes, { ...payload, id: Date.now() }];
                toast.success('Class added');
            }
            setClasses(next);
            persistClasses(next);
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
            text: `${item.name} (${item.course}) will be removed.`,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            confirmButtonColor: '#E5566D',
        });
        if (!result.isConfirmed) return;
        const next = classes.filter((c) => c.id !== item.id);
        setClasses(next);
        persistClasses(next);
        toast.success(`${item.name} deleted`);
    };

    const columns = [
        { key: 'name', title: 'Class' },
        { key: 'course', title: 'Course' },
        { key: 'instructor', title: 'Instructor' },
        { key: 'days', title: 'Days', render: (c) => c.days.join(' ') },
        { key: 'timeLabel', title: 'Time', render: (c) => c.timeLabel || formatRange(c.startTime, c.endTime) },
        { key: 'starts', title: 'Starts' },
        { key: 'mode', title: 'Mode' },
        {
            key: 'actions',
            title: '',
            className: 'text-end',
            render: (c) => (
                <div className="d-flex gap-2 justify-content-end">
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => openEdit(c)}>
                        Edit
                    </button>
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleDelete(c)}>
                        Delete
                    </button>
                </div>
            ),
        },
    ];

    const headerCellStyle = { backgroundColor: 'var(--rgba-primary-1)', color: 'var(--navy)' };

    return (
        <>
            {error ? (
                <div className="card shadow-sm rounded-3">
                    <div className="card-body text-center py-4">
                        <p className="mb-3">Classes could not be loaded. Please try again.</p>
                        <button type="button" className="btn btn-primary btn-sm" onClick={loadClasses}>
                            Try again
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="card card-accent mb-4 shadow-sm rounded-3">
                        <div className="card-body p-2">
                            <div className="table-responsive">
                                <table className="table mb-0 align-middle">
                                    <thead>
                                        <tr>
                                            <th style={headerCellStyle}>Time</th>
                                            {WEEK_DAYS.map((day) => (
                                                <th key={day} style={headerCellStyle}>{day}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan={WEEK_DAYS.length + 1} className="text-center py-4">Loading...</td>
                                            </tr>
                                        ) : timetable.map((row) => (
                                            <tr key={row.slot.label}>
                                                <td><strong>{row.slot.label}</strong></td>
                                                {row.cells.map((items, index) => (
                                                    <td key={`${row.slot.label}-${WEEK_DAYS[index]}`}>
                                                        <div className="d-flex flex-column gap-1">
                                                            {items.map((item) => (
                                                                <span
                                                                    key={item.id}
                                                                    className="chip text-white"
                                                                    style={{ backgroundColor: colorForClass(item), width: 'fit-content' }}
                                                                    title={`${item.name} - ${item.course} (${item.instructor})`}
                                                                >
                                                                    {item.name}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="card card-accent shadow-sm rounded-3">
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
                    {({ isSubmitting, values, setFieldValue }) => (
                        <Form>
                            <Modal.Body>
                                <FormField name="name" label="Class code" placeholder="e.g. FS-01" />
                                <FormField name="course" label="Course" as="select">
                                    {courseOptions.map((course) => (
                                        <option key={course} value={course}>{course}</option>
                                    ))}
                                </FormField>
                                <FormField name="instructor" label="Instructor" as="select">
                                    {instructorOptions.map((instructor) => (
                                        <option key={instructor} value={instructor}>{instructor}</option>
                                    ))}
                                </FormField>
                                <div className="field-box mb-3">
                                    <span className="field-label">Days</span>
                                    <div className="d-flex flex-wrap gap-3 pt-2">
                                        {DAY_OPTIONS.map((day) => (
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
                                        <FormField name="startTime" label="Start time" type="time" />
                                    </div>
                                    <div className="col-sm-6">
                                        <FormField name="endTime" label="End time" type="time" />
                                    </div>
                                </div>
                                <FormField name="starts" label="Start date" placeholder="e.g. 3 Nov" />
                                <FormField name="mode" label="Mode" as="select">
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
