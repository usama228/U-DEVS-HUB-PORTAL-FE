import { useCallback, useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { createCourse, deleteCourse, getCourses, updateCourse } from '../../../services/CourseService';
import { WHATSAPP_DISPLAY, whatsappLink } from '../../../constants/contact';
import { FormField, InfoBand, UploadBox } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const MODE_OPTIONS = ['Physical + Online', 'Physical', 'Online'];
const STATUS_OPTIONS = [
    { value: 'active', label: 'Active (visible on website)' },
    { value: 'pending', label: 'Pending' },
];

const emptyCourse = {
    code: '',
    name: '',
    description: '',
    duration: '3 months',
    mode: 'Physical + Online',
    price: '',
    status: 'active',
    image: '',
};

const courseSchema = Yup.object({
    code: Yup.string().trim().matches(/^[A-Za-z]{2,4}$/, 'Use 2 to 4 letters, e.g. FS').required('Course code is required'),
    name: Yup.string().trim().required('Course name is required'),
    description: Yup.string().trim().required('Description is required'),
    duration: Yup.string().trim().required('Duration is required'),
    mode: Yup.string().trim().required('Mode is required'),
    price: Yup.string().trim(),
    status: Yup.string().oneOf(['active', 'pending']).required('Status is required'),
});

const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('File read failed'));
        reader.readAsDataURL(file);
    });

const AdminCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [imageFile, setImageFile] = useState(null);

    const openAdd = () => {
        setEditingCourse(null);
        setImageFile(null);
        setShowForm(true);
    };

    const openEdit = (course) => {
        setEditingCourse(course);
        setImageFile(null);
        setShowForm(true);
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingCourse(null);
        setImageFile(null);
    };

    const loadCourses = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            setCourses(await getCourses());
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

    usePageHeader({
        title: 'Courses',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={openAdd}>
                <i className="fa-solid fa-plus me-1" aria-hidden="true" /> Add course
            </button>
        ),
    });

    const handleSave = async (values, { resetForm }) => {
        try {
            const payload = { ...values, code: values.code.trim().toUpperCase() };
            if (imageFile) payload.image = await fileToDataUrl(imageFile);
            if (editingCourse) {
                const updated = await updateCourse(editingCourse.id, payload);
                setCourses((current) => current.map((c) => (c.id === updated.id ? updated : c)));
                toast.success('Course updated');
            } else {
                const created = await createCourse(payload);
                setCourses((current) => [created, ...current]);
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
        });
        if (!result.isConfirmed) return;
        try {
            await deleteCourse(course.id);
            setCourses((current) => current.filter((c) => c.id !== course.id));
            toast.success(`${course.name} deleted`);
        } catch {
            toast.error('Could not delete course');
        }
    };

    return (
        <>
            {error ? (
                <div className="card">
                    <div className="card-body text-center py-4">
                        <p className="mb-3">Courses could not be loaded. Please try again.</p>
                        <button type="button" className="btn btn-gradient btn-sm" onClick={loadCourses}>
                            Try again
                        </button>
                    </div>
                </div>
            ) : loading ? (
                <div className="card">
                    <div className="card-body text-center py-4">Loading...</div>
                </div>
            ) : courses.length === 0 ? (
                <div className="card">
                    <div className="card-body text-center py-4">No courses yet.</div>
                </div>
            ) : (
                <div className="row g-3 mb-4">
                    {courses.map((course) => (
                        <div key={course.id} className="col-12 col-sm-6 col-xl-3 d-flex">
                            <article className="card card-accent h-100 mb-0 w-100 d-flex flex-column">
                                <div className="card-media">
                                    {course.image ? (
                                        <img src={course.image} alt={course.name} className="card-img-top" />
                                    ) : (
                                        <div className="panel-gradient" aria-hidden="true" />
                                    )}
                                </div>
                                <div className="card-body d-flex flex-column flex-grow-1">
                                    <h3 className="mb-2">{course.name}</h3>
                                    <p className="text-caption text-muted mb-3">{course.description}</p>
                                    <div className="d-flex flex-column align-items-start gap-1 mb-3">
                                        <span className="chip chip-info">{course.duration}</span>
                                        <span className="chip chip-info">{course.mode}</span>
                                    </div>
                                    <p className="text-caption mb-3">
                                        <span className="text-muted">Price: </span>
                                        <strong>{course.price || 'Ask on WhatsApp'}</strong>
                                    </p>
                                    <div className="mb-3">
                                        <span className={`chip ${course.status === 'active' ? 'chip-success' : 'chip-warning'}`}>
                                            {course.status === 'active' ? 'Visible on website' : 'Pending'}
                                        </span>
                                    </div>
                                    <div className="d-inline-flex gap-1 mt-auto pt-1">
                                        <button
                                            type="button"
                                            className="udevs-icon-btn is-primary"
                                            title="Edit"
                                            aria-label={`Edit ${course.name}`}
                                            onClick={() => openEdit(course)}
                                        >
                                            <i className="fa-solid fa-pen" aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            className="udevs-icon-btn is-danger"
                                            title="Delete"
                                            aria-label={`Delete ${course.name}`}
                                            onClick={() => handleDelete(course)}
                                        >
                                            <i className="fa-regular fa-trash-can" aria-hidden="true" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            )}

            <InfoBand
                title="WhatsApp inquiries"
                text={`Every course button opens a chat with ${WHATSAPP_DISPLAY} and a pre-filled message.`}
            >
                <a
                    className="btn btn-whatsapp"
                    href={whatsappLink('Hello, I would like to know more about UDevs courses.')}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <i className="fa-brands fa-whatsapp me-2" aria-hidden="true" />
                    {WHATSAPP_DISPLAY}
                </a>
            </InfoBand>

            <Modal show={showForm} onHide={closeForm} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{editingCourse ? 'Edit course' : 'Add course'}</Modal.Title>
                </Modal.Header>
                <Formik initialValues={editingCourse || emptyCourse} validationSchema={courseSchema} onSubmit={handleSave} enableReinitialize>
                    {({ isSubmitting, setFieldValue, values }) => (
                        <Form>
                            <Modal.Body>
                                <FormField required name="code" label="Course code" placeholder="e.g. FS (classes become FS-01, FS-02)" />
                                <FormField required name="name" label="Course name" placeholder="e.g. Full Stack Web Development" />
                                <FormField required name="description" label="Description" placeholder="Short course description" />
                                <FormField required name="duration" label="Duration" placeholder="e.g. 3 months" />
                                <FormField required name="mode" label="Mode" as="select">
                                    {MODE_OPTIONS.map((mode) => (
                                        <option key={mode} value={mode}>{mode}</option>
                                    ))}
                                </FormField>
                                <FormField name="price" label="Price (optional)" placeholder="Leave empty for WhatsApp inquiry" />
                                <FormField required name="status" label="Status" as="select">
                                    {STATUS_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))}
                                </FormField>
                                <div className="mb-3">
                                    <span className="field-label d-block mb-1">Course image (optional)</span>
                                    <UploadBox label="Upload course image" file={imageFile} onChange={setImageFile} accept="image/*" />
                                    {(values.image || imageFile) && (
                                        <button
                                            type="button"
                                            className="btn btn-outline-primary btn-sm mt-2"
                                            onClick={() => {
                                                setImageFile(null);
                                                setFieldValue('image', '');
                                            }}
                                        >
                                            Remove image
                                        </button>
                                    )}
                                </div>
                            </Modal.Body>
                            <Modal.Footer>
                                <button type="button" className="btn btn-outline-primary" onClick={closeForm}>Cancel</button>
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
