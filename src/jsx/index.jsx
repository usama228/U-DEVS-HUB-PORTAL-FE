import { useContext } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
/// Css
import "./index.css";
import "./chart.css";
/// Layout
import Nav from "./layouts/nav";
import Footer from "./layouts/Footer";
import ScrollToTop from "./layouts/ScrollToTop";
import { ThemeContext } from "../context/ThemeContext";
import { RequireRole, RoleHome } from "./layouts/RoleRoutes";
import { PageHeaderProvider } from "./layouts/nav/PageHeaderContext";
import { ROLE_LIST } from "./layouts/nav/roleMenus";
import { ROUTES } from "./routes/paths";
/// Toast notifications (used by pages: toast.success(...), toast.error(...))
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/// Pages (one file per screen; each person edits only their own page file)
// public
import Services from "./pages/public/Services";
// errors
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import Error500 from "./pages/Error500";
// admin
import AdminOverview from "./pages/admin/AdminOverview";
import AdminActivityLog from "./pages/admin/AdminActivityLog";
import AdminAddCandidate from "./pages/admin/AdminAddCandidate";
import AdminAddUser from "./pages/admin/AdminAddUser";
import AdminAiAssistant from "./pages/admin/AdminAiAssistant";
import AdminAttendance from "./pages/admin/AdminAttendance";
import AdminClasses from "./pages/admin/AdminClasses";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminEnrollments from "./pages/admin/AdminEnrollments";
import AdminRecruitment from "./pages/admin/AdminRecruitment";
import AdminServices from "./pages/admin/AdminServices";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminUsers from "./pages/admin/AdminUsers";
// hr
import HrOverview from "./pages/hr/HrOverview";
import HrActivityLog from "./pages/hr/HrActivityLog";
import HrAddCandidate from "./pages/hr/HrAddCandidate";
import HrAiAssistant from "./pages/hr/HrAiAssistant";
import HrPeople from "./pages/hr/HrPeople";
import HrRecruitment from "./pages/hr/HrRecruitment";
// instructor
import InstructorOverview from "./pages/instructor/InstructorOverview";
import InstructorAiAssistant from "./pages/instructor/InstructorAiAssistant";
import InstructorAttendance from "./pages/instructor/InstructorAttendance";
import InstructorClasses from "./pages/instructor/InstructorClasses";
import InstructorProfile from "./pages/instructor/InstructorProfile";
import InstructorStudents from "./pages/instructor/InstructorStudents";
// student
import StudentOverview from "./pages/student/StudentOverview";
import StudentAiAssistant from "./pages/student/StudentAiAssistant";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentClassTimings from "./pages/student/StudentClassTimings";
import StudentCourses from "./pages/student/StudentCourses";
import StudentEnrollments from "./pages/student/StudentEnrollments";
import StudentProfile from "./pages/student/StudentProfile";
// customer
import CustomerOverview from "./pages/customer/CustomerOverview";
import CustomerAiAssistant from "./pages/customer/CustomerAiAssistant";
import CustomerCourses from "./pages/customer/CustomerCourses";
import CustomerProfile from "./pages/customer/CustomerProfile";
import CustomerServices from "./pages/customer/CustomerServices";

/**
 * Logged-in routes, per role. Every screen already has a page file (a placeholder until it is built).
 * Only the leads edit this file. The team edits their own page file in src/jsx/pages/<role>/.
 * Public pages for visitors who are not logged in are in src/App.jsx.
 */
const ROLE_ROUTES = {
  admin: [
    { path: ROUTES.ADMIN_OVERVIEW, element: <AdminOverview /> },
    { path: ROUTES.ADMIN_ACTIVITY_LOG, element: <AdminActivityLog /> },
    { path: ROUTES.ADMIN_USERS_ADD, element: <AdminAddUser /> },
    { path: ROUTES.ADMIN_USERS_EDIT, element: <AdminAddUser /> }, // same form, filled in
    { path: ROUTES.ADMIN_AI_ASSISTANT, element: <AdminAiAssistant /> },
    { path: ROUTES.ADMIN_ATTENDANCE, element: <AdminAttendance /> },
    { path: ROUTES.ADMIN_CLASSES, element: <AdminClasses /> },
    { path: ROUTES.ADMIN_COURSES, element: <AdminCourses /> },
    { path: ROUTES.ADMIN_ENROLLMENTS, element: <AdminEnrollments /> },
    { path: ROUTES.ADMIN_RECRUITMENT, element: <AdminRecruitment /> },
    { path: ROUTES.ADMIN_RECRUITMENT_ADD, element: <AdminAddCandidate /> },
    { path: ROUTES.ADMIN_SERVICES, element: <AdminServices /> },
    { path: ROUTES.ADMIN_SETTINGS, element: <AdminSettings /> },
    { path: ROUTES.ADMIN_USERS, element: <AdminUsers /> },
  ],
  hr: [
    { path: ROUTES.HR_OVERVIEW, element: <HrOverview /> },
    { path: ROUTES.HR_ACTIVITY_LOG, element: <HrActivityLog /> },
    { path: ROUTES.HR_AI_ASSISTANT, element: <HrAiAssistant /> },
    { path: ROUTES.HR_PEOPLE, element: <HrPeople /> },
    { path: ROUTES.HR_RECRUITMENT, element: <HrRecruitment /> },
    { path: ROUTES.HR_RECRUITMENT_ADD, element: <HrAddCandidate /> },
  ],
  instructor: [
    { path: ROUTES.INSTRUCTOR_OVERVIEW, element: <InstructorOverview /> },
    { path: ROUTES.INSTRUCTOR_AI_ASSISTANT, element: <InstructorAiAssistant /> },
    { path: ROUTES.INSTRUCTOR_ATTENDANCE, element: <InstructorAttendance /> },
    { path: ROUTES.INSTRUCTOR_CLASSES, element: <InstructorClasses /> },
    { path: ROUTES.INSTRUCTOR_PROFILE, element: <InstructorProfile /> },
    { path: ROUTES.INSTRUCTOR_STUDENTS, element: <InstructorStudents /> },
  ],
  student: [
    { path: ROUTES.STUDENT_OVERVIEW, element: <StudentOverview /> },
    { path: ROUTES.STUDENT_AI_ASSISTANT, element: <StudentAiAssistant /> },
    { path: ROUTES.STUDENT_ATTENDANCE, element: <StudentAttendance /> },
    { path: ROUTES.STUDENT_CLASS_TIMINGS, element: <StudentClassTimings /> },
    { path: ROUTES.STUDENT_COURSES, element: <StudentCourses /> },
    { path: ROUTES.STUDENT_ENROLLMENTS, element: <StudentEnrollments /> },
    { path: ROUTES.STUDENT_PROFILE, element: <StudentProfile /> },
  ],
  customer: [
    { path: ROUTES.CUSTOMER_OVERVIEW, element: <CustomerOverview /> },
    { path: ROUTES.CUSTOMER_AI_ASSISTANT, element: <CustomerAiAssistant /> },
    { path: ROUTES.CUSTOMER_COURSES, element: <CustomerCourses /> },
    { path: ROUTES.CUSTOMER_PROFILE, element: <CustomerProfile /> },
    { path: ROUTES.CUSTOMER_SERVICES, element: <CustomerServices /> },
  ],
};

const Markup = () => {
  return (
    <PageHeaderProvider>
      <Routes>
        <Route path={ROUTES.ERROR_403} element={<Error403 />} />
        <Route path={ROUTES.ERROR_404} element={<Error404 />} />
        <Route path={ROUTES.ERROR_500} element={<Error500 />} />

        {/* Already logged in: home, dashboard, login and sign up go to the user's own overview */}
        <Route path={ROUTES.HOME} element={<RoleHome />} />
        <Route path={ROUTES.DASHBOARD} element={<RoleHome />} />
        <Route path={ROUTES.LOGIN} element={<RoleHome />} />
        <Route path={ROUTES.SIGNUP} element={<RoleHome />} />
        {/* Public services page stays open after login */}
        <Route path={ROUTES.SERVICES} element={<Services />} />

        <Route element={<MainLayout />}>
          {ROLE_LIST.map((role) => (
            <Route key={role} element={<RequireRole role={role} />}>
              {ROLE_ROUTES[role].map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
              ))}
            </Route>
          ))}
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.ERROR_404} replace />} />
      </Routes>
      <ScrollToTop />
    </PageHeaderProvider>
  );
};

/** Sidebar + header + page content + footer. */
function MainLayout() {
  const sideMenu = useSelector(state => state.sideMenu);
  const { sidebariconHover } = useContext(ThemeContext);
  return (
    <div id="main-wrapper" className={`show ${sidebariconHover ? "iconhover-toggle" : ""} ${sideMenu ? "menu-toggle" : ""}`}>
      <Nav />
      {/* Fill the visible window; 44px is the footer's height (_udevs-header.scss), so short pages show it without scrolling */}
      <div className="content-body" style={{ minHeight: 'calc(100vh - 44px)' }}>
        <div className="container-fluid">
          <Outlet />
        </div>
      </div>
      <Footer changeFooter="out-footer style-2" />
      <ToastContainer position="top-right" autoClose={3000} newestOnTop />
    </div>
  );
}

export default Markup;
