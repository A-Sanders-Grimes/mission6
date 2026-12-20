export type SpecTier = "stock-daily" | "track-spec" | "time-attack";

export interface CarBuild {
  slug: string;
  model: string;
  year: number;
  specTier: SpecTier;
  circuit: string;
  bestLap: string;
  boostBar: string;
  oilTempC: number;
  summary: string;
  setupNotes: string[];
}

const INITIAL_GARAGE_BUILDS: CarBuild[] = [
  {
    slug: "civic-type-r-fl5",
    model: "Honda Civic Type R (FL5)",
    year: 2023,
    specTier: "track-spec",
    circuit: "Circuit de Barcelona-Catalunya",
    bestLap: "1:54.320",
    boostBar: "1.48 BAR",
    oilTempC: 106,
    summary: "Balanced front-drive chassis tuned for consistent braking zones and high-speed sweepers.",
    setupNotes: [
      "Ohlins DFV coilovers: 8 clicks front / 10 clicks rear",
      "Front camber -2.8 deg, zero front toe, -0.10 deg rear toe",
      "High-temp DOT 4 brake fluid and slotted front rotors",
    ],
  },
  {
    slug: "gr-supra-30-a90",
    model: "Toyota GR Supra 3.0 (A90)",
    year: 2021,
    specTier: "time-attack",
    circuit: "Jarama Circuit",
    bestLap: "1:38.914",
    boostBar: "1.72 BAR",
    oilTempC: 111,
    summary: "Aero-assisted time-attack build focused on corner exit traction and thermal stability.",
    setupNotes: [
      "Custom downpipe + conservative track boost map",
      "2-way adjustable dampers with stiffer rear helper springs",
      "Aux oil cooler ducted directly to lower bumper inlet",
    ],
  },
  {
    slug: "mx5-miata-nd2",
    model: "Mazda MX-5 Miata (ND2)",
    year: 2020,
    specTier: "stock-daily",
    circuit: "Ascari Race Resort",
    bestLap: "2:06.740",
    boostBar: "N/A (NA)",
    oilTempC: 98,
    summary: "Lightweight daily-to-track roadster emphasizing low mass, crisp turn-in, and long tire life.",
    setupNotes: [
      "Spec-tuned sway bars with street-legal 200TW tires",
      "Factory seat & harness bar check completed before stint",
      "Stock ECU calibration for predictable throttle modulation",
    ],
  },
  {
    slug: "cayman-gt4-718",
    model: "Porsche 718 Cayman GT4",
    year: 2022,
    specTier: "track-spec",
    circuit: "MotorLand Aragon",
    bestLap: "1:57.110",
    boostBar: "N/A (4.0L)",
    oilTempC: 109,
    summary: "Mid-engine naturally aspirated flat-six dialled in for late trail-braking and apex speed.",
    setupNotes: [
      "Track alignment with adjustable thrust arm bushings",
      "100Hz CAN logging on steering angle, yaw rate, and brake pressure",
      "Fresh 200TW endurance compound heat-cycled prior to event",
    ],
  },
];

let garageStore: CarBuild[] = [...INITIAL_GARAGE_BUILDS];

export function resetBuildsStore(): void {
  garageStore = [...INITIAL_GARAGE_BUILDS];
}

export function getAllBuilds(tier?: string): CarBuild[] {
  if (!tier || tier === "all") {
    return [...garageStore];
  }
  return garageStore.filter((b) => b.specTier === tier);
}

export function getBuildBySlug(slug: string): CarBuild | undefined {
  return garageStore.find((b) => b.slug === slug);
}

export function createBuildRecord(input: {
  model: string;
  year: number;
  specTier: SpecTier;
  circuit: string;
  summary: string;
}): CarBuild {
  const baseSlug = `${input.model}-${input.year}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const slug =
    garageStore.some((b) => b.slug === baseSlug) || !baseSlug
      ? `${baseSlug || "build"}-${Date.now()}`
      : baseSlug;

  const created: CarBuild = {
    slug,
    model: input.model,
    year: input.year,
    specTier: input.specTier,
    circuit: input.circuit,
    bestLap: "PENDING STINT",
    boostBar: "1.10 BAR",
    oilTempC: 95,
    summary: input.summary,
    setupNotes: ["Logged via APEX OS Route Handler (POST /api/builds)"],
  };

  garageStore = [created, ...garageStore];
  return created;
}
