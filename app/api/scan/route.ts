import { NextRequest, NextResponse } from "next/server";
import { DISTRICTS, getCraftGuide } from "@/lib/data";
import { analyzeCraft } from "@/lib/llm";
import type { CraftCategory } from "@/lib/types";

export const maxDuration = 60;

type ScanBody = {
  imageBase64?: string;
  mimeType?: string;
  districtId?: string;
  claimedCraft?: string;
  productName?: string;
  sample?: boolean;
};

export async function POST(req: NextRequest) {
  let body: ScanBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const district = DISTRICTS.find((d) => d.id === body.districtId);
  const districtName = district?.name || body.districtId || "Unknown district";
  const claimedCraft =
    body.claimedCraft?.trim() || district?.odop || "Unknown craft";
  const productName = body.productName?.trim() || undefined;
  const category: CraftCategory = district?.category || "Other Handicraft";
  const guide = getCraftGuide(category);

  if (!guide) {
    return NextResponse.json(
      { error: "No craft guide for that category" },
      { status: 400 },
    );
  }

  if (!body.sample && (!body.imageBase64 || !body.mimeType)) {
    return NextResponse.json(
      { error: "An image is required, or pick a sample to run sample mode." },
      { status: 400 },
    );
  }

  try {
    const result = await analyzeCraft({
      imageBase64: body.imageBase64 || "",
      mimeType: body.mimeType || "image/jpeg",
      claimedCraft,
      districtName,
      guide,
      productName,
      sample: Boolean(body.sample),
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("scan route error", err);
    return NextResponse.json(
      { error: "Scan failed on the server." },
      { status: 500 },
    );
  }
}
