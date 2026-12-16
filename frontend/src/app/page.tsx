"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const RiskMap = dynamic(() => import("@/components/RiskMap"), { ssr: false });

type LocationRisk = {
  city: string;
  rain_mm: number;
  temperature_c: number;
  risk_level: string;
};

export default function Home() {
  const [locations, setLocations] = useState<LocationRisk[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/risk/all")
      .then((res) => res.json())
      .then((data) => setLocations(data.locations))
      .catch(() => setLocations([]));
  }, []);

  const colour = (level: string) =>
    level === "Red"
      ? "bg-red-500/20 text-red-300"
      : level === "Yellow"
        ? "bg-yellow-500/20 text-yellow-300"
        : "bg-emerald-500/20 text-emerald-300";

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 bg-slate-950 px-4 py-10 text-white">
      <h1 className="text-5xl font-bold">LifeLine AI</h1>
      <p className="text-slate-300">
        AI-powered disaster risk intelligence platform
      </p>

      <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {locations.map((loc) => (
          <div
            key={loc.city}
            className={`rounded-2xl px-5 py-4 text-center ${colour(loc.risk_level)}`}
          >
            <p className="text-xl font-bold">{loc.city}</p>
            <p className="text-2xl font-bold">{loc.risk_level}</p>
            <p className="text-sm">Rain: {loc.rain_mm} mm</p>
            <p className="text-sm">Temp: {loc.temperature_c}°C</p>
          </div>
        ))}
      </div>

      <RiskMap />
    </main>
  );
}