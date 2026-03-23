// Geolocation.js
import { useEffect } from "react";
import L from "leaflet";

export default function Geolocation() {
  useEffect(() => {
    const map = L.map("map").setView([25.4267, -101.0053], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    L.marker([25.4267, -101.0053])
      .addTo(map)
      .bindPopup("Saltillo")
      .openPopup();
  }, []);

  return <div id="map" style={{ height: "300px" }}></div>;
}