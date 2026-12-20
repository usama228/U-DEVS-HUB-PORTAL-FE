
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';

import { ROUTES } from '../../routes/paths';
import {
    loadingToggleAction,
    signupAction,
} from '../../../store/actions/AuthActions';

import { FormField, FilterTabs, InfoBand } from '../../components/common';

const SERVICES = ['Services', 'Courses', 'Both'];

const signupSchema = Yup.object({
    fullName: Yup.string().trim().required('Full name is required'),
    email: Yup.string()
        .trim()
        .required('Email is required')
        .email('Enter a valid email address'),
    phone: Yup.string().trim().required('Phone number is required'),
    businessName: Yup.string(),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords do not match')
        .required('Confirm password is required'),
});

const Signup = () => {
    const [preference, setPreference] = useState('Both');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        errorMessage,
        successMessage,
        showLoading,
    } = useSelector((state) => state.auth);

    const serviceTabs = SERVICES.map((item) => ({
        value: item,
        label: item,
    }));

    return (
        <main
            className="auth-page"
            style={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                padding: '45px 20px',
                background: 'linear-gradient(110deg, #fffaf6 0%, #edf5ff 55%, #f4f8ff 100%)',
            }}
        >
            <div
                className="auth-page__container"
                style={{
                    width: '100%',
                    maxWidth: '615px',
                    margin: '0 auto',
                    padding: '0',
                    background: 'transparent',
                    border: 'none',
                    boxShadow: 'none',
                }}
            >

                {/* Heading */}

                <h1 className="auth-page__title">
                    Create your account
                </h1>

                <p className="mb-4 text-muted">
                    Create your UDevs account to get started.
                </p>

                {/* Preference */}

                <div className="d-flex align-items-center flex-wrap gap-2 mb-4">
                    <span>I want:</span>

                    <FilterTabs
                        tabs={serviceTabs}
                        value={preference}
                        onChange={setPreference}
                    />
                </div>

                {/* Messages */}

                {errorMessage && (
                    <div className="alert alert-danger" role="alert">
                        {errorMessage}
                    </div>
                )}

                {successMessage && (
                    <div className="alert alert-success" role="status">
                        {successMessage}
                    </div>
                )}

                {/* Signup Form */}

                <Formik
                    initialValues={{
                        fullName: '',
                        email: '',
                        phone: '',
                        businessName: '',
                        password: '',
                        confirmPassword: '',
                    }}
                    validationSchema={signupSchema}
                    onSubmit={(values, { setSubmitting }) => {
                        dispatch(loadingToggleAction(true));

                        dispatch(
                            signupAction(
                                {
                                    name: values.fullName,
                                    email: values.email,
                                    phone: values.phone,
                                    businessName: values.businessName,
                                    preference,
                                    password: values.password,
                                },
                                navigate
                            )
                        );

                        setSubmitting(false);
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form>

                            {/* All fields in single column */}

                            <div className="d-flex flex-column gap-3">

                                <FormField
                                    name="fullName"
                                    label="Full name"
                                    placeholder="Ayesha Khan"
                                />

                                <FormField
                                    name="email"
                                    label="Email"
                                    type="email"
                                    placeholder="ayesha@gmail.com"
                                />

                                <FormField
                                    name="phone"
                                    label="Phone number"
                                    type="tel"
                                    placeholder="0324 9351851"
                                />

                                <FormField
                                    name="businessName"
                                    label="Business name (optional)"
                                    placeholder="Ayesha Store"
                                />

                                <FormField
                                    name="password"
                                    label="Password"
                                    type="password"
                                    placeholder="Password"
                                />

                                <FormField
                                    name="confirmPassword"
                                    label="Confirm password"
                                    type="password"
                                    placeholder="Confirm password"
                                />

                            </div>

                            {/* WhatsApp Information */}

                            <div className="mt-4">
                                <InfoBand
                                    title="Looking for a student, instructor or HR account?"
                                    text="These are created by the UDevs admin."
                                >
                                    <a
                                        className="btn btn-whatsapp btn-sm text-nowrap"
                                        href="https://wa.me/923249351851"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        WhatsApp 0324 9351851
                                    </a>
                                </InfoBand>
                            </div>

                            {/* Meta-style Terms and Policies */}

                            <div className="mt-3 mb-4">

                                <p className="small mb-3">
                                    By tapping Register, you agree to create
                                    an account and to UDevs'{' '}
                                    <Link to="/terms">
                                        Terms
                                    </Link>
                                    ,{' '}
                                    <Link to="/privacy-policy">
                                        Privacy Policy
                                    </Link>
                                    {' '}and{' '}
                                    <Link to="/cookies-policy">
                                        Cookies Policy
                                    </Link>.
                                </p>

                                <p className="small text-muted mb-0">
                                    Our Privacy Policy describes how we use
                                    the information that we collect when
                                    you create an account. We use this
                                    information to provide, personalise
                                    and improve our services.
                                </p>

                            </div>

                            {/* Register Button */}

                            <button
                                type="submit"
                                className="btn btn-gradient auth-submit w-100"
                                disabled={showLoading || isSubmitting}
                            >
                                {showLoading ? 'Registering…' : 'Register'}
                            </button>

                        </Form>
                    )}
                </Formik>

                {/* Login */}

                <p className="auth-footer-link mt-4 text-center">
                    Already have an account?{' '}
                    <Link to={ROUTES.LOGIN}>
                        Log in
                    </Link>
                </p>

            </div>
        </main>
    );
};

export default Signup;
