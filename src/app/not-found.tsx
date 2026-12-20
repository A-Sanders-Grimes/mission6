import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
      <p className="font-mono text-xs text-red-400">404 · ROUTE NOT FOUND</p>
      <h1 className="mt-2 text-2xl font-bold text-white">Page Not Found</h1>
      <Link
        href="/"
        className="mt-4 inline-block rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
