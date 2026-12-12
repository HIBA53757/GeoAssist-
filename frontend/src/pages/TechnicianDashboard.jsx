
import { Link } from "react-router-dom";

function TechnicianDashboard() {
  return (
    <div>
      <h1>Welcome to GeoAssist</h1>
      <p>Find nearby interventions and manage your missions.</p>

      <div className="dashboard-grid">
        <Link to="/technicien/nearby" className="dashboard-card">
          <h3>Nearby Interventions</h3>
          <p>Find available interventions near your position.</p>
        </Link>

        <Link to="/technicien/missions" className="dashboard-card">
          <h3>My Missions</h3>
          <p>View and manage your assigned missions.</p>
        </Link>

        <Link to="/technicien/position" className="dashboard-card">
          <h3>My Position</h3>
          <p>Update your current geographical position.</p>
        </Link>

        <Link to="/technicien/availability" className="dashboard-card">
          <h3>Availability</h3>
          <p>Manage your availability status.</p>
        </Link>
      </div>
    </div>
  );
}

export default TechnicianDashboard;
