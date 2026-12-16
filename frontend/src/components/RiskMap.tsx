"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type LocationRisk = {
  city: string;
  latitude: number;
  longitude: number;
  rain_mm: number;
  temperature_c: number;
  risk_level: string;
};

export default function RiskMap() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const map = L.map(mapRef.current).setView([19.076, 72.95], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    fetch("http://127.0.0.1:8000/risk/all")
      .then((res) => res.json())
      .then((data) => {
        data.locations.forEach((loc: LocationRisk) => {
          const colour =
            loc.risk_level === "Red"
              ? "red"
              : loc.risk_level === "Yellow"
                ? "orange"
                : "green";
          L.circle([loc.latitude, loc.longitude], {
            color: colour,
            fillColor: colour,
            fillOpacity: 0.3,
            radius: 5000,
          })
            .addTo(map)
            .bindPopup(
              `${loc.city}: ${loc.risk_level}<br/>Rain: ${loc.rain_mm} mm<br/>Temp: ${loc.temperature_c}°C`,
            );
        });
      });

    return () => {
      map.remove();
    };
  }, []);

  return <div ref={mapRef} className="h-96 w-full max-w-3xl rounded-2xl" />;
}