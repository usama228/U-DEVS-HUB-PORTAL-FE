import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Dropdown } from "react-bootstrap";

import { Logout } from "../../../store/actions/AuthActions";
import { ROLE_MENUS, ROLE_HEADER_LINKS, rolePages } from "./roleMenus";
import { useRole } from "./useRole";
import { usePageHeaderConfig } from "./PageHeaderContext";
import { useCurrentUser } from "./useCurrentUser";
import Avatar from "../../components/common/Avatar";

/**
 * UDevs Hub top header: title on the left; page actions, icon links, then avatar and user name. The role is shown on the Settings / Profile page.
 *
 * The header is dynamic. By default the title is the name of the sidebar item for the current URL.
 * A page can change it with usePageHeader() from ./PageHeaderContext:
 *
 *   usePageHeader({ title: 'Users', subtitle: '...', actions: <button ...>Add user</button> });
 */

/** Sidebar item or header link matching the current URL, e.g. "/student/class-timings" -> { title: "Class timings", ... } */
const findMenuItem = (pathname) => {
	for (const role of Object.keys(ROLE_MENUS)) {
		const match = rolePages(role).find((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
		if (match) return match;
	}
	return null;
};

const Header = () => {
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const role = useRole();
	const { name: userName, photo: userPhoto } = useCurrentUser();
	const config = usePageHeaderConfig();

	// Stick the header to the top after scrolling
	const [headerFix, setHeaderFix] = useState(false);
	useEffect(() => {
		const onScroll = () => setHeaderFix(window.scrollY > 50);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const title = config.title ?? findMenuItem(pathname)?.title ?? "Dashboard";
	const showUser = config.showUser ?? true;
	const profileItem = (ROLE_MENUS[role] || []).find((item) => item.to?.endsWith("/profile"));
	const headerLinks = ROLE_HEADER_LINKS[role] || [];

	return (
		<div className={`header udevs-header ${headerFix ? "sticky" : ""}`}>
			<div className="header-content">
				<nav className="navbar navbar-expand">
					<div className="collapse navbar-collapse justify-content-between">
						<div className="header-left">
							<div>
								<h1 className="udevs-header-title">{title}</h1>
								{config.subtitle && <p className="udevs-header-subtitle">{config.subtitle}</p>}
							</div>
						</div>

						<div className="udevs-header-right">
							{config.actions && <div className="udevs-header-actions">{config.actions}</div>}

							{/* Icon links for this role, e.g. admin Settings (see ROLE_HEADER_LINKS in roleMenus.js) */}
							{headerLinks.map((link) => (
								<Link
									key={link.to}
									to={link.to}
									className={`udevs-header-icon ${pathname.startsWith(link.to) ? "is-active" : ""}`}
									title={link.title}
									aria-label={link.title}
								>
									<i className={link.icon} />
								</Link>
							))}

							{showUser && (
								<Dropdown align="end">
									<Dropdown.Toggle as="button" type="button" className="udevs-user-toggle">
										<Avatar name={userName} src={userPhoto} />
										<span className="udevs-user-name">{userName}</span>
									</Dropdown.Toggle>
									<Dropdown.Menu className="udevs-user-menu">
										{profileItem && (
											<Dropdown.Item as={Link} to={profileItem.to}>
												<i className="fa-solid fa-user me-2" /> Profile
											</Dropdown.Item>
										)}
										{headerLinks.map((link) => (
											<Dropdown.Item key={link.to} as={Link} to={link.to}>
												<i className={`${link.icon} me-2`} /> {link.title}
											</Dropdown.Item>
										))}
										<Dropdown.Item as="button" onClick={() => dispatch(Logout(navigate))}>
											<i className="fa-solid fa-right-from-bracket me-2" /> Log out
										</Dropdown.Item>
									</Dropdown.Menu>
								</Dropdown>
							)}
						</div>
					</div>
				</nav>
			</div>
		</div>
	);
};

export default Header;
