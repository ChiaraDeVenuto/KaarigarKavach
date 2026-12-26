import Link from "next/link";
import {
  DISTRICTS,
  PRODUCTS,
  REGIONS,
  getDistrict,
  getArtisan,
} from "@/lib/data";
import { formatINR, formatNumber } from "@/lib/utils";

export const metadata = {
  title: "Marketplace",
  description:
    "Browse verified ODOP crafts across all 75 districts of Uttar Pradesh.",
};

export default function MarketplacePage() {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
          Verified marketplace
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
          One craft, one district, one verified origin
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-ink-600">
          Every listing carries a KaarigarKavach QR certificate. Browse by
          district, see the artisan, the craft story and the authenticity report
          behind each product.
        </p>
      </header>

      {/* Featured products */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Featured verified listings
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => {
            const d = getDistrict(p.districtId);
            const a = getArtisan(p.artisanId);
            return (
              <article
                key={p.id}
                className="overflow-hidden rounded-xl border border-ink-100 bg-cream-50 shadow-craft"
              >
                <FeaturedTile districtId={p.districtId} />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-maroon-900">
                      {p.name}
                    </h3>
                    <span className="rounded-full bg-verified-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-verified-600">
                      verified
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-500">
                    {a?.name} · {d?.name}
                  </p>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-ink-600">
                    {p.story}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-maroon-800">
                      {formatINR(p.priceINR)}
                    </span>
                    <Link
                      href={`/certificate/${p.certificateId?.replace(/^KK-/, "KK-") || p.id}`}
                      className="text-xs font-semibold text-maroon-700 hover:text-maroon-600"
                    >
                      View certificate →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Districts by region */}
      {REGIONS.map((r) => {
        const districts = DISTRICTS.filter((d) => d.region === r.id);
        return (
          <section key={r.id} className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink-100 pb-3">
              <div>
                <p className="font-deva text-xs text-gold-700">{r.hub}</p>
                <h2 className="font-display text-2xl font-bold text-maroon-900">
                  {r.name}
                </h2>
              </div>
              <p className="text-xs text-ink-500">
                {districts.length} districts
              </p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {districts.map((d) => (
                <Link
                  key={d.id}
                  href={`/marketplace/${d.id}`}
                  className="group flex flex-col rounded-lg border border-ink-100 bg-cream-50 p-4 transition hover:border-maroon-300 hover:shadow-craft"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-maroon-900">
                      {d.name}
                    </h3>
                    {d.giTagged && (
                      <span className="rounded-full bg-verified-50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-verified-600">
                        GI
                      </span>
                    )}
                  </div>
                  <p className="font-deva text-xs text-gold-700">{d.nameDeva}</p>
                  <p className="mt-2 text-sm text-ink-600">{d.odop}</p>
                  <p className="mt-3 text-[11px] text-ink-400">
                    {formatNumber(d.artisans)} artisans · {d.category}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function FeaturedTile({ districtId }: { districtId: string }) {
  const palette =
    TILE_PALETTE[districtId] || TILE_PALETTE._default;
  return (
    <div
      className="relative h-32 w-full"
      style={{ background: palette.bg }}
      aria-hidden
    >
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke={palette.motif} strokeWidth="1.1" opacity="0.55">
          <path d="M30 18 C52 18 60 38 48 56 C38 70 22 72 14 62 C8 54 12 42 22 38 C30 35 34 30 34 24 Z" />
          <path d="M150 40 C172 40 180 60 168 78 C158 92 142 94 134 84 C128 76 132 64 142 60 Z" />
          <circle cx="100" cy="50" r="12" />
          <circle cx="100" cy="50" r="5" />
        </g>
      </svg>
    </div>
  );
}

const TILE_PALETTE: Record<string, { bg: string; motif: string }> = {
  _default: { bg: "linear-gradient(135deg,#7c1d2e,#5e1422)", motif: "#edc75a" },
  varanasi: { bg: "linear-gradient(135deg,#7c1d2e 0%,#b81d3a 55%,#c9a227 140%)", motif: "#fdf0cc" },
  lucknow: { bg: "linear-gradient(135deg,#fbf3e6,#f6e8d0)", motif: "#7c1d2e" },
  moradabad: { bg: "linear-gradient(135deg,#8c6c16,#4a3710)", motif: "#edc75a" },
  firozabad: { bg: "linear-gradient(135deg,#b81d3a,#7c1d2e)", motif: "#faf0cc" },
  bhadohi: { bg: "linear-gradient(135deg,#5e1422,#2a060f)", motif: "#c9a227" },
  saharanpur: { bg: "linear-gradient(135deg,#6b4f15,#4a3710)", motif: "#edc75a" },
  agra: { bg: "linear-gradient(135deg,#7c1d2e,#2a060f)", motif: "#edc75a" },
  aligarh: { bg: "linear-gradient(135deg,#4a3710,#2a060f)", motif: "#c9a227" },
  azamgarh: { bg: "linear-gradient(135deg,#1a1614,#2a060f)", motif: "#edc75a" },
  kannauj: { bg: "linear-gradient(135deg,#8c6c16,#b81d3a)", motif: "#fdf0cc" },
  bulandshahr: { bg: "linear-gradient(135deg,#0b5e40,#7c1d2e)", motif: "#edc75a" },
};
