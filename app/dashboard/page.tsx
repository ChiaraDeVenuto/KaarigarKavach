import Link from "next/link";
import {
  DISTRICTS,
  REGIONS,
  districtMetrics,
} from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export const metadata = {
  title: "Impact Dashboard",
  description:
    "Verified scans, counterfeits blocked and artisan income uplift across the 75 districts of Uttar Pradesh.",
};

export default function DashboardPage() {
  const withMetrics = DISTRICTS.map((d) => ({
    district: d,
    ...districtMetrics(d.id),
  }));

  const totalVerified = withMetrics.reduce((s, m) => s + m.productsVerified, 0);
  const totalBlocked = withMetrics.reduce((s, m) => s + m.counterfeitBlocked, 0);
  const avgUplift = Math.round(
    withMetrics.reduce((s, m) => s + m.incomeUpliftPct, 0) / withMetrics.length,
  );

  const regionRows = REGIONS.map((r) => {
    const items = withMetrics.filter((m) => m.district.region === r.id);
    const verified = items.reduce((s, m) => s + m.productsVerified, 0);
    const blocked = items.reduce((s, m) => s + m.counterfeitBlocked, 0);
    return { region: r, verified, blocked, count: items.length };
  });
  const maxVerified = Math.max(...regionRows.map((r) => r.verified), 1);

  const topDistricts = [...withMetrics]
    .sort((a, b) => b.productsVerified - a.productsVerified)
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
          Impact dashboard
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
          One read of every district
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-ink-600">
          The same scan that protects a buyer feeds the cooperative and the
          state. Here is the aggregate view across all 75 districts.
        </p>
      </header>

      {/* Totals */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Total label="Products verified" value={formatNumber(totalVerified)} />
        <Total label="Counterfeits blocked" value={formatNumber(totalBlocked)} />
        <Total label="Avg artisan income uplift" value={"+" + avgUplift + "%"} />
      </div>

      {/* Region bars */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Verified scans by region
        </h2>
        <div className="mt-5 space-y-4">
          {regionRows.map((r) => (
            <div key={r.region.id}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-ink-800">
                  {r.region.name}
                </span>
                <span className="text-xs text-ink-500">
                  {formatNumber(r.verified)} verified ·{" "}
                  {formatNumber(r.blocked)} blocked
                </span>
              </div>
              <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-ink-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-maroon-700 to-gold-500"
                  style={{ width: `${(r.verified / maxVerified) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top districts */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-maroon-900">
          Top districts by verified scans
        </h2>
        <div className="mt-5 overflow-hidden rounded-xl border border-ink-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream-100 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-4 py-3 font-semibold">District</th>
                <th className="px-4 py-3 font-semibold">Craft</th>
                <th className="px-4 py-3 text-right font-semibold">Verified</th>
                <th className="px-4 py-3 text-right font-semibold">Blocked</th>
                <th className="px-4 py-3 text-right font-semibold">Uplift</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 bg-cream-50">
              {topDistricts.map((m) => (
                <tr key={m.district.id} className="hover:bg-cream-100">
                  <td className="px-4 py-3">
                    <Link
                      href={`/marketplace/${m.district.id}`}
                      className="font-medium text-maroon-800 hover:text-maroon-600"
                    >
                      {m.district.name}
                    </Link>
                    {m.district.giTagged && (
                      <span className="ml-2 rounded-full bg-verified-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-verified-600">
                        GI
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-ink-600">{m.district.odop}</td>
                  <td className="px-4 py-3 text-right text-ink-800">
                    {formatNumber(m.productsVerified)}
                  </td>
                  <td className="px-4 py-3 text-right text-fake-600">
                    {formatNumber(m.counterfeitBlocked)}
                  </td>
                  <td className="px-4 py-3 text-right text-verified-600">
                    +{m.incomeUpliftPct}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-8 text-[11px] text-ink-400">
        Representative illustrative metrics derived deterministically from the
        ODOP dataset. In production these aggregate real verified scan events,
        cooperative-reported income and GI-registry cross-checks.
      </p>
    </div>
  );
}

function Total({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink-100 bg-cream-50 p-6 shadow-craft">
      <p className="font-display text-3xl font-bold text-maroon-800">{value}</p>
      <p className="mt-1 text-xs text-ink-500">{label}</p>
    </div>
  );
}
