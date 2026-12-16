"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("Backend not reachable"));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
      <h1 className="text-5xl font-bold">LifeLine AI</h1>
      <p className="text-slate-300">
        AI-powered disaster risk intelligence platform
      </p>
      <p className="rounded-full bg-emerald-500/20 px-4 py-2 text-emerald-300">
        Backend: {status}
      </p>
    </main>
  );
}