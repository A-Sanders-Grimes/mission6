import { NextRequest, NextResponse } from "next/server";
import { createBuildRecord, getAllBuilds, SpecTier } from "@/data/builds";

const VALID_TIERS: SpecTier[] = ["stock-daily", "track-spec", "time-attack"];

export async function GET(request: NextRequest) {
  const tier = request.nextUrl.searchParams.get("tier") ?? "all";

  if (tier !== "all" && !VALID_TIERS.includes(tier as SpecTier)) {
    return NextResponse.json(
      { error: "Invalid spec tier filter. Expected all, stock-daily, track-spec, or time-attack." },
      { status: 400 }
    );
  }

  const builds = getAllBuilds(tier);
  return NextResponse.json({ count: builds.length, builds }, { status: 200 });
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed JSON payload." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Request body must be a JSON object." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const model = typeof record.model === "string" ? record.model.trim() : "";
  const year = typeof record.year === "number" ? record.year : Number(record.year);
  const specTier = typeof record.specTier === "string" ? record.specTier : "";
  const circuit = typeof record.circuit === "string" ? record.circuit.trim() : "";
  const summary = typeof record.summary === "string" ? record.summary.trim() : "";

  if (model.length < 2) {
    return NextResponse.json({ error: "Car model must be at least 2 characters." }, { status: 400 });
  }

  if (!Number.isInteger(year) || year < 1950 || year > 2027) {
    return NextResponse.json({ error: "Model year must be an integer between 1950 and 2027." }, { status: 400 });
  }

  if (!VALID_TIERS.includes(specTier as SpecTier)) {
    return NextResponse.json({ error: "Invalid specTier value." }, { status: 400 });
  }

  if (circuit.length < 2 || summary.length < 6) {
    return NextResponse.json(
      { error: "Circuit (min 2 chars) and summary (min 6 chars) are required." },
      { status: 400 }
    );
  }

  const created = createBuildRecord({
    model,
    year,
    specTier: specTier as SpecTier,
    circuit,
    summary,
  });

  return NextResponse.json({ build: created }, { status: 201 });
}

export async function DELETE() {
  return NextResponse.json({ error: "Method not allowed on collection." }, { status: 405 });
}
