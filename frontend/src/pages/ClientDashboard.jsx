import LogoutButton from "../components/auth/LogoutButton";

function ClientDashboard() {
  return (
    <div className="dashboard">
      <h1>Client Dashboard</h1>
      <p>Bienvenue dans votre espace client.</p>
      <LogoutButton/>
    </div>
  );
}

export default ClientDashboard;