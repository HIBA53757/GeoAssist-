import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getInterventionById } from "../services/api.js";

function InterventionDetailsPage() {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["intervention", id],
    queryFn: () => getInterventionById(id),
  });

  const intervention = data?.intervention || data?.data || data;

  if (isLoading) {
    return <p>Loading intervention details...</p>;
  }

  if (isError) {
    return (
      <p className="error-message">
        {error.message || "Failed to load intervention"}
      </p>
    );
  }

  if (!intervention?._id) {
    return <p>Intervention not found.</p>;
  }

  return (
    <div>
      <Link to="/client/interventions" className="secondary-link">
        Back to interventions
      </Link>

      <div className="site-card">
        <h1>{intervention.title}</h1>
        <p>{intervention.description}</p>
        <hr />
        <h3>Intervention information</h3>
        <p>
          <strong>Status:</strong> {intervention.status}
        </p>
        <p>
          <strong>Site:</strong> {intervention.site?.name || "Unknown"}
        </p>
        <p>
          <strong>Address:</strong> {intervention.site?.address || "Unknown"}
        </p>
        <p>
          <strong>Sector:</strong>{" "}
          {intervention.sector?.label || intervention.sector?.name || "Unknown"}
        </p>
        <p>
          <strong>Created at:</strong>{" "}
          {intervention.createdAt
            ? new Date(intervention.createdAt).toLocaleString()
            : "Unknown"}
        </p>
        <p>
          <strong>Technician:</strong>{" "}
          {intervention.technician?.name || "Not assigned"}
        </p>
      </div>
    </div>
  );
}

export default InterventionDetailsPage;
