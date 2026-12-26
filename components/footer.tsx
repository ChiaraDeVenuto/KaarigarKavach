import Link from "next/link";
import { LogoMark } from "./nav";
import { GI_TAGGED_COUNT, TOTAL_ARTISANS } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-ink-100 bg-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-9 w-9" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold text-maroon-800">
                  KaarigarKavach
                </span>
                <span className="font-deva text-[11px] text-gold-700">
                  कारीगर कवच
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-ink-600">
              A shield for the makers of Uttar Pradesh's One District One
              Product crafts. AI authenticity scanning, a vernacular artisan
              agent, tamper-proof QR certificates and a verified marketplace,
              built for all 75 districts.
            </p>
            <p className="mt-4 text-xs text-ink-500">
              {formatNumber(TOTAL_ARTISANS)}+ artisans represented across the
              dataset. {GI_TAGGED_COUNT} districts carry a registered GI tag.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-maroon-800">
              Build
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              <li>
                <Link href="/scan" className="hover:text-maroon-800">
                  Authenticity scan
                </Link>
              </li>
              <li>
                <Link href="/agent" className="hover:text-maroon-800">
                  Artisan agent
                </Link>
              </li>
              <li>
                <Link href="/marketplace" className="hover:text-maroon-800">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-maroon-800">
                  Impact dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-maroon-800">
              Project
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              <li>
                <Link href="/about" className="hover:text-maroon-800">
                  About the team
                </Link>
              </li>
              <li>
                <Link href="/about#problem" className="hover:text-maroon-800">
                  The counterfeit problem
                </Link>
              </li>
              <li>
                <Link href="/about#how" className="hover:text-maroon-800">
                  How the scan works
                </Link>
              </li>
              <li>
                <a
                  href="https://hackuttarpradesh.riwacreatives.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-maroon-800"
                >
                  Hack Uttar Pradesh 2026 ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink-200 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>
            Built for Hack Uttar Pradesh 2026 by Team ChiaraDev. ODOP and GI
            data sourced from the official UP ODOP portal.
          </p>
          <p>
            <span className="font-deva">भारत के लिए, उत्तर प्रदेश से।</span>{" "}
            Build from U.P. for Bharat.
          </p>
        </div>
      </div>
    </footer>
  );
}
