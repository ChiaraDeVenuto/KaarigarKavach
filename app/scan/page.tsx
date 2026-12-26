import { DISTRICTS, REGIONS } from "@/lib/data";
import { Scanner, type DistrictOption } from "@/components/scanner";
import { llmConfigured } from "@/lib/llm";

export const instant = false;

export const metadata = {
  title: "Authenticity Scan",
  description:
    "Inspect a craft photo against the genuine and counterfeit telltale signs of its ODOP category.",
};

export default async function ScanPage({
  searchParams,
}: {
  searchParams: Promise<{ district?: string }>;
}) {
  const { district } = await searchParams;
  const districts: DistrictOption[] = DISTRICTS.map((d) => ({
    id: d.id,
    name: d.name,
    nameDeva: d.nameDeva,
    region: d.region,
    regionLabel:
      REGIONS.find((r) => r.id === d.region)?.label || d.region,
    odop: d.odop,
    category: d.category,
    giTagged: d.giTagged,
    giYear: d.giYear,
  }));

  return (
    <Scanner
      districts={districts}
      llmLive={llmConfigured()}
      initialDistrictId={district}
    />
  );
}
