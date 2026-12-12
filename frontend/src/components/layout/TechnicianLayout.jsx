
import { NavLink, Outlet } from "react-router-dom";
import LogoutButton from "../auth/LogoutButton";


function TechnicianLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="logo">GeoAssist</h2>

        <p className="sidebar-role">Technician Space</p>

        <nav className="sidebar-nav">
          <NavLink to="/technicien" end>
            Dashboard
          </NavLink>

          <NavLink to="/technicien/nearby">
            Nearby Interventions
          </NavLink>

          <NavLink to="/technicien/missions">
            My Missions
          </NavLink>

          <NavLink to="/technicien/position">
            My Position
          </NavLink>

          <NavLink to="/technicien/availability">
            Availability
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <LogoutButton />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h3>Technician Dashboard</h3>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default TechnicianLayout;
