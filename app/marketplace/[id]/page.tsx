import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DISTRICTS,
  REGIONS,
  getArtisansByDistrict,
  getCraftGuide,
  getProductsByDistrict,
  districtMetrics,
} from "@/lib/data";
import { formatINR, formatNumber } from "@/lib/utils";

export async function generateStaticParams() {
  return DISTRICTS.map((d) => ({ id: d.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const d = DISTRICTS.find((x) => x.id === id);
  return {
    title: d ? `${d.name} — ${d.odop}` : "District",
    description: d
      ? `${d.odop} from ${d.name}, Uttar Pradesh. Authenticity guide, artisans and verified products.`
      : "ODOP district page",
  };
}

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const district = DISTRICTS.find((d) => d.id === id);
  if (!district) notFound();

  const region = REGIONS.find((r) => r.id === district.region);
  const guide = getCraftGuide(district.category);
  const artisans = getArtisansByDistrict(district.id);
  const products = getProductsByDistrict(district.id);
  const metrics = districtMetrics(district.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav className="flex items-center gap-2 text-xs text-ink-500">
        <Link href="/marketplace" className="hover:text-maroon-700">
          Marketplace
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink-700">{region?.name}</span>
        <span aria-hidden>/</span>
        <span className="text-maroon-800">{district.name}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-6 border-b border-ink-100 pb-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-4xl font-bold text-maroon-900 sm:text-5xl">
              {district.name}
            </h1>
            {district.giTagged && (
              <span className="rounded-full bg-verified-50 px-3 py-1 text-xs font-semibold uppercase text-verified-600">
                GI tag {district.giYear}
              </span>
            )}
          </div>
          <p className="font-deva mt-1 text-lg text-gold-700">
            {district.nameDeva}
          </p>
          <p className="mt-3 text-pretty text-lg text-ink-700">
            ODOP craft:{" "}
            <span className="font-semibold text-maroon-800">
              {district.odop}
            </span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Artisans" value={formatNumber(district.artisans)} />
          <Stat label="Region" value={region?.name || "—"} />
          <Stat label="Category" value={district.category} small />
        </div>
      </header>

      {/* Authenticity guide */}
      {guide && (
        <section className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
            How to tell the real from the fake
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink-900">
            {guide.oneLiner}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-verified-500/30 bg-verified-50 p-5">
              <h3 className="font-display text-lg font-semibold text-verified-700">
                Genuine signs
              </h3>
              <ul className="mt-3 space-y-2.5">
                {guide.genuine.map((g, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink-700">
                    <CheckGlyph tone="verified" />
                    <span className="leading-relaxed">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-fake-500/30 bg-fake-50 p-5">
              <h3 className="font-display text-lg font-semibold text-fake-600">
                Counterfeit signs
              </h3>
              <ul className="mt-3 space-y-2.5">
                {guide.counterfeit.map((c, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink-700">
                    <CheckGlyph tone="fake" />
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Metrics */}
      <section className="mt-10 rounded-xl border border-ink-100 bg-cream-100 p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
          KaarigarKavach impact — {district.name}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="Products verified"
            value={formatNumber(metrics.productsVerified)}
            large
          />
          <Stat
            label="Counterfeits blocked"
            value={formatNumber(metrics.counterfeitBlocked)}
            large
          />
          <Stat
            label="Artisan income uplift"
            value={"+" + metrics.incomeUpliftPct + "%"}
            large
          />
        </div>
        <p className="mt-3 text-[11px] text-ink-400">
          Representative illustrative metrics for the dashboard. In production
          these aggregate verified scan events.
        </p>
      </section>

      {/* Artisans */}
      {artisans.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-maroon-900">
            Verified artisans in {district.name}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {artisans.map((a) => (
              <article
                key={a.id}
                className="rounded-xl border border-ink-100 bg-cream-50 p-5 shadow-craft"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-maroon-900">
                    {a.name}
                  </h3>
                  {a.verified && (
                    <span className="rounded-full bg-verified-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-verified-600">
                      verified artisan
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-ink-500">
                  {a.craft} · {a.yearsExperience} years
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {a.bio}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Products */}
      {products.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-maroon-900">
            Verified products from {district.name}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.id}
                className="overflow-hidden rounded-xl border border-ink-100 bg-cream-50 shadow-craft"
              >
                <div
                  className="h-28 w-full"
                  style={{
                    background:
                      (TILE_PALETTE[district.id] || TILE_PALETTE._default).bg,
                  }}
                  aria-hidden
                />
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-maroon-900">
                    {p.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-600">
                    {p.story}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-base font-bold text-maroon-800">
                      {formatINR(p.priceINR)}
                    </span>
                    {p.certificateId && (
                      <Link
                        href={`/certificate/${p.certificateId}`}
                        className="text-xs font-semibold text-maroon-700 hover:text-maroon-600"
                      >
                        Certificate →
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mt-14 rounded-xl border border-gold-500/30 bg-cream-100 p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-maroon-900">
          Inspect a {district.odop.toLowerCase()} photo
        </h2>
        <p className="mt-2 text-sm text-ink-600">
          Run the authenticity scanner pre-loaded with {district.name}.
        </p>
        <Link
          href={`/scan?district=${district.id}`}
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-maroon-800 px-5 py-3 text-sm font-semibold text-cream-50 hover:bg-maroon-700"
        >
          Scan a craft →
        </Link>
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  small,
  large,
}: {
  label: string;
  value: string;
  small?: boolean;
  large?: boolean;
}) {
  return (
    <div className="rounded-lg border border-ink-100 bg-cream-50 px-4 py-3">
      <div
        className={
          "font-display font-bold text-maroon-800 " +
          (large ? "text-2xl" : small ? "text-xs" : "text-lg")
        }
      >
        {value}
      </div>
      <div className="mt-0.5 text-[11px] text-ink-500">{label}</div>
    </div>
  );
}

function CheckGlyph({ tone }: { tone: "verified" | "fake" }) {
  const color = tone === "verified" ? "text-verified-600" : "text-fake-600";
  return (
    <span className={"mt-0.5 inline-flex h-4 w-4 shrink-0 " + color}>
      {tone === "verified" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8.5 L6.5 12 L13 4" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <line x1="4" y1="4" x2="12" y2="12" />
          <line x1="12" y1="4" x2="4" y2="12" />
        </svg>
      )}
    </span>
  );
}

const TILE_PALETTE: Record<string, { bg: string }> = {
  _default: { bg: "linear-gradient(135deg,#7c1d2e,#5e1422)" },
  varanasi: { bg: "linear-gradient(135deg,#7c1d2e 0%,#b81d3a 55%,#c9a227 140%)" },
  lucknow: { bg: "linear-gradient(135deg,#fbf3e6,#f6e8d0)" },
  moradabad: { bg: "linear-gradient(135deg,#8c6c16,#4a3710)" },
  firozabad: { bg: "linear-gradient(135deg,#b81d3a,#7c1d2e)" },
  bhadohi: { bg: "linear-gradient(135deg,#5e1422,#2a060f)" },
  saharanpur: { bg: "linear-gradient(135deg,#6b4f15,#4a3710)" },
  agra: { bg: "linear-gradient(135deg,#7c1d2e,#2a060f)" },
  aligarh: { bg: "linear-gradient(135deg,#4a3710,#2a060f)" },
  azamgarh: { bg: "linear-gradient(135deg,#1a1614,#2a060f)" },
  kannauj: { bg: "linear-gradient(135deg,#8c6c16,#b81d3a)" },
  bulandshahr: { bg: "linear-gradient(135deg,#0b5e40,#7c1d2e)" },
};
