import { getAllBuilds } from "@/data/builds";
import GarageRegistryClient from "@/components/GarageRegistryClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const builds = getAllBuilds();

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-red-400">
          Server Component · Garage Build Index
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Registered Chassis &amp; Track Builds
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          Server-rendered build catalog paired with dynamic route spec sheets and a typed Next.js
          Route Handler at <code className="font-mono text-cyan-400">/api/builds</code>.
        </p>
      </div>

      <GarageRegistryClient initialBuilds={builds} />
    </section>
  );
}
