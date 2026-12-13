
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";

import { getSites, getActiveSectors } from "../services/api.js";
import { createIntervention } from "../services/api.js";

function CreateInterventionPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedSite, setSelectedSite] = useState("");

  // Load client's sites
  const {
    data: sitesData,
    isLoading: sitesLoading,
    isError: sitesError
  } = useQuery({
    queryKey: ["sites"],
    queryFn: getSites
  });

  // Load active sectors
  const {
    data: sectorsData,
    isLoading: sectorsLoading,
    isError: sectorsError
  } = useQuery({
    queryKey: ["active-sectors"],
    queryFn: getActiveSectors
  });

  const sites = Array.isArray(sitesData)
    ? sitesData
    : sitesData?.sites || [];

  const sectors = Array.isArray(sectorsData)
    ? sectorsData
    : sectorsData?.sectors || [];

  // Find selected site
  const site = sites.find(
    (item) => item._id === selectedSite
  );

  // Create intervention
  const mutation = useMutation({
    mutationFn: createIntervention,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interventions"]
      });

      navigate("/client/interventions");
    }
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !selectedSite) {
      return;
    }

    mutation.mutate({
      title: title.trim(),
      description: description.trim(),
      site: selectedSite
    });
  }

  if (sitesLoading || sectorsLoading) {
    return <p>Loading form data...</p>;
  }

  if (sitesError || sectorsError) {
    return (
      <p className="error-message">
        Failed to load sites or sectors.
      </p>
    );
  }

  const activeSite = site && sectors.some(
    (sector) => sector._id === site.sector?._id || sector._id === site.sector
  );

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Report a Problem</h1>
          <p>Create a new technical intervention request.</p>
        </div>
      </div>

      {sites.length === 0 ? (
        <div className="site-card">
          <p>You need to create a site before reporting a problem.</p>
          <Link to="/client/sites/new" className="secondary-link">
            Create a site
          </Link>
        </div>
      ) : (
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Example: Electrical failure"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem..."
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="site">Select a site</label>
            <select
              id="site"
              value={selectedSite}
              onChange={(e) => setSelectedSite(e.target.value)}
              required
            >
              <option value="">Choose a site</option>

              {sites.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} - {item.address}
                </option>
              ))}
            </select>
          </div>

          {site && (
            <div className="selected-site-info">
              <p>
                <strong>Selected site:</strong> {site.name}
              </p>

              <p>
                <strong>Address:</strong> {site.address}
              </p>

              <p>
                <strong>Sector:</strong>{" "}
                {site.sector?.label || site.sector?.code || "See site information"}
              </p>

              {!activeSite && (
                <p className="error-message">
                  This site's sector is not active. Choose another site.
                </p>
              )}
            </div>
          )}

          {mutation.isError && (
            <p className="error-message">
              {mutation.error.response?.data?.message ||
                "Failed to create intervention."}
            </p>
          )}

          <button
            type="submit"
            disabled={mutation.isPending || !activeSite}
          >
            {mutation.isPending ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      )}
    </div>
  );
}

export default CreateInterventionPage;
