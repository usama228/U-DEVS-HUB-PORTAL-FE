import { ROUTES } from '../../routes/paths';
import { useState } from 'react'
import { connect, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import {
	loadingToggleAction, loginAction,
} from '../../../store/actions/AuthActions';
import { DEMO_LOGIN } from '../../../services/AuthService';
import udevsLogo from "../../../assets/images/udevs-logo.png";
import "./Auth.css";

function Login(props) {
	const [email, setEmail] = useState(DEMO_LOGIN.email);
	let errorsObj = { email: '', password: '' };
	const [errors, setErrors] = useState(errorsObj);
	const [password, setPassword] = useState(DEMO_LOGIN.password);
	const [role, setRole] = useState('Admin');

	const dispatch = useDispatch();
	const navigate = useNavigate()
	function onLogin(e) {
		e.preventDefault();
		let error = false;
		const errorObj = { ...errorsObj };
		if (email === '') {
			errorObj.email = 'Email is Required';
			error = true;
		}
		if (password === '') {
			errorObj.password = 'Password is Required';
			error = true;
		}
		setErrors(errorObj);
		if (error) {
			return;
		}
		dispatch(loadingToggleAction(true));
		dispatch(loginAction(email, password, role.toLowerCase(), navigate));
	}

	return (
		<main className="auth-page auth-login">
			<section className="auth-hero">
				<img className="auth-hero-logo" src={udevsLogo} alt="UDevs" />
				<h1 className="auth-hero-title">Welcome back to UDevs<br />Hub</h1>
			</section>
			<section className="auth-panel">
				<div className="auth-login-card">
					<h2 className="auth-title">Log in</h2>
					<p className="auth-subtitle">Use the email you registered with.</p>
					<div className="role-tabs" aria-label="Account type">
						{['Student', 'Instructor', 'HR', 'Admin', 'Customer'].map((item) => (
							<button
								type="button"
								key={item}
								className={`role-tab ${role === item ? 'active' : ''}`}
								onClick={() => setRole(item)}
							>
								{item}
							</button>
						))}
					</div>
					<p className="auth-subtitle">Demo login for testing. Pick a role to open its dashboard.</p>
					{props.errorMessage && <div className="auth-message">{props.errorMessage}</div>}
					{props.successMessage && <div className="auth-message">{props.successMessage}</div>}
					<form onSubmit={onLogin} noValidate>
						<label className="auth-field">
							<span className="auth-field-label">Email</span>
							<input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@udevs.company"
							/>
						</label>
						{errors.email && <span className="auth-error">{errors.email}</span>}
						<label className="auth-field">
							<span className="auth-field-label">Password</span>
							<input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="••••••••"
							/>
						</label>
						{errors.password && <span className="auth-error">{errors.password}</span>}
						<button type="submit" className="auth-submit" disabled={props.showLoading}>
							{props.showLoading ? 'Logging in…' : 'Log in'}
						</button>
					</form>
					<p className="auth-bottom-link">
						New here? <Link to={ROUTES.SIGNUP}>Create an account</Link> to order services or courses
					</p>
				</div>
			</section>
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
export default connect(mapStateToProps)(Login);
