
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";

import LocationPicker from "../components/sites/LocationPicker.jsx";

import {
  getActiveSectors,
  createSite
} from "../services/api.js";

function CreateSitePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [sector, setSector] = useState("");
  const [location, setLocation] = useState(null);

  // Get active sectors
  const {
    data: sectorsData,
    isLoading: sectorsLoading,
    isError: sectorsError
  } = useQuery({
    queryKey: ["sectors", "active"],
    queryFn: getActiveSectors
  });

  const sectors = Array.isArray(sectorsData)
    ? sectorsData
    : sectorsData?.sectors || sectorsData?.data || [];

  // Create site
  const createMutation = useMutation({
    mutationFn: createSite,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["sites"]
      });

      navigate("/client/sites");
    }
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!location) {
      return;
    }

    const siteData = {
      name,
      address,
      sector,
      location: {
        type: "Point",
        coordinates: [
          location.longitude,
          location.latitude
        ]
      }
    };

    createMutation.mutate(siteData);
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Create a Site</h1>
          <p>Add a new equipment location.</p>
        </div>

        <Link to="/client/sites" className="secondary-link">
          Back to Sites
        </Link>
      </div>

      {sectorsLoading && <p>Loading sectors...</p>}

      {sectorsError && (
        <p className="error-message">
          Failed to load sectors.
        </p>
      )}

      {!sectorsLoading && !sectorsError && (
        <form className="site-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="site-name">Site name</label>
            <input
              id="site-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter site name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="site-address">Address</label>
            <input
              id="site-address"
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Enter site address"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="site-sector">Sector</label>
            <select
              id="site-sector"
              value={sector}
              onChange={(event) => setSector(event.target.value)}
              required
            >
              <option value="">Select a sector</option>

              {sectors.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name || item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select site location</label>

            <LocationPicker
              location={location}
              onLocationSelect={setLocation}
            />
          </div>

          {!location && (
            <p className="map-warning">
              Please select a location on the map.
            </p>
          )}

          {createMutation.isError && (
            <p className="error-message">
              {createMutation.error.response?.data?.message ||
                "Failed to create site."}
            </p>
          )}

          <button
            type="submit"
            disabled={!location || createMutation.isPending}
          >
            {createMutation.isPending
              ? "Creating..."
              : "Create Site"}
          </button>
        </form>
      )}
    </div>
  );
}

export default CreateSitePage;
