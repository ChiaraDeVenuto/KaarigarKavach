// KaarigarKavach — domain types
// All district / ODOP data is sourced from the official UP ODOP portal
// (odop.up.gov.in) and cross-checked against the public kidharmilega.in
// state index. Artisan counts are representative estimates for demo purposes.

export type RegionId =
  | "awadh"
  | "ncr-west"
  | "purvanchal"
  | "doab-central"
  | "braj"
  | "bundelkhand";

export type Region = {
  id: RegionId;
  name: string;
  label: string;
  blurb: string;
  hub: string;
};

export type CraftCategory =
  | "Textile & Embroidery"
  | "Metalware"
  | "Wood Craft"
  | "Stone & Marble"
  | "Pottery & Ceramics"
  | "Leather"
  | "Glassware"
  | "Handloom & Carpets"
  | "Perfume & Incense"
  | "Food Processing"
  | "Musical Instruments"
  | "Other Handicraft";

export type District = {
  id: string;
  name: string;
  nameDeva: string;
  region: RegionId;
  odop: string;
  category: CraftCategory;
  giTagged: boolean;
  giYear?: string;
  artisans: number;
};

export type Artisan = {
  id: string;
  name: string;
  districtId: string;
  craft: string;
  yearsExperience: number;
  verified: boolean;
  bio: string;
};

export type Product = {
  id: string;
  name: string;
  districtId: string;
  artisanId: string;
  priceINR: number;
  story: string;
  certificateId?: string;
};

export type CheckStatus = "pass" | "review" | "fail";

export type AuthenticityCheck = {
  label: string;
  status: CheckStatus;
  note: string;
};

export type Verdict =
  | "authentic"
  | "likely-authentic"
  | "needs-review"
  | "likely-counterfeit"
  | "counterfeit";

export type ScanResult = {
  id: string;
  productName: string;
  claimedCraft: string;
  district: string;
  verdict: Verdict;
  confidence: number;
  checks: AuthenticityCheck[];
  summary: string;
  artisanName?: string;
  certificateId?: string;
  createdAt: string;
};

export type AgentMessage = {
  role: "agent" | "artisan";
  content: string;
  contentDevanagari?: string;
  ts: number;
};

export type GovMetric = {
  districtId: string;
  productsVerified: number;
  counterfeitBlocked: number;
  artisanIncomeUpliftPct: number;
};
