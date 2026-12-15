import { ROUTES } from '../../routes/paths';
import { useState } from 'react'
import { connect, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import {
	loadingToggleAction, loginAction,
} from '../../../store/actions/AuthActions';
import { DEMO_LOGIN, USE_MOCK } from '../../../services/AuthService';
import udevsLogo from "../../../assets/images/udevs-logo.png";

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
		<main className="container-fluid p-0">
			<div className="row g-0 min-vh-100">
				<section className="col-md-6 d-flex flex-column justify-content-end p-5 bg-primary text-white position-relative">
					<img className="d-none d-md-block position-absolute top-0 start-0 m-5 bg-white rounded p-2" src={udevsLogo} alt="UDevs" width="120" />
					<img className="d-md-none align-self-start mb-5 bg-white rounded p-2" src={udevsLogo} alt="UDevs" width="120" />
					<h1 className="fs-2 fw-bold text-white">Welcome back to UDevs<br />Hub</h1>
					<p className="fs-5 text-white">Classes, attendance and recruitment in one place.</p>
				</section>
				<section className="col-md-6 d-flex align-items-center justify-content-center p-4">
					<div className="container">
						<h2 className="h2 fw-bold mb-3">Log in</h2>
						<p className="text-muted mb-4">Use the email you registered with.</p>
						<div className="btn-group flex-wrap mb-4" role="group" aria-label="Account type">
							{['Student', 'Instructor', 'HR', 'Admin', 'Customer'].map((item) => (
								<button
									type="button"
									key={item}
									className={`btn btn-sm ${role === item ? 'btn-primary' : 'btn-outline-primary'}`}
									onClick={() => setRole(item)}
								>
									{item}
								</button>
							))}
						</div>
						{props.errorMessage && <div className="alert alert-danger" role="alert">{props.errorMessage}</div>}
						{props.successMessage && <div className="alert alert-success" role="status">{props.successMessage}</div>}
						<form onSubmit={onLogin} noValidate>
							<div className="mb-3">
								<label className="form-label" htmlFor="login-email">Email</label>
								<input
									id="login-email"
									className="form-control"
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="you@udevs.company"
								/>
								{errors.email && <span className="text-danger small">{errors.email}</span>}
							</div>
							<div className="mb-3">
								<label className="form-label" htmlFor="login-password">Password</label>
								<input
									id="login-password"
									className="form-control"
									type="password"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									placeholder="Password"
								/>
								{errors.password && <span className="text-danger small">{errors.password}</span>}
							</div>
							<button type="submit" className="btn btn-primary w-100" disabled={props.showLoading}>
								{props.showLoading ? 'Logging in…' : 'Log in'}
							</button>
						</form>
						<p className="text-center text-muted mt-4">
							New here? <Link to={ROUTES.SIGNUP}>Create an account</Link> to order services or courses
						</p>
					</div>
				</section>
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
export default connect(mapStateToProps)(Login);
