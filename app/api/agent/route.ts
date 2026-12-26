import { NextRequest, NextResponse } from "next/server";
import { ARTISANS, getDistrict } from "@/lib/data";
import { agentReply } from "@/lib/llm";

export const maxDuration = 60;

type Body = {
  history?: { role: "agent" | "artisan"; content: string }[];
  artisanId?: string;
  artisanName?: string;
  craft?: string;
  district?: string;
};

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const history = Array.isArray(body.history) ? body.history : [];
  if (history.length === 0) {
    return NextResponse.json(
      { error: "Empty conversation." },
      { status: 400 },
    );
  }

  let artisanName = body.artisanName;
  let craft = body.craft;
  let district = body.district;

  if (body.artisanId) {
    const a = ARTISANS.find((x) => x.id === body.artisanId);
    if (a) {
      artisanName = a.name;
      craft = a.craft;
      district = getDistrict(a.districtId)?.name;
    }
  }

  try {
    const reply = await agentReply({
      history,
      artisanName,
      craft,
      district,
    });
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("agent route error", err);
    return NextResponse.json(
      { error: "Agent failed on the server." },
      { status: 500 },
    );
  }
}
