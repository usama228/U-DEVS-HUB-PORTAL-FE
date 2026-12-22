import { useEffect, useState } from 'react';
import { Form, Formik } from 'formik';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from 'yup';

import { createUser, getUserById, updateUser } from '../../../services/UserService';
import { FilterTabs, FormField, UploadBox } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

/**
 * Add user and Edit user share this page.
 *   /admin/users/add       -> empty form, "Create account"
 *   /admin/users/:id/edit  -> form filled with the user, "Save changes"
 * Only admins create student, instructor and HR accounts (they cannot sign up themselves).
 */

const ROLE_TABS = [
    { value: 'student', label: 'Student' },
    { value: 'instructor', label: 'Instructor' },
    { value: 'hr', label: 'HR' },
];

const EMPTY_USER = {
    role: 'student',
    name: '',
    email: '',
    phone: '',
    guardian: '',
    linkedin: '',
    cnic: '',
    password: '',
    status: 'active',
    photo: null,
    cnicFront: null,
    cnicBack: null,
};

const PHONE = /^03\d{2}\s?\d{7}$/;
const CNIC = /^\d{5}-[\dx]{5,7}-\d$/i; // x allowed: sample data hides digits

const buildSchema = (isEdit) =>
    Yup.object({
        role: Yup.string().required(),
        name: Yup.string().trim().required('Enter the full name'),
        email: Yup.string().trim().email('Enter a valid email').required('Enter the email'),
        phone: Yup.string().trim().matches(PHONE, 'Use the format 03XX XXXXXXX').required('Enter the phone number'),
        guardian: Yup.string()
            .trim()
            .matches(PHONE, { message: 'Use the format 03XX XXXXXXX', excludeEmptyString: true })
            .when('role', {
                is: 'student',
                then: (schema) => schema.required('Students need a guardian phone number'),
            }),
        linkedin: Yup.string().trim().required('Enter the LinkedIn profile link'),
        cnic: Yup.string().trim().matches(CNIC, 'Use the format 35202-0000000-0').required('Enter the CNIC number'),
        status: Yup.string().oneOf(['active', 'inactive']).required('Choose a status'),
        // Only needed when creating; when editing, leave empty to keep the current password
        password: isEdit
            ? Yup.string().min(6, 'At least 6 characters')
            : Yup.string().min(6, 'At least 6 characters').required('Set a temporary password'),
        // Files are required when adding; when editing, the saved ones are kept unless replaced
        photo: isEdit ? Yup.mixed().nullable() : Yup.mixed().required('Upload a photo'),
        cnicFront: isEdit ? Yup.mixed().nullable() : Yup.mixed().required('Upload the CNIC front'),
        cnicBack: isEdit ? Yup.mixed().nullable() : Yup.mixed().required('Upload the CNIC back'),
    });

const AdminAddUser = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [initialValues, setInitialValues] = useState(EMPTY_USER);
    const [loading, setLoading] = useState(isEdit);
    const [notFound, setNotFound] = useState(false);

    usePageHeader({ title: isEdit ? 'Edit user' : 'Add user' }, [isEdit]);

    // Edit: load the user and fill the form
    useEffect(() => {
        if (!isEdit) return;
        setLoading(true);
        getUserById(id)
            .then((user) => setInitialValues({ ...EMPTY_USER, ...user, password: '', photo: null, cnicFront: null, cnicBack: null }))
            .catch(() => setNotFound(true))
            .finally(() => setLoading(false));
    }, [id, isEdit]);

    const handleSubmit = async (values, { setSubmitting }) => {
        // Files go to the upload API later; the user record gets the details only
        // eslint-disable-next-line no-unused-vars
        const { password, photo, cnicFront, cnicBack, ...details } = values;
        const payload = {
            ...details,
            guardian: values.role === 'student' ? values.guardian : '',
            ...(password ? { password } : {}),
            // TODO: send the files with FormData when the upload API is ready
        };
        try {
            if (isEdit) {
                await updateUser(id, payload);
                toast.success(`${values.name} updated`);
            } else {
                await createUser(payload);
                toast.success(`${values.name} registered`);
            }
            navigate(ROUTES.ADMIN_USERS);
        } catch {
            toast.error(isEdit ? 'Could not save the changes' : 'Could not register the user');
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="card">
                <div className="card-body text-center py-5 text-caption">Loading user…</div>
            </div>
        );
    }

    if (notFound) {
        return (
            <div className="card">
                <div className="card-body text-center py-5">
                    <p className="mb-3">This user could not be found. They may have been deleted.</p>
                    <Link to={ROUTES.ADMIN_USERS} className="btn btn-gradient btn-sm">
                        Back to users
                    </Link>
                </div>
            </div>
        );
    }

    // Editing an admin: show their role as a tab too, so it is not changed by accident
    const roleTabs = ROLE_TABS.some((tab) => tab.value === initialValues.role)
        ? ROLE_TABS
        : [...ROLE_TABS, { value: initialValues.role, label: initialValues.role }];

    return (
        <div className="card">
            <div className="card-body">
                <Formik
                    initialValues={initialValues}
                    validationSchema={buildSchema(isEdit)}
                    onSubmit={handleSubmit}
                    enableReinitialize
                >
                    {({ values, errors, touched, submitCount, setFieldValue, setFieldTouched, isSubmitting }) => {
                        // Upload boxes: save the file in the form and show its error after a try
                        const fileProps = (key) => ({
                            file: values[key],
                            onChange: (file) => {
                                setFieldValue(key, file);
                                setFieldTouched(key, true, false);
                            },
                            required: !isEdit,
                            error: (touched[key] || submitCount > 0) && errors[key] ? errors[key] : undefined,
                        });
                        return (
                        <Form noValidate autoComplete="off">
                            <div className="mb-3">
                                <FilterTabs
                                    tabs={roleTabs}
                                    value={values.role}
                                    onChange={(role) => setFieldValue('role', role)}
                                />
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <FormField required name="name" label="Full name" placeholder="Ayesha Khan" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="email" label="Email" type="email" placeholder="ayesha@mail.com" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="phone" label="Phone number" type="tel" placeholder="0324 9351851" />
                                </div>
                                {values.role === 'student' && (
                                    <div className="col-md-6">
                                        <FormField
                                            required
                                            name="guardian"
                                            label="Guardian phone number"
                                            type="tel"
                                            placeholder="0300 0000000"
                                        />
                                    </div>
                                )}
                                <div className="col-md-6">
                                    <FormField required name="linkedin" label="LinkedIn profile link" placeholder="linkedin.com/in/ayesha" />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="cnic" label="CNIC number" placeholder="35202-0000000-0" />
                                </div>
                                <div className="col-md-6">
                                    <FormField
                                        required={!isEdit}
                                        name="password"
                                        label={isEdit ? 'New temporary password (empty keeps the current one)' : 'Temporary password'}
                                        type="password"
                                        placeholder="••••••••"
                                        autoComplete="new-password"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <FormField required name="status" label="Status" as="select">
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </FormField>
                                </div>
                            </div>

                            <div className="row g-3">
                                <div className="col-md-4">
                                    <UploadBox label="Upload photo" accept="image/*" {...fileProps('photo')} />
                                </div>
                                <div className="col-md-4">
                                    <UploadBox label="CNIC front" {...fileProps('cnicFront')} />
                                </div>
                                <div className="col-md-4">
                                    <UploadBox label="CNIC back" {...fileProps('cnicBack')} />
                                </div>
                            </div>

                            <div className="d-flex justify-content-end gap-2 mt-4">
                                <Link to={ROUTES.ADMIN_USERS} className="btn btn-outline-primary">
                                    Cancel
                                </Link>
                                <button type="submit" className="btn btn-gradient" disabled={isSubmitting}>
                                    {isSubmitting ? 'Saving…' : isEdit ? 'Save changes' : 'Register user'}
                                </button>
                            </div>
                        </Form>
                        );
                    }}
                </Formik>
            </div>
        </div>
    );
};

export default AdminAddUser;
