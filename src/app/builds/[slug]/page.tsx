import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuildBySlug } from "@/data/builds";

interface BuildDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BuildDetailPage({ params }: BuildDetailPageProps) {
  const { slug } = await params;
  const build = getBuildBySlug(slug);

  if (!build) {
    notFound();
  }

  return (
    <article className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="font-mono text-xs text-cyan-400">
            DYNAMIC ROUTE · /builds/{build.slug}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            {build.year} {build.model}
          </h1>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400"
        >
          ← Back to Garage
        </Link>
      </div>

      <p className="text-slate-300">{build.summary}</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-950 p-4 font-mono">
          <p className="text-xs text-slate-500">PRIMARY CIRCUIT</p>
          <p className="mt-1 text-sm font-bold text-white">{build.circuit}</p>
        </div>
        <div className="rounded-xl bg-slate-950 p-4 font-mono">
          <p className="text-xs text-slate-500">BEST LAP</p>
          <p className="mt-1 text-sm font-bold text-emerald-400">{build.bestLap}</p>
        </div>
        <div className="rounded-xl bg-slate-950 p-4 font-mono">
          <p className="text-xs text-slate-500">OIL / BOOST</p>
          <p className="mt-1 text-sm font-bold text-cyan-400">
            {build.oilTempC}°C · {build.boostBar}
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-white">Setup &amp; Calibration Notes</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
          {build.setupNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
