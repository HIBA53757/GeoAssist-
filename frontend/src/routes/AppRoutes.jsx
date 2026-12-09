
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login.jsx";
import ClientDashboard from "../pages/ClientDashboard.jsx";
import TechnicianDashboard from "../pages/TechnicianDashoard.jsx";

import ProtectedRoute from "../components/auth/ProtectedRoute.jsx";

function AppRoutes() {
  return (
    <Routes>
      {/* public */}
      <Route path="/login" element={<Login />} />

      {/* client */}
      <Route element={<ProtectedRoute role="client" />}>
        <Route path="/client" element={<ClientDashboard />} />
      </Route>

      {/* technician */}
      <Route element={<ProtectedRoute role="technicien" />}>
        <Route path="/technicien" element={<TechnicianDashboard />} />
      </Route>

   
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
