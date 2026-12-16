"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function RiskMap() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const map = L.map(mapRef.current).setView([19.076, 72.8777], 11);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    L.circle([19.076, 72.8777], {
      color: "green",
      fillColor: "green",
      fillOpacity: 0.3,
      radius: 5000,
    })
      .addTo(map)
      .bindPopup("Mumbai: Green - Risk is low");
    return () => {
      map.remove();
    };
  }, []);

  return <div ref={mapRef} className="h-96 w-full max-w-3xl rounded-2xl" />;
}