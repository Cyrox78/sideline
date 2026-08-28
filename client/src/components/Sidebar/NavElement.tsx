import { Link } from "react-router-dom";
import type { NavItem } from "../../routePaths";

import "./SideBar.css";

const NavElement = ({ route }: { route: NavItem }) => {
  const Icon = route.icon;

  return (
    <div className="navbar-element">
      <Link to={route.path}>
        <Icon /> {route.label}
      </Link>
    </div>
  );
};

export default NavElement;
