import { MapContainer, TileLayer, useMapEvents, CircleMarker, useMap } from "react-leaflet";


function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      const latitude = event.latlng.lat;
      const longitude = event.latlng.lng;

      onLocationSelect({
        latitude,
        longitude
      });
    }
  });

  return null;
}
function MapCenter({ position }) {
  const map = useMap();

  if (position) {
    map.setView([position.latitude, position.longitude], 13);
  }

  return null;
}
function LocationPicker({ location, onLocationSelect }) {
  const defaultPosition = [35.1688, -2.9287];

  const position = location
    ? [location.latitude, location.longitude]
    : defaultPosition;

  return (
    <div className="location-picker">
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "350px", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onLocationSelect={onLocationSelect} />

        <MapCenter position={location} />

        {location && (
          <CircleMarker
            center={[location.latitude, location.longitude]}
            radius={9}
            pathOptions={{
              color: "#2563eb",
              fillColor: "#2563eb",
              fillOpacity: 0.8
            }}
          />
        )}
      </MapContainer>

      <p className="map-help">
        Click on the map to select the site location.
      </p>

      {location && (
        <p className="coordinates">
          Latitude: {location.latitude.toFixed(6)} |
          Longitude: {location.longitude.toFixed(6)}
        </p>
      )}
    </div>
  );
}

export default LocationPicker;
