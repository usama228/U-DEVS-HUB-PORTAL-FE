import { ROUTES } from '../../routes/paths';
import { useState } from 'react'
import { connect, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import {
	loadingToggleAction, loginAction,
} from '../../../store/actions/AuthActions';
import { DEMO_LOGIN, USE_MOCK } from '../../../services/AuthService';
import udevsLogo from "../../../assets/images/udevs-logo.png";
import './Login.css';

const ROLES = ['Student', 'Instructor', 'HR', 'Admin', 'Customer'];

function Login(props) {
	const [email, setEmail] = useState(DEMO_LOGIN.email);
	let errorsObj = { email: '', password: '' };
	const [errors, setErrors] = useState(errorsObj);
	const [password, setPassword] = useState(DEMO_LOGIN.password);
	const [role, setRole] = useState(USE_MOCK ? 'Admin' : '');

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
		<main className="udevs-login-page">
			<section className="udevs-login-left">
				<div className="udevs-login-logo-box">
					<img src={udevsLogo} alt="UDevs" />
				</div>
				<div className="udevs-login-welcome">
					<h1>Welcome back to UDevs<br />Hub</h1>
					<p>Classes, attendance and recruitment in one place.</p>
				</div>
			</section>
			<section className="udevs-login-right">
				<div className="udevs-login-form-wrap">
					<div className="udevs-login-mobile-logo">
						<img src={udevsLogo} alt="UDevs" />
					</div>
					<h2>Log in</h2>
					<p className="udevs-login-subtitle">Use the email you registered with.</p>
					<div className="udevs-role-group" role="group" aria-label="Account type">
						{ROLES.map((item) => (
							<button
								type="button"
								key={item}
								className={`udevs-role-pill ${role === item ? 'active' : ''}`}
								onClick={() => setRole(item)}
							>
								{item}
							</button>
						))}
					</div>
					{props.errorMessage && <div className="udevs-login-alert udevs-login-alert-error" role="alert">{props.errorMessage}</div>}
					{props.successMessage && <div className="udevs-login-alert udevs-login-alert-success" role="status">{props.successMessage}</div>}
					<form onSubmit={onLogin} noValidate>
						<div className="udevs-field">
							<label htmlFor="login-email">Email</label>
							<input
								id="login-email"
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@udevs.company"
							/>
							{errors.email && <span className="udevs-field-error">{errors.email}</span>}
						</div>
						<div className="udevs-field">
							<label htmlFor="login-password">Password</label>
							<input
								id="login-password"
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="Password"
							/>
							{errors.password && <span className="udevs-field-error">{errors.password}</span>}
						</div>
						<button type="submit" className="udevs-login-submit" disabled={props.showLoading}>
							{props.showLoading ? 'Logging in…' : 'Log in'}
						</button>
					</form>
					<p className="udevs-login-footer">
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
