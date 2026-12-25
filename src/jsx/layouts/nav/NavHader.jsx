import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { ROUTES } from "../../routes/paths";
import { navtoggle } from "../../../store/actions/AuthActions";
import logoMark from "../../../assets/images/udevs-mark.png";
import logoFull from "../../../assets/images/udevs-logo.png";

const COMPACT_STYLES = ["mini", "compact", "overlay", "modern"];

const NavHader = () => {
  const dispatch = useDispatch();
  const sideMenu = useSelector((state) => state.sideMenu);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const update = () => {
      const style = document.body.getAttribute("data-sidebar-style");
      setCompact(Boolean(sideMenu) || COMPACT_STYLES.includes(style));
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-sidebar-style"],
    });
    return () => observer.disconnect();
  }, [sideMenu]);

  const handleToggle = () => {
    dispatch(navtoggle());
  };

  return (
    <div className="nav-header">
      <Link to={ROUTES.DASHBOARD} className="brand-logo">
        {/* Compact mark only when the sidebar is collapsed/mini */}
        <img
          className="logo-abbr"
          src={logoMark}
          alt="UDevs"
          style={{ height: 36, width: "auto", display: compact ? "block" : "none" }}
        />
        {/* Full UDevs Hub logo when the sidebar is expanded */}
        <img
          src={logoFull}
          alt="UDevs Hub"
          style={{ height: 36, width: "auto", display: compact ? "none" : "block" }}
        />
      </Link>

      <div className="nav-control" onClick={handleToggle}>
        {/* Menu toggle: three-line bars icon (styled in _udevs-sidebar.scss) */}
        <div className={`hamburger udevs-bars ${sideMenu ? "is-active" : ""}`}>
          <span className="line"></span><span className="line"></span><span className="line"></span>
        </div>
      </div>
    </div>
  );
};

export default NavHader;
