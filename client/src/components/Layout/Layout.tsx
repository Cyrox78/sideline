import { Outlet } from "react-router-dom";
import SideBar from "../Sidebar/SideBar.tsx";

import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">
      <SideBar />
      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  );
}
