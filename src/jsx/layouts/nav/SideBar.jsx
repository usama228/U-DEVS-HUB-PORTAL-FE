import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useScrollPosition } from "@n8tb1t/use-scroll-position";
import { ThemeContext } from "../../../context/ThemeContext";
import { Logout } from "../../../store/actions/AuthActions";
import { ROLE_MENUS } from "./roleMenus";
import { useRole } from "./useRole";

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
                  <i className={item.icon}></i>
                  <span className="nav-text">{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions (Log out), pinned to the bottom of the sidebar */}
        <ul className="metismenu udevs-sidebar-bottom">
          {actionItems.map((item) => (
            <li key={item.title}>
              <Link to="#" onClick={(e) => handleAction(e, item.action)}>
                <i className={item.icon}></i>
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
