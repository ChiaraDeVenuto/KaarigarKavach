import Link from "next/link";
import { DISTRICTS, REGIONS, GI_TAGGED_COUNT, TOTAL_ARTISANS } from "@/lib/data";
import { formatINR, formatNumber } from "@/lib/utils";

const FEATURED = [
  "varanasi",
  "lucknow",
  "moradabad",
  "firozabad",
  "bhadohi",
  "saharanpur",
];

export default function Home() {
  const featured = FEATURED.map((id) =>
    DISTRICTS.find((d) => d.id === id)!,
  ).filter(Boolean);

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden bg-maroon-900 text-cream-50">
        <div className="bg-paisley absolute inset-0 opacity-40" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-br from-maroon-950/70 via-maroon-900/40 to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-maroon-950/40 px-3 py-1 text-xs font-medium tracking-wide text-gold-200">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            ODOP · Uttar Pradesh · 75 Districts
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] text-balance sm:text-6xl">
            Stop the fakes.
            <br />
            <span className="text-gold-gradient">Shield the makers</span> of
            Uttar Pradesh.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-cream-200">
            KaarigarKavach uses multimodal AI to tell a real Banarasi silk from
            a power-loom copy, hands the artisan a vernacular voice agent in
            Hindi and Awadhi, and stamps every verified product with a
            tamper-proof QR certificate.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-maroon-950 shadow-craft transition hover:bg-gold-400"
            >
              Scan a craft
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/agent"
              className="inline-flex items-center gap-2 rounded-md border border-cream-200/40 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-cream-50/10"
            >
              Meet the artisan agent
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-cream-200/15 pt-8 sm:grid-cols-4">
            {[
              { v: "75", l: "UP districts covered" },
              { v: String(GI_TAGGED_COUNT), l: "GI-tagged crafts" },
              { v: formatNumber(TOTAL_ARTISANS) + "+", l: "Artisans in dataset" },
              { v: "4", l: "AI pillars" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-3xl font-bold text-gold-300">
                  {s.v}
                </dt>
                <dd className="mt-1 text-xs text-cream-200/80">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- Problem ---- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
              The counterfeit drain
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
              A real Banarasi saree costs {formatINR(15000)} to weave.
              <br />A power-loom copy sells for {formatINR(2000)} with the same
              label.
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-ink-600">
              The One District One Product scheme put a craft on the map for
              each of UP's 75 districts. The GI tag exists on paper. It dies in
              the bazaar, where machine-made goods carry the same name, the same
              motifs and a fraction of the price. The artisan loses income, the
              buyer loses trust, and the heritage slowly thins.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-ink-600">
              Paper certificates forge in seconds. WhatsApp storefronts move
              fakes overnight. The only honest signal left is the craft itself,
              read by an expert eye, at scale.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: formatINR(15000), l: "Genuine Banarasi silk, hand-loomed", t: "verified" },
              { n: formatINR(2000), l: "Power-loom copy, same label", t: "fake" },
              { n: "75", l: "Districts, one craft each", t: "neutral" },
              { n: "38", l: "Crafts with a registered GI tag", t: "neutral" },
            ].map((c) => (
              <div
                key={c.l}
                className={
                  "rounded-lg border p-5 " +
                  (c.t === "fake"
                    ? "border-fake-500/30 bg-fake-50"
                    : c.t === "verified"
                      ? "border-verified-500/30 bg-verified-50"
                      : "border-ink-100 bg-cream-100")
                }
              >
                <div
                  className={
                    "font-display text-2xl font-bold " +
                    (c.t === "fake"
                      ? "text-fake-600"
                      : c.t === "verified"
                        ? "text-verified-600"
                        : "text-maroon-800")
                  }
                >
                  {c.n}
                </div>
                <div className="mt-1.5 text-xs leading-snug text-ink-600">
                  {c.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="rule-gold mx-auto max-w-6xl" />

      {/* ---- Solution pillars ---- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
            One platform, four pillars
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
            The craft itself becomes the proof.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-ink-600">
            KaarigarKavach reads the craft like an inspector, helps the artisan
            in their own language, and turns a verified product into a
            traceable, sellable asset.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <article
              key={p.title}
              className="group rounded-xl border border-ink-100 bg-cream-50 p-6 shadow-craft transition hover:-translate-y-0.5 hover:shadow-craft-lg"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-maroon-50 font-display text-sm font-bold text-maroon-800">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-maroon-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {p.body}
              </p>
              <p className="mt-3 text-xs font-medium text-gold-700">{p.tag}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---- Featured crafts ---- */}
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
                Headline crafts
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
                Six crafts that anchor the platform
              </h2>
            </div>
            <Link
              href="/marketplace"
              className="text-sm font-semibold text-maroon-800 hover:text-maroon-600"
            >
              Browse all 75 districts →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((d) => (
              <Link
                key={d.id}
                href={`/marketplace/${d.id}`}
                className="group overflow-hidden rounded-xl border border-ink-100 bg-cream-50 shadow-craft transition hover:shadow-craft-lg"
              >
                <CraftTile district={d.id} craft={d.odop} />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-maroon-900">
                      {d.name}
                    </h3>
                    {d.giTagged && (
                      <span className="rounded-full bg-verified-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-verified-600">
                        GI {d.giYear}
                      </span>
                    )}
                  </div>
                  <p className="font-deva mt-0.5 text-xs text-gold-700">
                    {d.nameDeva}
                  </p>
                  <p className="mt-2 text-sm text-ink-600">{d.odop}</p>
                  <p className="mt-4 text-xs font-semibold text-maroon-700 group-hover:text-maroon-600">
                    Scan a sample →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- How it works ---- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            From a phone photo to a verified listing
          </h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-xl border border-ink-100 bg-cream-50 p-6 shadow-craft"
            >
              <span className="font-display text-5xl font-bold text-maroon-100">
                {i + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-maroon-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---- Regions ---- */}
      <section className="bg-maroon-900 py-20 text-cream-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">
              Six regions, one confluence
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-balance">
              Built for every corner of Uttar Pradesh
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <div
                key={r.id}
                className="rounded-xl border border-cream-200/15 bg-maroon-950/40 p-5"
              >
                <p className="font-deva text-xs text-gold-300">{r.hub}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-cream-50">
                  {r.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-cream-200/80">
                  {r.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Final CTA ---- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-gold-500/30 bg-cream-100 p-10 text-center shadow-craft sm:p-16">
          <div className="bg-paisley absolute" aria-hidden />
          <h2 className="font-display text-3xl font-bold text-maroon-900 sm:text-4xl text-balance">
            Build from U.P. for Bharat.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-ink-600">
            Try the scanner on a craft photo, talk to the vernacular agent in
            Hindi, and watch a verified product earn its QR certificate.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 rounded-md bg-maroon-800 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-maroon-700"
            >
              Scan a craft now
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-md border border-maroon-200 px-5 py-3 text-sm font-semibold text-maroon-800 transition hover:bg-maroon-50"
            >
              Explore the marketplace
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const PILLARS = [
  {
    title: "Authenticity Scanner",
    body: "A multimodal model reasons over weave, motif, zari, glaze and tool marks against the genuine and counterfeit telltale signs for that craft category.",
    tag: "Multimodal AI",
  },
  {
    title: "Vernacular Artisan Agent",
    body: "A voice-first assistant in Hindi, Awadhi and Bhojpuri lists products, drafts marketing copy, prices fairly and explains PM Vishwakarma and ODOP schemes.",
    tag: "Voice AI · Indic",
  },
  {
    title: "Tamper-proof QR Certificate",
    body: "Every verified product gets a QR certificate with artisan, district, craft story and the authenticity report, shareable and verifiable by any buyer.",
    tag: "Provenance",
  },
  {
    title: "Verified Marketplace",
    body: "Buyers browse by district, see only verified listings, and a government dashboard tracks products verified, fakes blocked and income uplift per district.",
    tag: "Impact dashboard",
  },
];

const STEPS = [
  {
    title: "Snap the craft",
    body: "An artisan or buyer photographs the product. One front shot is enough to start; a reverse shot sharpens the call.",
  },
  {
    title: "AI inspects",
    body: "The scanner weighs the visible evidence against the craft's genuine and counterfeit signs and returns a verdict, confidence and a checklist.",
  },
  {
    title: "Certificate and listing",
    body: "A verified product earns a QR certificate and lands in the district marketplace. A counterfeit is flagged before it reaches a buyer.",
  },
];

// Decorative craft tile rendered with CSS/SVG so the demo never depends on
// external stock photography. Each craft gets its own colour band + motif.
function CraftTile({ district, craft }: { district: string; craft: string }) {
  const palette = TILE_PALETTE[district] || TILE_PALETTE._default;
  return (
    <div
      className="relative h-40 w-full overflow-hidden"
      style={{ background: palette.bg }}
      aria-label={craft}
    >
      <svg
        viewBox="0 0 200 100"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <g fill="none" stroke={palette.motif} strokeWidth="1.1" opacity="0.5">
          <path d="M30 18 C52 18 60 38 48 56 C38 70 22 72 14 62 C8 54 12 42 22 38 C30 35 34 30 34 24 C34 20 32 19 30 18 Z" />
          <path d="M150 40 C172 40 180 60 168 78 C158 92 142 94 134 84 C128 76 132 64 142 60 C150 57 154 52 154 46 Z" />
          <circle cx="100" cy="50" r="14" />
          <circle cx="100" cy="50" r="6" />
          <path d="M86 50 L114 50 M100 36 L100 64" />
        </g>
        <g fill={palette.motif} opacity="0.18">
          <circle cx="100" cy="50" r="3" />
        </g>
      </svg>
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
        <span className="rounded bg-maroon-950/55 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-cream-100">
          sample
        </span>
      </div>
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
};
