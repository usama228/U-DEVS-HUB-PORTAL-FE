import { ROUTES } from '../../routes/paths';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { connect, useDispatch } from 'react-redux';
import {
  loadingToggleAction,
  signupAction,
} from '../../../store/actions/AuthActions';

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
    <main className="container py-5">
      <div className="card shadow-sm">
        <div className="card-body p-4 p-md-5">
          <h1 className="h2 fw-bold mb-4">Create your account</h1>
          <div className="d-flex align-items-center flex-wrap gap-2 mb-4">
            <span>I want:</span>
            <div className="btn-group" role="group" aria-label="What are you interested in?">
              {['Services', 'Courses', 'Both'].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`btn btn-sm ${preference === item ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setPreference(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          {props.errorMessage && <div className="alert alert-danger" role="alert">{props.errorMessage}</div>}
          {props.successMessage && <div className="alert alert-success" role="status">{props.successMessage}</div>}
          <form onSubmit={onSignUp} noValidate>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="signup-name">Full name</label>
                <input id="signup-name" className="form-control" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Ayesha Khan" />
                {errors.fullName && <span className="text-danger small">{errors.fullName}</span>}
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="signup-email">Email</label>
                <input id="signup-email" className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ayesha@gmail.com" />
                {errors.email && <span className="text-danger small">{errors.email}</span>}
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="signup-phone">Phone number</label>
                <input id="signup-phone" className="form-control" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0324 9351851" />
                {errors.phone && <span className="text-danger small">{errors.phone}</span>}
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="signup-business">Business name (optional)</label>
                <input id="signup-business" className="form-control" type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Ayesha Store" />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="signup-password">Password</label>
                <input id="signup-password" className="form-control" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                {errors.password && <span className="text-danger small">{errors.password}</span>}
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="signup-confirm-password">Confirm password</label>
                <input id="signup-confirm-password" className="form-control" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm password" />
                {errors.confirmPassword && <span className="text-danger small">{errors.confirmPassword}</span>}
              </div>
            </div>
            <div className="alert alert-info text-center mt-4 mb-3">
              Looking for a student, instructor or HR account? These are created by the UDevs admin. Contact us on WhatsApp 03249351851.
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={props.showLoading}>
              {props.showLoading ? 'Registering…' : 'Register'}
            </button>
          </form>
          <p className="text-center text-muted mt-4 mb-0">
            Already have an account? <Link to={ROUTES.LOGIN}>Log in</Link>
          </p>
        </div>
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

