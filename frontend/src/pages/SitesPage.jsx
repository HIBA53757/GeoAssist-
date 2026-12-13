
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getSites } from "../services/api.js";

function SitesPage() {
  const {
    data,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["sites"],
    queryFn: getSites
  });

  if (isLoading) {
    return <p>Loading your sites...</p>;
  }

  if (isError) {
    return (
      <p className="error-message">
        {error.response?.data?.message || "Failed to load sites."}
      </p>
    );
  }

  const sites = Array.isArray(data)
    ? data
    : data?.sites || data?.data || [];

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Sites</h1>
          <p>Manage the locations of your equipment.</p>
        </div>

        <Link to="/client/sites/new" className="primary-link">
          + Add Site
        </Link>
      </div>

      {sites.length === 0 ? (
        <p className="empty-message">
          You haven't added any sites yet.
        </p>
      ) : (
        <div className="sites-grid">
          {sites.map((site) => (
            <div className="site-card" key={site._id}>
              <h3>{site.name}</h3>

              <p>
                <strong>Address:</strong> {site.address}
              </p>

              <p>
                <strong>Sector:</strong>{" "}
                {site.sector?.name ||
                  site.sector?.label ||
                  site.sector ||
                  "Not specified"}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {site.location?.coordinates
                  ? `${site.location.coordinates[1]}, ${site.location.coordinates[0]}`
                  : "Not specified"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SitesPage;
