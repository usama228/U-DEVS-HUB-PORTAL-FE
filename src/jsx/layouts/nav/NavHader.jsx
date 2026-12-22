import { ROUTES } from "../../routes/paths";
/// React router dom
import { Link } from "react-router-dom";
import { useDispatch , useSelector} from "react-redux";
import { navtoggle } from "../../../store/actions/AuthActions";
import logoMark from "../../../assets/images/udevs-mark.png";
import logoWordmark from "../../../assets/images/udevs-wordmark.png";

const NavHader = () => {
  const dispatch = useDispatch();
  const sideMenu = useSelector(state => state.sideMenu);
  const handleToogle = () => {
   	dispatch(navtoggle());
  };
  return (
    <div className="nav-header">
      <Link to={ROUTES.DASHBOARD} className="brand-logo">
          {/* Icon only: shown alone when the sidebar is collapsed */}
          <img className="logo-abbr" src={logoMark} alt="UDevs" style={{ height: 40, width: "auto" }} />
          {/* Wordmark: hidden when the sidebar is collapsed */}
          <div className="brand-title" style={{ marginLeft: 6 }}>
            <img src={logoWordmark} alt="UDevs Hub" style={{ height: 16, width: "auto", display: "block" }} />
          </div>
      </Link>

      <div
          className="nav-control"
          onClick={() => {
              handleToogle()
          }}
      >
        {/* Menu toggle: three-line bars icon (styled in _udevs-sidebar.scss) */}
        <div className={`hamburger udevs-bars ${sideMenu ? "is-active" : ""}`}>
            <span className="line"></span><span className="line"></span><span className="line"></span>
        </div>
      </div>
    </div>
  );
};

export default NavHader;
