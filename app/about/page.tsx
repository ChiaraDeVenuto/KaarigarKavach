import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "KaarigarKavach: the team, the problem, how the scan works, the stack and the data sources.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
          About the project
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
          KaarigarKavach
        </h1>
        <p className="font-deva mt-1 text-gold-700">कारीगर कवच</p>
        <p className="mt-4 text-pretty leading-relaxed text-ink-700">
          A shield for the makers of Uttar Pradesh's One District One Product
          crafts. Built for Hack Uttar Pradesh 2026 by Team ChiaraDev.
        </p>
      </header>

      <section id="team" className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Team
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          <span className="font-semibold">Team ChiaraDev</span> — a solo
          builder entry. Chiara De Venuto is a student and builder working at
          the intersection of AI engineering and applied security, with prior
          hackathon work in multimodal AI, autonomous agents and quantum
          systems. KaarigarKavach brings that toolkit to a problem that
          quietly drains the livelihoods of millions of Indian artisans.
        </p>
      </section>

      <section id="problem" className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          The problem
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          The One District One Product scheme matched a signature craft to each
          of UP's 75 districts. 38 of those crafts carry a registered
          Geographical Indication tag. On paper, that should protect the maker.
          In the bazaar, it does not. A power-loom saree carries the same
          "Banarasi" label at a fraction of the hand-loom price. A cast brass
          vase is sold as hand-engraved Moradabad. The GI slip forges in
          seconds. The artisan loses income, the buyer loses trust, and the
          heritage slowly thins.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-700">
          The only honest signal left is the craft itself, read by an expert
          eye, at scale. That is what KaarigarKavach does.
        </p>
      </section>

      <section id="how" className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          How the scan works
        </h2>
        <ol className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700">
          <li>
            <span className="font-semibold text-maroon-800">1. Claim.</span> The
            artisan or buyer selects the district and the craft they are
            claiming, and uploads one front photo.
          </li>
          <li>
            <span className="font-semibold text-maroon-800">2. Reason.</span> A
            multimodal model inspects what is visible: weave or stitch
            structure, motifs, material sheen, selvedge, glaze pooling, tool
            marks, any label or GI slip. It weighs this against a curated set of
            genuine and counterfeit telltale signs for that craft category.
          </li>
          <li>
            <span className="font-semibold text-maroon-800">3. Verdict.</span>{" "}
            The scanner returns a verdict, a confidence score and an honest
            checklist. Where a single photo cannot settle a check, it marks the
            item for expert review rather than guessing.
          </li>
          <li>
            <span className="font-semibold text-maroon-800">
              4. Certificate.
            </span>{" "}
            A verified product earns a tamper-proof QR certificate and lands in
            the district marketplace. A counterfeit is flagged before it reaches
            a buyer.
          </li>
        </ol>
        <p className="mt-3 rounded-md border border-suspect-500/30 bg-suspect-50 px-3 py-2 text-xs text-suspect-600">
          The scanner is honest about its limits. A single photo is not a lab
          test. The model is asked to flag uncertainty rather than over-claim,
          and to recommend the additional evidence (reverse shot, real-zari
          burn test, GI slip) that settles a call.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Tech stack
        </h2>
        <ul className="mt-3 grid gap-2 text-sm text-ink-700 sm:grid-cols-2">
          <li>Next.js 16 (App Router) + TypeScript</li>
          <li>Tailwind CSS v4 design system</li>
          <li>Google Gemini multimodal model for authenticity reasoning</li>
          <li>Web Speech API for Hindi voice input and readback</li>
          <li>qrcode for tamper-proof QR certificates</li>
          <li>Vercel for deployment</li>
        </ul>
        <p className="mt-3 text-xs text-ink-500">
          Without a configured GEMINI_API_KEY the app runs in a domain-aware
          demo mode so it never breaks on a judge's laptop. Add a key in
          <code className="mx-1">.env</code> for a live multimodal read.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Data sources
        </h2>
        <ul className="mt-3 space-y-1.5 text-sm text-ink-700">
          <li>
            District / ODOP product / GI tag status: official UP ODOP portal,
            cross-checked with the public state index.
          </li>
          <li>
            Regional buckets follow the Hack Uttar Pradesh 2026 site framing.
          </li>
          <li>
            Craft telltale signs (genuine vs counterfeit) are curated from
            craft documentation and GI-registry descriptions.
          </li>
          <li>
            Artisan profiles and counts are representative, clearly labelled as
            illustrative in the UI.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Project deliverable
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          The full project brief, including the problem, the solution, the
          architecture and the AI disclosure, is available as a printable
          document.
        </p>
        <Link
          href="/DELIVERABLE.html"
          className="mt-3 inline-flex items-center gap-2 rounded-md border border-maroon-300 px-4 py-2.5 text-sm font-semibold text-maroon-800 hover:bg-maroon-50"
        >
          Open the deliverable →
        </Link>
      </section>
    </div>
  );
}
