
import { Navigate, Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getMe } from "../../services/api";

function ProtectedRoute({ role }) {
  const token = localStorage.getItem("token");

  const {
    data: user,
    isLoading,
    isError
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getMe,
    enabled: !!token,
    retry: false
  });

  useEffect(function () {
    if (isError) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }, [isError]);

 
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return <p>Verifying your session...</p>;
  }

  if (isError) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
