import { beforeEach, describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { DELETE, GET, POST } from "@/app/api/builds/route";
import { resetBuildsStore } from "@/data/builds";

describe("/api/builds Route Handler", () => {
  beforeEach(() => {
    resetBuildsStore();
  });

  it("returns 200 with filtered builds on GET and 400 on invalid tier", async () => {
    const okReq = new NextRequest("http://localhost:3000/api/builds?tier=time-attack");
    const okRes = await GET(okReq);
    expect(okRes.status).toBe(200);
    const okBody = await okRes.json();
    expect(okBody.count).toBe(1);

    const badReq = new NextRequest("http://localhost:3000/api/builds?tier=drag-strip");
    const badRes = await GET(badReq);
    expect(badRes.status).toBe(400);
  });

  it("returns 201 when creating a valid build and 400 on invalid input", async () => {
    const validReq = new NextRequest("http://localhost:3000/api/builds", {
      method: "POST",
      body: JSON.stringify({
        model: "Alpine A110 R",
        year: 2024,
        specTier: "track-spec",
        circuit: "Paul Ricard",
        summary: "Lightweight aero track coupe",
      }),
    });
    const validRes = await POST(validReq);
    expect(validRes.status).toBe(201);

    const invalidReq = new NextRequest("http://localhost:3000/api/builds", {
      method: "POST",
      body: JSON.stringify({ model: "A", year: 1800 }),
    });
    const invalidRes = await POST(invalidReq);
    expect(invalidRes.status).toBe(400);
  });

  it("returns 405 on unsupported DELETE method", async () => {
    const res = await DELETE();
    expect(res.status).toBe(405);
  });
});
