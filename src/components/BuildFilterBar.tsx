"use client";

import type { SpecTier } from "@/data/builds";

interface BuildFilterBarProps {
  activeTier: string;
  loading: boolean;
  resultCount: number;
  onSelectTier: (tier: string) => void;
}

const FILTERS: { label: string; value: "all" | SpecTier }[] = [
  { label: "All Specs", value: "all" },
  { label: "Stock Daily", value: "stock-daily" },
  { label: "Track Spec", value: "track-spec" },
  { label: "Time Attack", value: "time-attack" },
];

export default function BuildFilterBar({
  activeTier,
  loading,
  resultCount,
  onSelectTier,
}: BuildFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter builds by spec tier">
        {FILTERS.map((item) => {
          const isActive = activeTier === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => onSelectTier(item.value)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                isActive
                  ? "bg-red-600 text-white"
                  : "bg-slate-950 text-slate-300 ring-1 ring-slate-700 hover:ring-cyan-400"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p className="font-mono text-xs text-cyan-400">
        {loading
          ? "Fetching GET /api/builds..."
          : `GET /api/builds?tier=${activeTier} → ${resultCount} build(s)`}
      </p>
    </div>
  );
}
