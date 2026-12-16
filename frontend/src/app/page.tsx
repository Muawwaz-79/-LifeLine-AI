"use client";

import dynamic from "next/dynamic";
const RiskMap = dynamic(() => import("@/components/RiskMap"), { ssr: false });

import { useEffect, useState } from "react";

type Risk = {
  city: string;
  rain_mm: number;
  risk_level: string;
  message: string;
};

export default function Home() {
  const [risk, setRisk] = useState<Risk | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/risk/mumbai")
      .then((res) => res.json())
      .then((data) => setRisk(data))
      .catch(() => setRisk(null));
  }, []);

  const colour =
    risk?.risk_level === "Red"
      ? "bg-red-500/20 text-red-300"
      : risk?.risk_level === "Yellow"
        ? "bg-yellow-500/20 text-yellow-300"
        : "bg-emerald-500/20 text-emerald-300";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
      <h1 className="text-5xl font-bold">LifeLine AI</h1>
      <p className="text-slate-300">
        AI-powered disaster risk intelligence platform
      </p>
      {risk ? (
        <div className={`rounded-2xl px-6 py-4 text-center ${colour}`}>
          <p className="text-2xl font-bold">
            {risk.city}: {risk.risk_level}
          </p>
          <p>{risk.message}</p>
          <p className="text-sm">Rain: {risk.rain_mm} mm</p>
        </div>
      ) : (
        <p>Loading risk...</p>
      )}
      <RiskMap />
    </main>
  );
}