
import { Link } from "react-router-dom";

function ClientDashboard() {
  return (
    <div>
      <h1>Welcome to GeoAssist</h1>
      <p>Manage your sites and technical interventions.</p>

      <div className="dashboard-grid">
        <Link to="/client/sites" className="dashboard-card">
          <h3>My Sites</h3>
          <p>View and manage your sites.</p>
        </Link>

        <Link to="/client/interventions" className="dashboard-card">
          <h3>My Interventions</h3>
          <p>Follow the status of your interventions.</p>
        </Link>

        <Link to="/client/interventions/new" className="dashboard-card">
          <h3>Report a Problem</h3>
          <p>Create a new technical intervention.</p>
        </Link>

        <Link to="/client/statistics" className="dashboard-card">
          <h3>Statistics</h3>
          <p>View your intervention statistics.</p>
        </Link>
      </div>
    </div>
  );
}

export default ClientDashboard;
