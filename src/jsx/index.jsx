import { useContext } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
/// Css
import "./index.css";
import "./chart.css";
/// Layout
import Nav from "./layouts/nav";
import Footer from "./layouts/Footer";
import ScrollToTop from "./layouts/ScrollToTop";
import { ThemeContext } from "../context/ThemeContext";
/// Template dashboard: shown on role overviews until each real overview page is built
import Home from "./components/Dashboard/Home";
/// Error pages
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import Error500 from "./pages/Error500";
/// Role based portal (UDevs Hub)
import { ROLE_LIST, rolePages } from "./layouts/nav/roleMenus";
import { RequireRole, RoleHome, ComingSoon } from "./layouts/RoleRoutes";
import { PageHeaderProvider } from "./layouts/nav/PageHeaderContext";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminSettings from "./pages/admin/AdminSettings";
/// Toast notifications (used by pages: toast.success(...), toast.error(...))
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * Pages that are built. Key = route path from roleMenus.js, value = page component.
 * When you build a page: import it above and add one line here.
 * Menu items without an entry show <ComingSoon />.
 */
const PAGES = {
  '/admin/overview': <AdminOverview />,
  '/admin/settings': <AdminSettings />,
};

/** Page for one sidebar item: the built page, the template dashboard for overviews, or Coming soon. */
const pageFor = (item) => {
  if (PAGES[item.to]) return PAGES[item.to];
  if (item.to.endsWith('/overview')) return <Home />;
  return <ComingSoon title={item.title} />;
};

const Markup = () => {
  return (
    <PageHeaderProvider>
      <Routes>
        <Route path='/page-error-403' element={<Error403 />} />
        <Route path='/page-error-404' element={<Error404 />} />
        <Route path='/page-error-500' element={<Error500 />} />
        {/* After login every user lands on their own role's overview */}
        <Route path='/' element={<RoleHome />} />
        <Route path='/dashboard' element={<RoleHome />} />
        <Route element={<MainLayout />}>
          {/* One route per sidebar item and header link (see layouts/nav/roleMenus.js) */}
          {ROLE_LIST.map((role) => (
            <Route key={role} element={<RequireRole role={role} />}>
              {rolePages(role).map((item) => (
                <Route key={item.to} path={item.to} element={pageFor(item)} />
              ))}
            </Route>
          ))}
        </Route>
        <Route path='*' element={<Error404 />} />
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
      <div className="content-body" style={{ minHeight: window.screen.height + 20 }}>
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
