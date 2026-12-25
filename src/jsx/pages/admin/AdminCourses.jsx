import { useCallback, useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

import { FormField, InfoBand, UploadBox } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';

const STORAGE_KEY = 'udevs-hub-admin-courses';
const WHATSAPP_NUMBER = '923249351851';
const WHATSAPP_DISPLAY = '03249351851';

const INITIAL_COURSES = [
    {
        id: 1,
        name: 'Full Stack Web Development',
        description: 'HTML5, CSS3, React, Node, MongoDB',
        duration: '3 months',
        mode: 'Physical + Online',
        price: '',
        status: 'active',
        image: '',
    },
    {
        id: 2,
        name: 'AI Content Creation',
        description: 'AI tools and Facebook monetization',
        duration: '3 months',
        mode: 'Physical + Online',
        price: '',
        status: 'active',
        image: '',
    },
    {
        id: 3,
        name: 'Ecommerce',
        description: 'Etsy and Shopify store setup',
        duration: '3 months',
        mode: 'Physical + Online',
        price: '',
        status: 'active',
        image: '',
    },
    {
        id: 4,
        name: 'Graphics Designer',
        description: 'Photoshop and Illustrator',
        duration: '3 months',
        mode: 'Physical + Online',
        price: '',
        status: 'active',
        image: '',
    },
];

const emptyCourse = {
    name: '',
    description: '',
    duration: '3 months',
    mode: 'Physical + Online',
    price: '',
    status: 'active',
    image: '',
};

const courseSchema = Yup.object({
    name: Yup.string().trim().required('Course name is required'),
    description: Yup.string().trim().required('Description is required'),
    duration: Yup.string().trim().required('Duration is required'),
    mode: Yup.string().trim().required('Mode is required'),
    price: Yup.string().trim(),
    status: Yup.string().oneOf(['active', 'pending']).required('Status is required'),
});

const readStoredCourses = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : INITIAL_COURSES;
    } catch {
        return INITIAL_COURSES;
    }
};

const persistCourses = (list) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
        toast.error('Could not save course changes');
    }
};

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

    const loadCourses = useCallback(() => {
        setLoading(true);
        setError(false);
        try {
            setCourses(readStoredCourses());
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
        subtitle: 'Add or edit courses shown on the website. Price is optional; when empty the website shows the WhatsApp button.',
        actions: (
            <button type="button" className="btn btn-gradient btn-sm" onClick={openAdd}>
                <i className="fa-solid fa-plus me-1" /> Add course
            </button>
        ),
    });

    const handleSave = async (values, { resetForm }) => {
        try {
            const payload = { ...values };
            if (imageFile) payload.image = await fileToDataUrl(imageFile);
            let next;
            if (editingCourse) {
                next = courses.map((c) => (c.id === editingCourse.id ? { ...c, ...payload } : c));
                toast.success('Course updated');
            } else {
                next = [{ ...payload, id: Date.now() }, ...courses];
                toast.success('Course added');
            }
            setCourses(next);
            persistCourses(next);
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
        const next = courses.filter((c) => c.id !== course.id);
        setCourses(next);
        persistCourses(next);
        toast.success(`${course.name} deleted`);
    };

    return (
        <>
            {error ? (
                <div className="card">
                    <div className="card-body text-center py-4">
                        <p className="mb-3">Courses could not be loaded. Please try again.</p>
                        <button type="button" className="btn btn-primary btn-sm" onClick={loadCourses}>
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
                            <article className="card card-accent w-100 d-flex flex-column" style={{ height: '100%', marginBottom: 0 }}>
                                <div className="card-body d-flex flex-column flex-grow-1">
                                    <div
                                        className="mb-3"
                                        style={{
                                            height: 108,
                                            borderRadius: 10,
                                            overflow: 'hidden',
                                            opacity: 0.9,
                                            background: 'linear-gradient(135deg, #272966 0%, #27658C 55%, #21A9BF 100%)',
                                        }}
                                    >
                                        {course.image && (
                                            <img
                                                src={course.image}
                                                alt={course.name}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                            />
                                        )}
                                    </div>
                                    <h3 className="mb-1" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--navy)' }}>
                                        {course.name}
                                    </h3>
                                    <p className="text-muted mb-2" style={{ fontSize: 12 }}>
                                        {course.description}
                                    </p>
                                    <div className="d-flex flex-wrap gap-1 mb-2">
                                        <span className="chip chip-info">{course.duration}</span>
                                        <span className="chip chip-info">{course.mode}</span>
                                    </div>
                                    <p className="mb-2" style={{ fontSize: 12 }}>
                                        <span className="text-muted">Price: </span>
                                        <strong>{course.price || 'Ask on WhatsApp'}</strong>
                                    </p>
                                    <div className="mb-3">
                                        <span className={`chip ${course.status === 'active' ? 'chip-success' : 'chip-warning'}`}>
                                            {course.status === 'active' ? 'Visible on website' : 'Pending'}
                                        </span>
                                    </div>
                                    <div className="d-flex gap-2 mt-auto pt-1">
                                        <button type="button" className="btn btn-primary btn-sm" onClick={() => openEdit(course)}>
                                            Edit
                                        </button>
                                        <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleDelete(course)}>
                                            Delete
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
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to know more about UDevs courses.')}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    <i className="fa-brands fa-whatsapp me-2" />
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
                                <FormField name="name" label="Course name" placeholder="e.g. Full Stack Web Development" />
                                <FormField name="description" label="Description" placeholder="Short course description" />
                                <FormField name="duration" label="Duration" placeholder="e.g. 3 months" />
                                <FormField name="mode" label="Mode" as="select">
                                    <option value="Physical + Online">Physical + Online</option>
                                    <option value="Physical">Physical</option>
                                    <option value="Online">Online</option>
                                </FormField>
                                <FormField name="price" label="Price (optional)" placeholder="Leave empty for WhatsApp inquiry" />
                                <FormField name="status" label="Status" as="select">
                                    <option value="active">Active (visible on website)</option>
                                    <option value="pending">Pending</option>
                                </FormField>
                                <div className="mb-3">
                                    <span className="field-label d-block mb-1">Course image (optional)</span>
                                    <UploadBox label="Upload course image" file={imageFile} onChange={setImageFile} accept="image/*" />
                                    {(values.image || imageFile) && (
                                        <button type="button" className="btn btn-outline-primary btn-sm mt-2" onClick={() => { setImageFile(null); setFieldValue('image', ''); }}>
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
