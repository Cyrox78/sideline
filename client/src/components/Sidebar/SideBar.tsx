import "./SideBar.css";

import { navItems } from "../../routePaths";
import NavElement from "./NavElement";

const SideBar = () => {
  console.log(navItems);
  return (
    <div className="sidebar">
      <div className="sidebar-heading">
        <h1>Sideline</h1>
      </div>
      <div className="navbar">
        {navItems.map((route) => (
          <NavElement key={route.path} route={route} />
        ))}
      </div>
    </div>
  );
};

export default SideBar;
