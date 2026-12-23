import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { DataTable, StatusChip, FormField, FilterTabs } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

// Static data until the classes API is ready.
const INITIAL_CLASSES = [
    { id: 1, name: 'FS-01', course: 'Full Stack Web Development', instructor: 'Ahmed Khan', schedule: 'Mon, Wed, Fri - 5:00 PM to 7:00 PM', students: 18, status: 'active' },
    { id: 2, name: 'GD-01', course: 'Graphics Designer', instructor: 'Sara Ali', schedule: 'Tue, Thu - 3:00 PM to 5:00 PM', students: 12, status: 'active' },
    { id: 3, name: 'DM-01', course: 'Digital Marketing', instructor: 'Usman Raza', schedule: 'Sat, Sun - 11:00 AM to 1:00 PM', students: 15, status: 'active' },
    { id: 4, name: 'FS-02', course: 'Full Stack Web Development', instructor: 'Ahmed Khan', schedule: 'Tue, Thu - 6:00 PM to 8:00 PM', students: 10, status: 'pending' },
];

const COURSE_OPTIONS = [
    'Full Stack Web Development',
    'Graphics Designer',
    'Digital Marketing',
    'Python Programming',
];

const STATUS_TABS = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
];

const emptyClass = {
    name: '',
    course: COURSE_OPTIONS[0],
    instructor: '',
    schedule: '',
    students: '',
    status: 'active',
};

const classSchema = Yup.object({
    name: Yup.string().trim().required('Class name is required'),
    course: Yup.string().trim().required('Course is required'),
    instructor: Yup.string().trim().required('Instructor name is required'),
    schedule: Yup.string().trim().required('Schedule is required'),
    students: Yup.number()
        .typeError('Students must be a number')
        .min(0, 'Students cannot be negative')
        .required('Number of students is required'),
    status: Yup.string().oneOf(['active', 'pending']).required('Status is required'),
});

const AdminClasses = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState('');
    const [statusTab, setStatusTab] = useState('all');
    const [showForm, setShowForm] = useState(false);
    const [editingClass, setEditingClass] = useState(null);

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
        subtitle: 'Manage class batches, schedules and instructors',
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
            // Static data for now. Replace with a service call when the API is ready.
            setClasses(INITIAL_CLASSES);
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

    const filteredClasses = useMemo(() => {
        const q = search.trim().toLowerCase();
        return classes
            .filter((c) => statusTab === 'all' || c.status === statusTab)
            .filter((c) => {
                if (!q) return true;
                return `${c.name} ${c.course} ${c.instructor} ${c.schedule}`.toLowerCase().includes(q);
            });
    }, [classes, search, statusTab]);

    const statusTabs = useMemo(
        () =>
            STATUS_TABS.map((tab) => ({
                ...tab,
                count: tab.value === 'all' ? classes.length : classes.filter((c) => c.status === tab.value).length,
            })),
        [classes]
    );

    const handleSave = async (values, { resetForm }) => {
        try {
            const normalized = { ...values, students: Number(values.students) };
            if (editingClass) {
                setClasses((list) =>
                    list.map((c) => (c.id === editingClass.id ? { ...c, ...normalized } : c))
                );
                toast.success('Class updated');
            } else {
                const created = { ...normalized, id: Date.now() };
                setClasses((list) => [created, ...list]);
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
            text: `${item.name} (${item.course}) will be removed.`,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            confirmButtonColor: '#E5566D',
        });
        if (!result.isConfirmed) return;
        setClasses((list) => list.filter((c) => c.id !== item.id));
        toast.success(`${item.name} deleted`);
    };

    const columns = [
        {
            key: 'name',
            title: 'Class',
            render: (c) => (
                <div>
                    <strong className="d-block">{c.name}</strong>
                    <small className="text-caption">{c.course}</small>
                </div>
            ),
        },
        { key: 'instructor', title: 'Instructor' },
        { key: 'schedule', title: 'Schedule' },
        { key: 'students', title: 'Students' },
        {
            key: 'status',
            title: 'Status',
            render: (c) => <StatusChip status={c.status} />,
        },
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

    return (
        <>
            <div className="row">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header border-0 d-flex flex-wrap gap-2 justify-content-between align-items-center">
                            <div className="d-flex flex-column gap-2">
                                <h3 className="mb-0">All classes</h3>
                                <FilterTabs tabs={statusTabs} value={statusTab} onChange={setStatusTab} />
                            </div>
                            <div className="d-flex gap-2 align-items-center">
                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Search class, course or instructor"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ maxWidth: 280 }}
                                />
                                <Link to={ROUTES.ADMIN_COURSES} className="btn btn-outline-primary btn-sm text-nowrap">
                                    View courses
                                </Link>
                            </div>
                        </div>
                        <div className="card-body pt-0">
                            {error ? (
                                <div className="text-center py-4">
                                    <p className="mb-3">Classes could not be loaded. Please try again.</p>
                                    <button type="button" className="btn btn-primary btn-sm" onClick={loadClasses}>
                                        Try again
                                    </button>
                                </div>
                            ) : (
                                <DataTable
                                    columns={columns}
                                    rows={filteredClasses}
                                    loading={loading}
                                    pageSize={10}
                                    emptyText="No classes yet."
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>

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
                    {({ isSubmitting }) => (
                        <Form>
                            <Modal.Body>
                                <FormField name="name" label="Class name" placeholder="e.g. FS-01" />
                                <FormField name="course" label="Course" as="select">
                                    {COURSE_OPTIONS.map((course) => (
                                        <option key={course} value={course}>{course}</option>
                                    ))}
                                </FormField>
                                <FormField name="instructor" label="Instructor" placeholder="Instructor name" />
                                <FormField name="schedule" label="Schedule" placeholder="e.g. Mon, Wed, Fri - 5:00 PM to 7:00 PM" />
                                <FormField name="students" label="Students" type="number" placeholder="0" />
                                <FormField name="status" label="Status" as="select">
                                    <option value="active">Active</option>
                                    <option value="pending">Pending</option>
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
