import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { DataTable, StatusChip, FormField } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

// Static data until the courses API is ready.
const INITIAL_COURSES = [
    { id: 1, name: 'Full Stack Web Development', duration: '6 months', mode: 'On-site', fee: 'PKR 25,000', status: 'active' },
    { id: 2, name: 'Graphics Designer', duration: '3 months', mode: 'On-site', fee: 'PKR 15,000', status: 'active' },
    { id: 3, name: 'Digital Marketing', duration: '3 months', mode: 'Online', fee: 'PKR 12,000', status: 'active' },
    { id: 4, name: 'Python Programming', duration: '2 months', mode: 'Online', fee: 'PKR 10,000', status: 'pending' },
];

const emptyCourse = { name: '', duration: '', mode: 'On-site', fee: '', status: 'active' };

const courseSchema = Yup.object({
    name: Yup.string().trim().required('Course name is required'),
    duration: Yup.string().trim().required('Duration is required'),
    mode: Yup.string().oneOf(['On-site', 'Online', 'Hybrid']).required('Mode is required'),
    fee: Yup.string().trim().required('Fee is required'),
    status: Yup.string().oneOf(['active', 'pending']).required('Status is required'),
});

const AdminCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);

    const openAdd = () => {
        setEditingCourse(null);
        setShowForm(true);
    };

    const openEdit = (course) => {
        setEditingCourse(course);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingCourse(null);
    };

    usePageHeader({
        title: 'Courses',
        subtitle: 'Manage the courses offered at UDevs Hub',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={openAdd}>
                <i className="fa-solid fa-plus me-1" /> Add course
            </button>
        ),
    });

    const loadCourses = useCallback(() => {
        setLoading(true);
        setError(false);
        try {
            // Static data for now. Replace with a service call when the API is ready.
            setCourses(INITIAL_COURSES);
        } catch {
            setError(true);
            toast.error('Could not load courses');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCourses();
    }, [loadCourses]);

    const filteredCourses = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return courses;
        return courses.filter((c) =>
            `${c.name} ${c.duration} ${c.mode} ${c.status}`.toLowerCase().includes(q)
        );
    }, [courses, search]);

    const handleSave = async (values, { resetForm }) => {
        try {
            if (editingCourse) {
                setCourses((list) =>
                    list.map((c) => (c.id === editingCourse.id ? { ...c, ...values } : c))
                );
                toast.success('Course updated');
            } else {
                const created = { ...values, id: Date.now() };
                setCourses((list) => [created, ...list]);
                toast.success('Course added');
            }
            resetForm();
            closeForm();
        } catch {
            toast.error('Could not save course');
        }
    };

    const handleDelete = async (course) => {
        const result = await Swal.fire({
            icon: 'warning',
            title: 'Delete course?',
            text: `${course.name} will be removed.`,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            confirmButtonColor: '#E5566D',
        });
        if (!result.isConfirmed) return;
        setCourses((list) => list.filter((c) => c.id !== course.id));
        toast.success(`${course.name} deleted`);
    };

    const columns = [
        {
            key: 'name',
            title: 'Course',
            render: (c) => <strong>{c.name}</strong>,
        },
        { key: 'duration', title: 'Duration' },
        { key: 'mode', title: 'Mode' },
        { key: 'fee', title: 'Fee' },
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
                            <h3 className="mb-0">All courses</h3>
                            <div className="d-flex gap-2 align-items-center">
                                <input
                                    type="search"
                                    className="form-control"
                                    placeholder="Search courses"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ maxWidth: 260 }}
                                />
                                <Link to={ROUTES.ADMIN_CLASSES} className="btn btn-outline-primary btn-sm text-nowrap">
                                    View classes
                                </Link>
                            </div>
                        </div>
                        <div className="card-body pt-0">
                            {error ? (
                                <div className="text-center py-4">
                                    <p className="mb-3">Courses could not be loaded. Please try again.</p>
                                    <button type="button" className="btn btn-primary btn-sm" onClick={loadCourses}>
                                        Try again
                                    </button>
                                </div>
                            ) : (
                                <DataTable
                                    columns={columns}
                                    rows={filteredCourses}
                                    loading={loading}
                                    pageSize={10}
                                    emptyText="No courses yet."
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={showForm} onHide={closeForm} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{editingCourse ? 'Edit course' : 'Add course'}</Modal.Title>
                </Modal.Header>
                <Formik
                    initialValues={editingCourse || emptyCourse}
                    validationSchema={courseSchema}
                    onSubmit={handleSave}
                    enableReinitialize
                >
                    {({ isSubmitting }) => (
                        <Form>
                            <Modal.Body>
                                <FormField name="name" label="Course name" placeholder="e.g. Full Stack Web Development" />
                                <FormField name="duration" label="Duration" placeholder="e.g. 6 months" />
                                <FormField name="mode" label="Mode" as="select">
                                    <option value="On-site">On-site</option>
                                    <option value="Online">Online</option>
                                    <option value="Hybrid">Hybrid</option>
                                </FormField>
                                <FormField name="fee" label="Fee" placeholder="e.g. PKR 25,000" />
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
                                    {editingCourse ? 'Save changes' : 'Add course'}
                                </button>
                            </Modal.Footer>
                        </Form>
                    )}
                </Formik>
            </Modal>
        </>
    );
};

export default AdminCourses;
