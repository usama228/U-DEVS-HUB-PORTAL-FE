import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useScrollPosition } from "@n8tb1t/use-scroll-position";
import { ThemeContext } from "../../../context/ThemeContext";
import { Logout } from "../../../store/actions/AuthActions";
import { ROLE_MENUS, ROLE_LIST, ROLE_LABELS, roleHomePath } from "./roleMenus";
import { useRole, useHasAuthRole, DEV_ROLE_KEY } from "./useRole";

const SideBar = () => {
  const {
    iconHover,
    sidebarposition,
    headerposition,
    sidebarLayout,
    ChangeIconSidebar,
  } = useContext(ThemeContext);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const role = useRole();
  const menu = ROLE_MENUS[role] || [];
  const pageItems = menu.filter((item) => item.to);
  const actionItems = menu.filter((item) => item.action);

  // Hamburger button (in NavHader) collapses / expands the sidebar
  useEffect(() => {
    const btn = document.querySelector(".nav-control");
    const wrapper = document.querySelector("#main-wrapper");
    if (!btn || !wrapper) return undefined;
    const toggle = () => wrapper.classList.toggle("menu-toggle");
    btn.addEventListener("click", toggle);
    return () => btn.removeEventListener("click", toggle);
  }, []);

  // Horizontal layout: hide sidebar on scroll (template behaviour)
  const [hideOnScroll, setHideOnScroll] = useState(true);
  useScrollPosition(
    ({ prevPos, currPos }) => {
      const isShow = currPos.y > prevPos.y;
      if (isShow !== hideOnScroll) setHideOnScroll(isShow);
    },
    [hideOnScroll]
  );

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  const handleAction = (event, action) => {
    event.preventDefault();
    if (action === "logout") {
      dispatch(Logout(navigate));
    }
  };

  // Switch profile (preview each role's portal until the backend sends real roles)
  const hasAuthRole = useHasAuthRole();
  const canSwitchProfile = import.meta.env.DEV && !hasAuthRole;
  const [showProfiles, setShowProfiles] = useState(false);

  const toggleProfiles = (event) => {
    event.preventDefault();
    setShowProfiles((open) => !open);
  };

  const handleSwitchProfile = (event, newRole) => {
    event.preventDefault();
    setShowProfiles(false);
    localStorage.setItem(DEV_ROLE_KEY, newRole);
    navigate(roleHomePath(newRole));
  };

  return (
    <div
      onMouseEnter={() => ChangeIconSidebar(true)}
      onMouseLeave={() => ChangeIconSidebar(false)}
      className={`dlabnav ${iconHover} ${
        sidebarposition.value === "fixed" &&
        sidebarLayout.value === "horizontal" &&
        headerposition.value === "static"
          ? hideOnScroll > 120
            ? "fixed"
            : ""
          : ""
      }`}
    >
      <div className="dlabnav-scroll udevs-sidebar">
        {/* Page links */}
        <ul className="metismenu" id="menu">
          {pageItems.map((item) => {
            const active = isActive(item.to);
            return (
              <li key={item.title} className={active ? "mm-active" : ""}>
                <Link to={item.to} className={active ? "mm-active" : ""}>
                  <span className="udevs-menu-dot" aria-hidden="true" />
                  <span className="nav-text">{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bottom block: Switch profile + Log out, pinned to the bottom of the sidebar */}
        <ul className="metismenu udevs-sidebar-bottom">
          {/* Switch profile: only while the backend does not send a real role (development) */}
          {canSwitchProfile && (
            <li className={`udevs-profile-switch ${showProfiles ? "is-open" : ""}`}>
              {showProfiles && (
                <ul className="udevs-profile-list">
                  {ROLE_LIST.map((r) => (
                    <li key={r}>
                      <Link
                        to="#"
                        className={r === role ? "is-current" : ""}
                        onClick={(e) => handleSwitchProfile(e, r)}
                      >
                        <span>{ROLE_LABELS[r]}</span>
                        {r === role && <i className="fa-solid fa-check"></i>}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link to="#" onClick={toggleProfiles}>
                <span className="udevs-menu-dot" aria-hidden="true" />
                <span className="nav-text">
                  Switch profile <small className="udevs-profile-current">({ROLE_LABELS[role]})</small>
                </span>
              </Link>
            </li>
          )}

          {actionItems.map((item) => (
            <li key={item.title}>
              <Link to="#" onClick={(e) => handleAction(e, item.action)}>
                <span className="udevs-menu-dot" aria-hidden="true" />
                <span className="nav-text">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SideBar;
