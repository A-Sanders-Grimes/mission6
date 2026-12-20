"use client";

import { useState } from "react";
import Link from "next/link";
import BuildFilterBar from "./BuildFilterBar";
import type { CarBuild, SpecTier } from "@/data/builds";

export default function GarageRegistryClient({ initialBuilds }: { initialBuilds: CarBuild[] }) {
  const [builds, setBuilds] = useState<CarBuild[]>(initialBuilds);
  const [tier, setTier] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(false);

  const [model, setModel] = useState("");
  const [year, setYear] = useState("2024");
  const [specTier, setSpecTier] = useState<SpecTier>("track-spec");
  const [circuit, setCircuit] = useState("");
  const [summary, setSummary] = useState("");
  const [formMessage, setFormMessage] = useState<string | null>(null);

  async function handleFilterChange(nextTier: string) {
    setTier(nextTier);
    setLoading(true);
    try {
      const response = await fetch(`/api/builds?tier=${encodeURIComponent(nextTier)}`);
      if (response.ok) {
        const data = await response.json();
        setBuilds(data.builds ?? []);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleRegisterBuild(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(null);

    const response = await fetch("/api/builds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        year: Number(year),
        specTier,
        circuit,
        summary,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      setFormMessage(`Error (${response.status}): ${data.error ?? "Invalid build payload"}`);
      return;
    }

    setModel("");
    setCircuit("");
    setSummary("");
    setFormMessage(`Logged ${data.build.model} via POST /api/builds (201 Created).`);
    await handleFilterChange(tier);
  }

  return (
    <div className="space-y-6">
      <BuildFilterBar
        activeTier={tier}
        loading={loading}
        resultCount={builds.length}
        onSelectTier={(nextTier) => void handleFilterChange(nextTier)}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {builds.map((build) => (
          <article
            key={build.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="rounded bg-slate-800 px-2.5 py-0.5 text-cyan-400">
                  {build.specTier.toUpperCase()}
                </span>
                <span className="text-slate-400">{build.year}</span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-white">{build.model}</h2>
              <p className="mt-2 text-sm text-slate-300">{build.summary}</p>

              <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-950 p-3 font-mono text-xs">
                <div>
                  <dt className="text-slate-500">BEST LAP</dt>
                  <dd className="font-bold text-emerald-400">{build.bestLap}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">BOOST / SPEC</dt>
                  <dd className="font-bold text-slate-200">{build.boostBar}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5">
              <Link
                href={`/builds/${build.slug}`}
                className="inline-flex items-center font-mono text-xs font-semibold text-red-400 hover:text-red-300"
              >
                Inspect Telemetry &amp; Setup →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <form
        onSubmit={(e) => void handleRegisterBuild(e)}
        className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
      >
        <div>
          <p className="font-mono text-xs text-cyan-400">ROUTE HANDLER WRITE · POST /api/builds</p>
          <h2 className="mt-1 text-lg font-bold text-white">Register New Track Build</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Car model (e.g. GR Corolla)"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            required
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <select
            value={specTier}
            onChange={(e) => setSpecTier(e.target.value as SpecTier)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          >
            <option value="stock-daily">Stock Daily</option>
            <option value="track-spec">Track Spec</option>
            <option value="time-attack">Time Attack</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Home circuit (e.g. Jarama Circuit)"
            value={circuit}
            onChange={(e) => setCircuit(e.target.value)}
            required
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Setup summary (min 6 characters)"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            required
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-red-500"
          >
            Submit Build to /api/builds
          </button>
          {formMessage && <p className="font-mono text-xs text-emerald-400">{formMessage}</p>}
        </div>
      </form>
    </div>
  );
}
