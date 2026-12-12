
import { NavLink, Outlet } from "react-router-dom";
import LogoutButton from "../auth/LogoutButton";


function ClientLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="logo">GeoAssist</h2>

        <p className="sidebar-role">Client Space</p>

        <nav className="sidebar-nav">
          <NavLink to="/client" end>
            Dashboard
          </NavLink>

          <NavLink to="/client/sites">
            My Sites
          </NavLink>

          <NavLink to="/client/interventions">
            My Interventions
          </NavLink>

          <NavLink to="/client/interventions/new">
            Report a Problem
          </NavLink>

          <NavLink to="/client/statistics">
            Statistics
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <LogoutButton />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h3>Client Dashboard</h3>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default ClientLayout;
