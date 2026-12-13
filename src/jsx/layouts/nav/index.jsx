import NavHader from "./NavHader";
import Header from "./Header";
import SideBar from "./SideBar";

/** Logo bar + top header + sidebar. Used by MainLayout in src/jsx/index.jsx. */
const Nav = () => (
  <>
    <NavHader />
    {/* Title, actions, role chip and user menu: see Header.jsx / PageHeaderContext.jsx */}
    <Header />
    <SideBar />
  </>
);

export default Nav;
