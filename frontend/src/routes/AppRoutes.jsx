import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login.jsx";
import ClientDashboard from "../pages/ClientDashboard.jsx";
import TechnicianDashboard from "../pages/TechnicianDashboard.jsx";
import PlaceholderPage from "../pages/PlaceholderPage.jsx";
import SitesPage from "../pages/SitesPage.jsx";
import CreateSitePage from "../pages/CreateSitePage.jsx";
import InterventionsPage from "../pages/InterventionsPage.jsx";
import InterventionDetailsPage from "../pages/InterventionDetailsPage.jsx";
import CreateInterventionPage from "../pages/CreateInterventionPage.jsx";
import TechnicianPositionPage from "../pages/TechnicianPositionPage.jsx";
import TechnicianAvailabilityPage from "../pages/TechnicianAvailabilityPage.jsx";
import NearbyInterventionsPage from "../pages/NearbyInterventionsPage.jsx";
import MyMissionsPage from "../pages/MyMissionsPage.jsx";

import ClientLayout from "../components/layout/ClientLayout.jsx";
import TechnicianLayout from "../components/layout/TechnicianLayout.jsx";
import ProtectedRoute from "../components/auth/ProtectedRoute.jsx";

function AppRoutes() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />

      {/* Client routes */}
      <Route element={<ProtectedRoute role="client" />}>
        <Route path="/client" element={<ClientLayout />}>
          <Route index element={<ClientDashboard />} />

          <Route path="sites" element={<SitesPage />} />
          <Route path="sites/new" element={<CreateSitePage />} />

          <Route path="interventions" element={<InterventionsPage />} />
          <Route
            path="interventions/:id"
            element={<InterventionDetailsPage />}
          />

          <Route
            path="interventions/new"
            element={<CreateInterventionPage />}
          />

          <Route
            path="statistics"
            element={<PlaceholderPage title="Statistics" />}
          />
        </Route>
      </Route>

      {/* Technician routes */}
      <Route element={<ProtectedRoute role="technicien" />}>
        <Route path="/technicien" element={<TechnicianLayout />}>
          <Route index element={<TechnicianDashboard />} />

          <Route path="nearby" element={<NearbyInterventionsPage />} />

         <Route path="missions" element={<MyMissionsPage />} />

          <Route path="position" element={<TechnicianPositionPage />} />

          <Route path="availability" element={<TechnicianAvailabilityPage />} />
        </Route>
      </Route>

      {/* Default routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
