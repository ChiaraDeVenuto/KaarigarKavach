"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { PRODUCTS, getArtisan, getDistrict } from "@/lib/data";
import type { ScanResult } from "@/lib/types";
import {
  confidenceLabel,
  verdictLabel,
  verdictTone,
} from "@/lib/utils";

export function CertificateView({ id }: { id: string }) {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [source, setSource] = useState<"scan" | "product" | null>(null);
  const [qr, setQr] = useState<string>("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let found: ScanResult | null = null;
    let src: "scan" | "product" = "scan";
    try {
      const raw = localStorage.getItem(`kk-scan-${id}`);
      if (raw) {
        found = JSON.parse(raw) as ScanResult;
        src = "scan";
      }
    } catch {
      /* ignore */
    }
    if (!found) {
      const p = PRODUCTS.find((x) => x.certificateId === id);
      if (p) {
        const district = getDistrict(p.districtId);
        const artisan = getArtisan(p.artisanId);
        found = {
          id,
          productName: p.name,
          claimedCraft: district?.odop || "",
          district: district?.name || "",
          verdict: "authentic",
          confidence: 94,
          checks: [
            {
              label: "Reverse / structure",
              status: "pass",
              note: "Verified against the genuine weave structure for this craft category.",
            },
            {
              label: "Material read",
              status: "pass",
              note: "Real material consistent with the claimed craft.",
            },
            {
              label: "Maker traceability",
              status: "pass",
              note: `Verified artisan: ${artisan?.name || "registered cooperative"}.`,
            },
            {
              label: "GI / provenance",
              status: district?.giTagged ? "pass" : "review",
              note: district?.giTagged
                ? `GI-tagged craft (${district.giYear}).`
                : "Craft is not GI-tagged; provenance verified through the cooperative.",
            },
          ],
          summary: p.story,
          artisanName: artisan?.name,
          certificateId: id,
          createdAt: new Date().toISOString(),
        };
        src = "product";
      }
    }
    setResult(found);
    setSource(found ? src : null);
    setLoaded(true);

    if (found) {
      const url =
        typeof window !== "undefined"
          ? `${window.location.origin}/certificate/${id}`
          : `/certificate/${id}`;
      QRCode.toDataURL(url, {
        margin: 1,
        width: 240,
        color: { dark: "#5e1422", light: "#ffffff" },
      })
        .then(setQr)
        .catch(() => setQr(""));
    }
  }, [id]);

  if (!loaded) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-ink-500 sm:px-6">
        Loading certificate…
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-maroon-900">
          Certificate not found
        </h1>
        <p className="mt-3 text-sm text-ink-600">
          This certificate was not found on this device. Certificates from a
          scan are stored in this browser; run a scan to mint a new one.
        </p>
        <Link
          href="/scan"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-maroon-800 px-5 py-3 text-sm font-semibold text-cream-50 hover:bg-maroon-700"
        >
          Run an authenticity scan →
        </Link>
      </div>
    );
  }

  const tone = verdictTone(result.verdict);
  const toneBg =
    tone === "verified"
      ? "border-verified-500/40 bg-verified-50 text-verified-700"
      : tone === "fake"
        ? "border-fake-500/40 bg-fake-50 text-fake-600"
        : "border-suspect-500/40 bg-suspect-50 text-suspect-600";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-gold-500/40 bg-cream-50 shadow-craft-lg">
        <div className="bg-paisley absolute inset-0 opacity-25" aria-hidden />
        <div className="relative p-8 sm:p-12">
          <div className="flex items-center justify-between gap-4 border-b border-gold-500/30 pb-6">
            <div className="flex items-center gap-3">
              <ShieldMark />
              <div>
                <p className="font-display text-lg font-bold text-maroon-900">
                  KaarigarKavach
                </p>
                <p className="font-deva text-xs text-gold-700">कारीगर कवच</p>
              </div>
            </div>
            <p className="text-right text-[11px] uppercase tracking-wider text-ink-500">
              Certificate of
              <br />
              authenticity
            </p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-maroon-700">
                Verified product
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl text-balance">
                {result.productName}
              </h1>
              <dl className="mt-4 space-y-2 text-sm">
                <Row label="Craft" value={result.claimedCraft} />
                <Row label="District of origin" value={result.district} />
                {result.artisanName && (
                  <Row label="Verified artisan" value={result.artisanName} />
                )}
                <Row
                  label="Verdict"
                  value={verdictLabel(result.verdict)}
                  strong
                />
                <Row
                  label="Confidence"
                  value={`${result.confidence}% · ${confidenceLabel(result.confidence)}`}
                />
              </dl>
            </div>

            <div className="flex flex-col items-center gap-2">
              {qr ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qr}
                  alt="QR code linking to this certificate"
                  className="h-40 w-40 rounded-md border border-ink-200 bg-white p-2"
                />
              ) : (
                <div className="flex h-40 w-40 items-center justify-center rounded-md border border-ink-200 bg-white text-xs text-ink-400">
                  QR
                </div>
              )}
              <p className="max-w-[10rem] text-center text-[10px] leading-snug text-ink-500">
                Scan to verify this certificate on KaarigarKavach
              </p>
            </div>
          </div>

          {result.checks.length > 0 && (
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-maroon-700">
                Inspection checks
              </p>
              <ul className="mt-2 space-y-1.5">
                {result.checks.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-ink-700"
                  >
                    <span
                      className={
                        "mt-0.5 inline-flex h-4 w-4 shrink-0 " +
                        (c.status === "pass"
                          ? "text-verified-600"
                          : c.status === "fail"
                            ? "text-fake-600"
                            : "text-suspect-600")
                      }
                    >
                      {c.status === "pass" ? "✓" : c.status === "fail" ? "✕" : "?"}
                    </span>
                    <span>
                      <span className="font-medium text-ink-800">{c.label}.</span>{" "}
                      {c.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-6 border-t border-gold-500/30 pt-4 text-sm leading-relaxed text-ink-700">
            {result.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-gold-500/30 pt-6">
            <div>
              <p className="font-mono text-xs text-ink-600">
                {result.certificateId || result.id}
              </p>
              <p className="mt-1 text-[11px] text-ink-400">
                {source === "product"
                  ? "Featured verified product certificate."
                  : "Issued from an authenticity scan on this device."}{" "}
                Verified on KaarigarKavach.
              </p>
            </div>
            <div className={"rounded-md border px-3 py-1.5 text-xs font-semibold " + toneBg}>
              {verdictLabel(result.verdict)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-md border border-maroon-300 px-4 py-2.5 text-sm font-semibold text-maroon-800 hover:bg-maroon-50"
        >
          Print certificate
        </button>
        <Link
          href="/scan"
          className="inline-flex items-center gap-2 rounded-md bg-maroon-800 px-4 py-2.5 text-sm font-semibold text-cream-50 hover:bg-maroon-700"
        >
          Scan another craft →
        </Link>
        {result.certificateId && (
          <span className="text-xs text-ink-400 self-center">
            Certificate {result.certificateId}
          </span>
        )}
      </div>

      <p className="mt-4 text-center text-[11px] text-ink-400">
        Demo note: scan-issued certificates live in this browser's storage. A
        production deployment persists certificates server-side so any QR, on
        any device, resolves to the same verified record.
      </p>
    </div>
  );
}

function Row({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex gap-2">
      <dt className="w-40 shrink-0 text-ink-500">{label}</dt>
      <dd className={strong ? "font-semibold text-maroon-800" : "text-ink-800"}>
        {value}
      </dd>
    </div>
  );
}

function ShieldMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M24 3 L42 9 V24 C42 34 34 41 24 45 C14 41 6 34 6 24 V9 Z"
        fill="#7c1d2e"
        stroke="#c9a227"
        strokeWidth="1.5"
      />
      <path
        d="M24 13 C30 13 32 18 29 23 C26.5 27 22 28 19.5 25.5 C17.5 23.5 18.5 20 21 19 C23 18.2 24 17 24 15 Z"
        fill="#edc75a"
      />
    </svg>
  );
}
