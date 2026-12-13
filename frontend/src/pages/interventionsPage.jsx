
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getInterventions } from "../services/api.js";

function InterventionsPage() {
  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["interventions"],
    queryFn: getInterventions
  });

  const interventions = Array.isArray(data)
    ? data
    : data?.interventions || data?.data || [];

  if (isLoading) {
    return <p>Loading interventions...</p>;
  }

  if (isError) {
    return (
      <p className="error-message">
        {error.message || "Failed to load interventions"}
      </p>
    );
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Interventions</h1>
          <p>View all your reported interventions.</p>
        </div>
      </div>

      {interventions.length === 0 ? (
        <p>No interventions found.</p>
      ) : (
        <div className="sites-grid">
          {interventions.map((intervention) => (
            <div className="site-card" key={intervention._id}>
              <h3>{intervention.title}</h3>

              <p>{intervention.description}</p>
              <p>
                <strong>Site:</strong>{" "}
                {intervention.site?.name || "Unknown"}
              </p>
              <p>
                <strong>Sector:</strong>{" "}
                {intervention.sector?.label ||
                  intervention.sector?.name ||
                  "Unknown"}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                {intervention.status}
              </p>
              <p>
                <strong>Created:</strong>{" "}
                {intervention.createdAt
                  ? new Date(intervention.createdAt).toLocaleDateString()
                  : "Unknown"}
              </p>
              <Link
                to={`/client/interventions/${intervention._id}`}
                className="secondary-link"
              >
                View details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default InterventionsPage;
