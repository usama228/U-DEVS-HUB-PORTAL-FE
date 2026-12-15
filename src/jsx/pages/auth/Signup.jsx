import { ROUTES } from '../../routes/paths';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { connect, useDispatch } from 'react-redux';
import {
  loadingToggleAction,
  signupAction,
} from '../../../store/actions/AuthActions';
import "./Auth.css";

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
    <main className="auth-page signup-page">
      <div className="signup-card">
        <h1 className="auth-title">Create your account</h1>
        <div className="signup-preference">
          <span>I want:</span>
          <div className="role-tabs" style={{ margin: 0 }}>
            {['Services', 'Courses', 'Both'].map((item) => (
              <button
                type="button"
                key={item}
                className={`role-tab ${preference === item ? 'active' : ''}`}
                onClick={() => setPreference(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {props.errorMessage && <div className="auth-message">{props.errorMessage}</div>}
        {props.successMessage && <div className="auth-message">{props.successMessage}</div>}
        <form onSubmit={onSignUp} noValidate>
          <div className="signup-grid">
            <div className="signup-field-group">
              <label className="auth-field">
                <span className="auth-field-label">Full name</span>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ayesha Khan" />
              </label>
              {errors.fullName && <span className="auth-error">{errors.fullName}</span>}
            </div>
            <div className="signup-field-group">
              <label className="auth-field">
                <span className="auth-field-label">Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ayesha@gmail.com" />
              </label>
              {errors.email && <span className="auth-error">{errors.email}</span>}
            </div>
            <div className="signup-field-group">
              <label className="auth-field">
                <span className="auth-field-label">Phone number</span>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0324 9351851" />
              </label>
              {errors.phone && <span className="auth-error">{errors.phone}</span>}
            </div>
            <div className="signup-field-group">
              <label className="auth-field">
                <span className="auth-field-label">Business name (optional)</span>
                <input type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Ayesha Store" />
              </label>
            </div>
            <div className="signup-field-group">
              <label className="auth-field">
                <span className="auth-field-label">Password</span>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </label>
              {errors.password && <span className="auth-error">{errors.password}</span>}
            </div>
            <div className="signup-field-group">
              <label className="auth-field">
                <span className="auth-field-label">Confirm password</span>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
              </label>
              {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
            </div>
          </div>
          <div className="signup-info">
            Looking for a student, instructor or HR account? These are created by the UDevs admin. Contact us on WhatsApp 03249351851.
          </div>
          <button type="submit" className="auth-submit">Register</button>
        </form>
        <p className="auth-bottom-link">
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

