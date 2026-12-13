import { lazy, Suspense, useEffect } from 'react';
/// Components
import Index from './jsx/index';
import { connect, useDispatch } from 'react-redux';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from './jsx/routes/paths';
// action
import {
    checkAutoLogin,
    // isLogin 
} from './services/AuthService';
import { isAuthenticated } from './store/selectors/AuthSelectors';
/// Style
import './assets/vendor/swiper/css/swiper-bundle.min.css';
import "./assets/scss/main.scss";

// Public pages (visitors who are not logged in)
const Landing = lazy(() => import('./jsx/pages/public/Landing'));
const Services = lazy(() => import('./jsx/pages/public/Services'));
const Login = lazy(() => import('./jsx/pages/auth/Login'));
const SignUp = lazy(() => import('./jsx/pages/auth/Signup'));

function withRouter(Component) {
    function ComponentWithRouterProp(props) {
        let location = useLocation();
        let navigate = useNavigate();
        let params = useParams();

        return (
            <Component
                {...props}
                router={{ location, navigate, params }}
            />
        );
    }

    return ComponentWithRouterProp;
}

function App(props) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        checkAutoLogin(dispatch, navigate);
    }, []);

    // Not logged in: only the public pages. Any other URL goes to the login page.
    let routeblog = (
        <Routes>
            <Route path={ROUTES.HOME} element={<Landing />} />
            <Route path={ROUTES.SERVICES} element={<Services />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.SIGNUP} element={<SignUp />} />
            <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
        </Routes>
    );
    if (props.isAuthenticated) {
        return (
            <>
                <Suspense fallback={
                    <div id="preloader">
                        <div className="sk-three-bounce">
                            <div className="sk-child sk-bounce1"></div>
                            <div className="sk-child sk-bounce2"></div>
                            <div className="sk-child sk-bounce3"></div>
                        </div>
                    </div>
                }
                >
                    <Index />
                </Suspense>
            </>
        );

    } else {
        return (
            <div className="vh-100">
                <Suspense fallback={
                    <div id="preloader">
                        <div className="sk-three-bounce">
                            <div className="sk-child sk-bounce1"></div>
                            <div className="sk-child sk-bounce2"></div>
                            <div className="sk-child sk-bounce3"></div>
                        </div>
                    </div>
                }
                >
                    {routeblog}
                </Suspense>
            </div>
        );
    }
};

const mapStateToProps = (state) => {
    return {
        isAuthenticated: isAuthenticated(state),
    };
};

export default withRouter(connect(mapStateToProps)(App)); 