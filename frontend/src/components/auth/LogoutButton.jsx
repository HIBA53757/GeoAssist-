
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

function LogoutButton() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    queryClient.clear();

    navigate("/login", { replace: true });
  }

  return (
    <button className="logout-button" onClick={handleLogout}>
      Logout
    </button>
  );
}

export default LogoutButton;
