import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { updateMyAvailability } from "../services/api.js";

function TechnicianAvailabilityPage() {
  const [availability, setAvailability] = useState(false);
  const [message, setMessage] = useState("");

  const mutation = useMutation({
    mutationFn: updateMyAvailability,
    onSuccess: (data) => {
      setAvailability(data.availability);
      setMessage(data.message);
    },
    onError: (error) => {
      setMessage(
        error.response?.data?.message || "Failed to update availability.",
      );
    },
  });

  function handleToggle() {
    setMessage("");
    mutation.mutate(!availability);
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Availability</h1>
          <p>Manage your availability status.</p>
        </div>
      </div>

      <div className="form-card">
        <h3>Current Status</h3>

        <p>{availability ? "Available" : "Unavailable"}</p>

        <button
          type="button"
          onClick={handleToggle}
          disabled={mutation.isPending}
        >
          {mutation.isPending
            ? "Updating..."
            : availability
              ? "Set as Unavailable"
              : "Set as Available"}
        </button>

        {message && (
          <p className={mutation.isError ? "error-message" : "success-message"}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default TechnicianAvailabilityPage;
