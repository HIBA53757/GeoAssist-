import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getNearbyInterventions } from "../services/api.js";

function NearbyInterventionsPage() {
  const [radius, setRadius] = useState(5);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["nearby-interventions", radius],
    queryFn: () => getNearbyInterventions(radius),
    retry: false,
  });

  const interventions = data?.interventions || [];

  return (
    <div className="page-container">
      <h1>Nearby Interventions</h1>
      <p>Find available interventions near your position.</p>

      <div className="filter-container">
        <label htmlFor="radius">Search radius (km)</label>

        <input
          id="radius"
          type="number"
          min="0.1"
          max="50"
          step="0.1"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
        />

        <button
          onClick={() => refetch()}
          disabled={radius < 0.1 || radius > 50}
        >
          Search
        </button>
      </div>

      {isLoading && <p>Loading interventions...</p>}

      {isError && (
        <p className="error-message">
          {error.response?.data?.message || "Something went wrong"}
        </p>
      )}

      {!isLoading && !isError && (
        <>
          <p>
            {data?.count || 0} intervention(s) found
          </p>

          {interventions.length === 0 ? (
            <p>No nearby interventions found.</p>
          ) : (
            <div className="interventions-list">
              {interventions.map((intervention) => (
                <div
                  key={intervention._id}
                  className="intervention-card"
                >
                  <h3>{intervention.title}</h3>

                  <p>{intervention.description}</p>

                  <p>
                    <strong>Site:</strong>{" "}
                    {intervention.site?.name}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {intervention.site?.address}
                  </p>

                  <p>
                    <strong>Sector:</strong>{" "}
                    {intervention.sector?.label}
                  </p>

                  <p>
                    <strong>Distance:</strong>{" "}
                    {intervention.distanceKm?.toFixed(2)} km
                  </p>

                  <Link
                    to={`/technicien/missions`}
                    className="btn-primary"
                  >
                    View Missions
                  </Link>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default NearbyInterventionsPage;