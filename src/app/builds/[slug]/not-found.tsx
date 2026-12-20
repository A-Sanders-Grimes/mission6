import Link from "next/link";

export default function BuildNotFound() {
  return (
    <div className="rounded-2xl border border-amber-500/40 bg-slate-900 p-6 text-center">
      <p className="font-mono text-xs text-amber-400">404 · CHASSIS NOT FOUND</p>
      <h1 className="mt-2 text-2xl font-bold text-white">Build Spec Does Not Exist</h1>
      <p className="mt-2 text-sm text-slate-300">
        No garage build matched that URL slug. Return to the index to pick a registered chassis.
      </p>
      <Link
        href="/"
        className="mt-5 inline-block rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500"
      >
        Return to Garage Builds
      </Link>
    </div>
  );
}
