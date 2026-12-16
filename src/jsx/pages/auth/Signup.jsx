import { ROUTES } from '../../routes/paths';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { connect, useDispatch } from 'react-redux';
import {
  loadingToggleAction,
  signupAction,
} from '../../../store/actions/AuthActions';
import './Signup.css';

const SERVICES = ['Services', 'Courses', 'Both'];

function Register(props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [preference, setPreference] = useState('Both');
  const errorsObj = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  };
  const [errors, setErrors] = useState(errorsObj);

  const dispatch = useDispatch();
  const navigate = useNavigate()
  function onSignUp(e) {
    e.preventDefault();
    let error = false;
    const errorObj = { ...errorsObj };
    if (!fullName.trim()) {
      errorObj.fullName = 'Full name is required';
      error = true;
    }
    if (!email.trim()) {
      errorObj.email = 'Email is required';
      error = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errorObj.email = 'Enter a valid email address';
      error = true;
    }
    if (!phone.trim()) {
      errorObj.phone = 'Phone number is required';
      error = true;
    }
    if (password.length < 6) {
      errorObj.password = 'Password must be at least 6 characters';
      error = true;
    }
    if (confirmPassword === '' || confirmPassword !== password) {
      errorObj.confirmPassword = confirmPassword === '' ? 'Confirm password is required' : 'Passwords do not match';
      error = true;
    }
    setErrors(errorObj);
    if (error) return;
    dispatch(loadingToggleAction(true));
    dispatch(signupAction({
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      businessName: businessName.trim(),
      preference,
      password,
    }, navigate));
  }
  return (
    <main className="udevs-signup-page">
      <div className="udevs-signup-container">
        <h1 className="udevs-signup-heading">Create your account</h1>
        <div className="udevs-service-row">
          <span>I want:</span>
          <div className="udevs-service-group" role="group" aria-label="What are you interested in?">
            {SERVICES.map((item) => (
              <button
                type="button"
                key={item}
                className={`udevs-service-pill ${preference === item ? 'active' : ''}`}
                onClick={() => setPreference(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {props.errorMessage && <div className="udevs-signup-alert udevs-signup-alert-error" role="alert">{props.errorMessage}</div>}
        {props.successMessage && <div className="udevs-signup-alert udevs-signup-alert-success" role="status">{props.successMessage}</div>}
        <form onSubmit={onSignUp} noValidate>
          <div className="udevs-signup-grid">
            <div className="udevs-sf-field">
              <input id="signup-name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder=" " />
              <label className="udevs-sf-label" htmlFor="signup-name">Full name</label>
              {errors.fullName && <span className="udevs-sf-error">{errors.fullName}</span>}
            </div>
            <div className="udevs-sf-field">
              <input id="signup-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder=" " />
              <label className="udevs-sf-label" htmlFor="signup-email">Email</label>
              {errors.email && <span className="udevs-sf-error">{errors.email}</span>}
            </div>
            <div className="udevs-sf-field">
              <input id="signup-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder=" " />
              <label className="udevs-sf-label" htmlFor="signup-phone">Phone number</label>
              {errors.phone && <span className="udevs-sf-error">{errors.phone}</span>}
            </div>
            <div className="udevs-sf-field">
              <input id="signup-business" type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder=" " />
              <label className="udevs-sf-label" htmlFor="signup-business">Business name (optional)</label>
            </div>
            <div className="udevs-sf-field">
              <input id="signup-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" " />
              <label className="udevs-sf-label" htmlFor="signup-password">Password</label>
              {errors.password && <span className="udevs-sf-error">{errors.password}</span>}
            </div>
            <div className="udevs-sf-field">
              <input id="signup-confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder=" " />
              <label className="udevs-sf-label" htmlFor="signup-confirm-password">Confirm password</label>
              {errors.confirmPassword && <span className="udevs-sf-error">{errors.confirmPassword}</span>}
            </div>
          </div>
          <div className="udevs-signup-notice">
            Looking for a student, instructor or HR account? These are created by the UDevs admin. Contact us on WhatsApp{' '}
            <a href="https://wa.me/923249351851" target="_blank" rel="noopener noreferrer">03249351851</a>.
          </div>
          <button type="submit" className="udevs-signup-submit" disabled={props.showLoading}>
            {props.showLoading ? 'Registering…' : 'Register'}
          </button>
        </form>
        <p className="udevs-signup-login-link">
          Already have an account? <Link to={ROUTES.LOGIN}>Log in</Link>
        </p>
      </div>
    </main>
  );
};

const mapStateToProps = (state) => {
  return {
    errorMessage: state.auth.errorMessage,
    successMessage: state.auth.successMessage,
    showLoading: state.auth.showLoading,
  };
};

export default connect(mapStateToProps)(Register);
