"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert" className="rounded-2xl border border-red-500/50 bg-slate-900 p-6">
      <p className="font-mono text-xs text-red-400">ERROR BOUNDARY</p>
      <h1 className="mt-2 text-xl font-bold text-white">Telemetry View Failed to Render</h1>
      <p className="mt-2 text-sm text-slate-300">{error.message || "Unexpected rendering error."}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500"
      >
        Retry Render
      </button>
    </div>
  );
}
