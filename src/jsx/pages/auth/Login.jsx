import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';

import { ROUTES } from '../../routes/paths';
import {
    loadingToggleAction,
    loginAction,
} from '../../../store/actions/AuthActions';
import { DEMO_LOGIN, USE_MOCK } from '../../../services/AuthService';
import { FormField, FilterTabs } from '../../components/common';
import udevsLogo from '../../../assets/images/udevs-logo.png';

const ROLES = ['Student', 'Instructor', 'HR', 'Admin', 'Customer'];

const loginSchema = Yup.object({
    email: Yup.string().trim().required('Email is Required').email('Enter a valid email address'),
    password: Yup.string().required('Password is Required'),
});

const Login = () => {
    const [role, setRole] = useState(USE_MOCK ? 'Admin' : '');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { errorMessage, successMessage, showLoading } = useSelector((state) => state.auth);

    const roleTabs = ROLES.map((item) => ({ value: item, label: item }));

    return (
        <main className="auth-split">
            <section className="auth-split__panel">
                <Link to={ROUTES.HOME} className="auth-logo-box" aria-label="UDevs home">
                    <img src={udevsLogo} alt="UDevs" />
                </Link>
                <div className="auth-welcome">
                    <h1>Welcome back to UDevs<br />Hub</h1>
                    <p>Classes, attendance and recruitment in one place.</p>
                </div>
            </section>
            <section className="auth-split__main">
                <div className="auth-split__form">
                    <Link to={ROUTES.HOME} className="auth-mobile-logo" aria-label="UDevs home">
                        <img src={udevsLogo} alt="UDevs" />
                    </Link>
                    <h2 className="auth-form-title">Log in</h2>
                    <p className="auth-form-subtitle">Use the email you registered with.</p>
                    <div className="mb-3">
                        <FilterTabs tabs={roleTabs} value={role} onChange={setRole} />
                    </div>
                    {errorMessage && <div className="alert alert-danger" role="alert">{errorMessage}</div>}
                    {successMessage && <div className="alert alert-success" role="status">{successMessage}</div>}
                    <Formik
                        initialValues={{ email: DEMO_LOGIN.email, password: DEMO_LOGIN.password }}
                        validationSchema={loginSchema}
                        onSubmit={(values) => {
                            dispatch(loadingToggleAction(true));
                            dispatch(loginAction(values.email, values.password, role.toLowerCase(), navigate));
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form>
                                <FormField name="email" label="Email" type="email" placeholder="you@udevs.company" />
                                <FormField name="password" label="Password" type="password" placeholder="Password" />
                                <button type="submit" className="btn btn-gradient auth-submit w-100" disabled={showLoading || isSubmitting}>
                                    {showLoading ? 'Logging in…' : 'Log in'}
                                </button>
                            </Form>
                        )}
                    </Formik>
                    <p className="auth-footer-link">
                        New here? <Link to={ROUTES.SIGNUP}>Create an account</Link> to order services or courses
                    </p>
                </div>
            </section>
        </main>
    );
};

export default Login;
