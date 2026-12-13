import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { updateMyPosition } from "../services/api.js";

function TechnicianPositionPage() {
  const [longitude, setLongitude] = useState("");
  const [latitude, setLatitude] = useState("");
  const [message, setMessage] = useState("");

  const mutation = useMutation({
    mutationFn: updateMyPosition,
    onSuccess: (data) => {
      setMessage(data.message || "Position updated successfully.");
    },
    onError: (error) => {
      setMessage(error.response?.data?.message || "Failed to update position.");
    },
  });

  function getCurrentPosition() {
    setMessage("");

    if (!navigator.geolocation) {
      setMessage("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLongitude(String(position.coords.longitude));
        setLatitude(String(position.coords.latitude));
        setMessage("Position detected. Click Save Position.");
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setMessage(
            "Location permission denied. Enter your position manually.",
          );
        } else {
          setMessage("Unable to get your position. Try manual entry.");
        }
      },
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const lng = Number(longitude);
    const lat = Number(latitude);

    if (
      longitude.trim() === "" ||
      latitude.trim() === "" ||
      !Number.isFinite(lng) ||
      !Number.isFinite(lat) ||
      lng < -180 ||
      lng > 180 ||
      lat < -90 ||
      lat > 90
    ) {
      setMessage("Please enter valid longitude and latitude values.");
      return;
    }

    mutation.mutate({
      type: "Point",
      coordinates: [lng, lat],
    });
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Position</h1>
          <p>Update your geographical position.</p>
        </div>
      </div>

      <div className="form-card">
        <button
          type="button"
          onClick={getCurrentPosition}
          className="secondary-button"
        >
          Get My Current Position
        </button>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="longitude">Longitude</label>
            <input
              id="longitude"
              type="number"
              step="any"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              placeholder="Example: -7.5898"
            />
          </div>

          <div className="form-group">
            <label htmlFor="latitude">Latitude</label>
            <input
              id="latitude"
              type="number"
              step="any"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              placeholder="Example: 33.5731"
            />
          </div>

          {message && (
            <p
              className={mutation.isError ? "error-message" : "success-message"}
            >
              {message}
            </p>
          )}

          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Saving..." : "Save Position"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TechnicianPositionPage;
