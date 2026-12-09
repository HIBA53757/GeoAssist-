
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login.jsx";
import ClientDashboard from "../pages/ClientDashboard.jsx";
import TechnicianDashboard from "../pages/TechnicianDashoard.jsx";

import ProtectedRoute from "../components/auth/ProtectedRoute.jsx";

function AppRoutes() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />

      {/* Routes accessible only by clients */}
      <Route element={<ProtectedRoute role="client" />}>
        <Route path="/client" element={<ClientDashboard />} />
      </Route>

      {/* Routes accessible only by technicians */}
      <Route element={<ProtectedRoute role="technicien" />}>
        <Route path="/technicien" element={<TechnicianDashboard />} />
      </Route>

      {/* Default route */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
