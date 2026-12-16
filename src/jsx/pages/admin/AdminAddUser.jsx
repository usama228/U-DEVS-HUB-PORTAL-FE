
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { createUser } from '../../../services/UserService';
import { FilterTabs, FormField, UploadBox } from '../../components/common';
import { usePageHeader } from '../../layouts/nav/PageHeaderContext';
import { ROUTES } from '../../routes/paths';

const ROLE_TABS = [
    { value: 'student', label: 'Student' },
    { value: 'instructor', label: 'Instructor' },
    { value: 'hr', label: 'HR' },
];

const INITIAL_VALUES = {
    role: 'student',
    name: '',
    email: '',
    phone: '',
    guardian: '',
    linkedin: '',
    cnic: '',
    password: '',
    photo: null,
    cnicFront: null,
    cnicBack: null,
};

const PHONE_REGEX = /^03\d{2}\s?\d{7}$/;
const CNIC_REGEX = /^\d{5}-\d{7}-\d$/;

const schema = Yup.object({
    name: Yup.string()
        .trim()
        .required('Full name is required'),

    email: Yup.string()
        .email('Enter a valid email')
        .required('Email is required'),

    phone: Yup.string()
        .matches(PHONE_REGEX, 'Use the format 03XX XXXXXXX')
        .required('Phone number is required'),

    guardian: Yup.string()
        .matches(
            PHONE_REGEX,
            'Use the format 03XX XXXXXXX',
            { excludeEmptyString: true }
        ),

    linkedin: Yup.string()
        .matches(
            /^$|linkedin\.com/i,
            'Enter a LinkedIn profile link'
        ),

    cnic: Yup.string()
        .matches(CNIC_REGEX, 'Use the format 35202-0000000-0')
        .required('CNIC number is required'),

    password: Yup.string()
        .min(8, 'Use at least 8 characters')
        .required('Temporary password is required'),
});

const AdminAddUser = () => {
    const navigate = useNavigate();

    usePageHeader({
        title: 'Add user',
    });

    const handleSave = async (values, { setSubmitting }) => {
        try {
            await createUser(values);

            toast.success('User added');

            navigate(ROUTES.ADMIN_USERS);
        } catch (error) {
            toast.error('Could not save the user. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="card">
            <div className="card-body">

                <Formik
                    initialValues={INITIAL_VALUES}
                    validationSchema={schema}
                    onSubmit={handleSave}
                >
                    {({ values, setFieldValue, isSubmitting }) => (
                        <Form>

                            {/* User Role Tabs */}
                            <div className="mb-3">
                                <FilterTabs
                                    tabs={ROLE_TABS}
                                    value={values.role}
                                    onChange={(role) =>
                                        setFieldValue('role', role)
                                    }
                                />
                            </div>

                            {/* User Information */}
                            <div className="row g-3">

                                <div className="col-md-6">
                                    <FormField
                                        name="name"
                                        label="Full name"
                                        placeholder="Enter full name"
                                    />
                                </div>

                                <div className="col-md-6">
                                    <FormField
                                        name="email"
                                        label="Email"
                                        type="email"
                                        placeholder="Enter email address"
                                    />
                                </div>

                                <div className="col-md-6">
                                    <FormField
                                        name="phone"
                                        label="Phone number"
                                        type="tel"
                                        placeholder="03XX XXXXXXX"
                                    />
                                </div>

                                <div className="col-md-6">
                                    <FormField
                                        name="guardian"
                                        label="Guardian phone number"
                                        type="tel"
                                        placeholder="03XX XXXXXXX"
                                    />
                                </div>

                                <div className="col-md-6">
                                    <FormField
                                        name="linkedin"
                                        label="LinkedIn profile link"
                                        placeholder="linkedin.com/in/username"
                                    />
                                </div>

                                <div className="col-md-6">
                                    <FormField
                                        name="cnic"
                                        label="CNIC number"
                                        placeholder="35202-0000000-0"
                                    />
                                </div>

                                <div className="col-12">
                                    <FormField
                                        name="password"
                                        label="Temporary password"
                                        type="password"
                                        placeholder="Enter temporary password"
                                    />
                                </div>

                                {/* Upload Documents */}
                                <div className="col-md-4">
                                    <UploadBox
                                        label="Upload photo"
                                        file={values.photo}
                                        accept="image/*"
                                        onChange={(file) =>
                                            setFieldValue('photo', file)
                                        }
                                    />
                                </div>

                                <div className="col-md-4">
                                    <UploadBox
                                        label="CNIC front"
                                        file={values.cnicFront}
                                        accept="image/*"
                                        onChange={(file) =>
                                            setFieldValue('cnicFront', file)
                                        }
                                    />
                                </div>

                                <div className="col-md-4">
                                    <UploadBox
                                        label="CNIC back"
                                        file={values.cnicBack}
                                        accept="image/*"
                                        onChange={(file) =>
                                            setFieldValue('cnicBack', file)
                                        }
                                    />
                                </div>

                            </div>

                            {/* Form Actions */}
                            <div className="d-flex justify-content-end gap-3 mt-4">

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={() =>
                                        navigate(ROUTES.ADMIN_USERS)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-gradient"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting
                                        ? 'Creating...'
                                        : 'Create account'}
                                </button>

                            </div>

                        </Form>
                    )}
                </Formik>

            </div>
        </div>
    );
};

export default AdminAddUser;
