"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { cn, confidenceLabel, formatINR, verdictLabel, verdictTone } from "@/lib/utils";
import type { ScanResult } from "@/lib/types";

export type DistrictOption = {
  id: string;
  name: string;
  nameDeva: string;
  region: string;
  regionLabel: string;
  odop: string;
  category: string;
  giTagged: boolean;
  giYear?: string;
};

type Props = {
  districts: DistrictOption[];
  llmLive: boolean;
  initialDistrictId?: string;
};

type Sample = {
  id: string;
  label: string;
  districtId: string;
  craft: string;
  price: number;
  bg: string;
  motif: string;
};

const SAMPLES: Sample[] = [
  {
    id: "s-banarasi",
    label: "Banarasi silk saree",
    districtId: "varanasi",
    craft: "Banarasi Silk & Zari Sarees",
    price: 24500,
    bg: "linear-gradient(135deg,#7c1d2e 0%,#b81d3a 55%,#c9a227 140%)",
    motif: "#fdf0cc",
  },
  {
    id: "s-chikankari",
    label: "Chikankari kurti",
    districtId: "lucknow",
    craft: "Lucknow Chikankari & Zardozi",
    price: 3800,
    bg: "linear-gradient(135deg,#fbf3e6,#f6e8d0)",
    motif: "#7c1d2e",
  },
  {
    id: "s-brass",
    label: "Engraved brass surahi",
    districtId: "moradabad",
    craft: "Moradabad Brass Metalware",
    price: 6200,
    bg: "linear-gradient(135deg,#8c6c16,#4a3710)",
    motif: "#edc75a",
  },
  {
    id: "s-bangles",
    label: "Glass bangle set",
    districtId: "firozabad",
    craft: "Firozabad Glass",
    price: 1400,
    bg: "linear-gradient(135deg,#b81d3a,#7c1d2e)",
    motif: "#faf0cc",
  },
];

export function Scanner({ districts, llmLive, initialDistrictId }: Props) {
  const [districtId, setDistrictId] = useState(
    initialDistrictId && districts.some((d) => d.id === initialDistrictId)
      ? initialDistrictId
      : "varanasi",
  );
  const [claimedCraft, setClaimedCraft] = useState(
    districts.find((d) => d.id === (initialDistrictId || "varanasi"))?.odop ||
      "",
  );
  const [productName, setProductName] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [sampleMode, setSampleMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const grouped = useMemo(() => {
    const map = new Map<string, { label: string; items: DistrictOption[] }>();
    for (const d of districts) {
      const key = d.region;
      if (!map.has(key))
        map.set(key, { label: d.regionLabel, items: [] });
      map.get(key)!.items.push(d);
    }
    return Array.from(map.entries());
  }, [districts]);

  function onDistrictChange(id: string) {
    setDistrictId(id);
    const d = districts.find((x) => x.id === id);
    if (d) setClaimedCraft(d.odop);
  }

  function onFile(file: File) {
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("Image is larger than 8 MB. Please use a smaller file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const base64 = dataUrl.split(",")[1] || "";
      setImageBase64(base64);
      setMimeType(file.type);
      setFileName(file.name);
      setSampleMode(false);
    };
    reader.onerror = () => setError("Could not read the file.");
    reader.readAsDataURL(file);
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) onFile(file);
  }

  function pickSample(s: Sample) {
    setDistrictId(s.districtId);
    setClaimedCraft(s.craft);
    setSampleMode(true);
    setImageBase64(null);
    setFileName(null);
    setError(null);
    setResult(null);
    if (fileInput.current) fileInput.current.value = "";
  }

  function clearImage() {
    setImageBase64(null);
    setFileName(null);
    setSampleMode(false);
    if (fileInput.current) fileInput.current.value = "";
  }

  async function analyze() {
    setError(null);
    setResult(null);
    if (!sampleMode && !imageBase64) {
      setError("Upload a craft photo or pick a sample to inspect.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          districtId,
          claimedCraft,
          productName,
          sample: sampleMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Scan failed.");
      } else {
        setResult(data as ScanResult);
        // Persist so the certificate page can render it.
        try {
          localStorage.setItem(
            `kk-scan-${(data as ScanResult).id}`,
            JSON.stringify(data),
          );
        } catch {
          /* localStorage may be unavailable; certificate page will note it. */
        }
      }
    } catch {
      setError("Network error while scanning.");
    } finally {
      setLoading(false);
    }
  }

  const ready = Boolean(districtId && (imageBase64 || sampleMode));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon-700">
          Authenticity scanner
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
          Inspect a craft photo like an ODOP expert
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-ink-600">
          Pick the craft and district, upload one front photo, and the scanner
          weighs the visible evidence against the genuine and counterfeit
          telltale signs for that category.
        </p>
        {!llmLive && (
          <p className="mt-3 rounded-md border border-suspect-500/30 bg-suspect-50 px-3 py-2 text-xs text-suspect-600">
            Demo mode: GEMINI_API_KEY is not set, so the inspector runs a
            domain-aware mock. Add a key in <code>.env</code> for a live
            multimodal read.
          </p>
        )}
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* ---- Form ---- */}
        <div className="rounded-xl border border-ink-100 bg-cream-50 p-6 shadow-craft">
          <label className="block text-sm font-semibold text-maroon-900">
            District of claimed origin
          </label>
          <select
            value={districtId}
            onChange={(e) => onDistrictChange(e.target.value)}
            className="mt-2 w-full rounded-md border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 focus:border-maroon-600 focus:outline-none"
          >
            {grouped.map(([regionKey, group]) => (
              <optgroup key={regionKey} label={group.label}>
                {group.items.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} — {d.odop}
                    {d.giTagged ? " (GI)" : ""}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {(() => {
            const d = districts.find((x) => x.id === districtId);
            return d ? (
              <p className="mt-1.5 text-xs text-ink-500">
                {d.name} · <span className="font-deva">{d.nameDeva}</span>
                {d.giTagged ? ` · GI tag ${d.giYear}` : " · not GI-tagged"}
              </p>
            ) : null;
          })()}

          <label className="mt-5 block text-sm font-semibold text-maroon-900">
            Claimed craft
          </label>
          <input
            type="text"
            value={claimedCraft}
            onChange={(e) => setClaimedCraft(e.target.value)}
            className="mt-2 w-full rounded-md border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 focus:border-maroon-600 focus:outline-none"
          />

          <label className="mt-5 block text-sm font-semibold text-maroon-900">
            Product name (optional)
          </label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g. Rangmahal Banarasi Saree"
            className="mt-2 w-full rounded-md border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 focus:border-maroon-600 focus:outline-none"
          />

          {/* Sample tiles */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-maroon-900">
              Or pick a sample to inspect
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SAMPLES.map((s) => {
                const active = sampleMode && districtId === s.districtId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => pickSample(s)}
                    className={cn(
                      "overflow-hidden rounded-md border text-left transition",
                      active
                        ? "border-maroon-600 ring-2 ring-maroon-200"
                        : "border-ink-200 hover:border-maroon-400",
                    )}
                  >
                    <span
                      className="block h-16 w-full"
                      style={{ background: s.bg }}
                      aria-hidden
                    />
                    <span className="block px-2 py-1.5">
                      <span className="block text-[11px] font-semibold text-ink-800">
                        {s.label}
                      </span>
                      <span className="block text-[10px] text-ink-500">
                        {formatINR(s.price)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-maroon-900">
              Upload a craft photo
            </p>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={onDrop}
              className="mt-2 rounded-md border border-dashed border-ink-300 bg-cream-100 px-4 py-6 text-center"
            >
              {imageBase64 ? (
                <div className="flex flex-col items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`data:${mimeType};base64,${imageBase64}`}
                    alt="Uploaded craft"
                    className="max-h-40 rounded-md border border-ink-200 object-contain"
                  />
                  <div className="flex items-center gap-3 text-xs text-ink-600">
                    <span className="truncate max-w-[12rem]">{fileName}</span>
                    <button
                      type="button"
                      onClick={clearImage}
                      className="text-maroon-700 hover:text-maroon-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-ink-600">
                    Drag a photo here, or
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    className="rounded-md border border-maroon-300 px-3 py-1.5 text-sm font-medium text-maroon-800 hover:bg-maroon-50"
                  >
                    Choose file
                  </button>
                  <p className="text-[11px] text-ink-400">
                    JPG, PNG or WEBP · up to 8 MB
                  </p>
                </div>
              )}
              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onFile(f);
                }}
              />
            </div>
            {sampleMode && (
              <p className="mt-2 text-[11px] text-suspect-600">
                Sample mode active — the inspector will run a domain-aware mock
                without an image. Upload a real photo for a live read.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={analyze}
            disabled={!ready || loading}
            className={cn(
              "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition",
              ready && !loading
                ? "bg-maroon-800 text-cream-50 hover:bg-maroon-700"
                : "cursor-not-allowed bg-ink-200 text-ink-500",
            )}
          >
            {loading ? (
              <>
                <Spinner /> Inspecting…
              </>
            ) : (
              <>Inspect the craft →</>
            )}
          </button>

          {error && (
            <p className="mt-3 rounded-md border border-fake-500/30 bg-fake-50 px-3 py-2 text-xs text-fake-600">
              {error}
            </p>
          )}
        </div>

        {/* ---- Result ---- */}
        <div className="rounded-xl border border-ink-100 bg-cream-50 p-6 shadow-craft">
          {!result && !loading && (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="bg-paisley h-24 w-24 rounded-full opacity-30" aria-hidden />
              <p className="mt-4 max-w-xs text-sm text-ink-500">
                The authenticity report will appear here. Pick a craft and
                upload a photo to begin.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <Spinner large />
              <p className="mt-4 text-sm text-ink-600">
                Reading weave, motifs and finish…
              </p>
            </div>
          )}

          {result && !loading && (
            <ResultCard result={result} llmLive={llmLive} />
          )}
        </div>
      </div>
    </div>
  );
}

function ResultCard({
  result,
  llmLive,
}: {
  result: ScanResult;
  llmLive: boolean;
}) {
  const tone = verdictTone(result.verdict);
  const toneClasses =
    tone === "verified"
      ? "border-verified-500/30 bg-verified-50 text-verified-700"
      : tone === "fake"
        ? "border-fake-500/30 bg-fake-50 text-fake-600"
        : "border-suspect-500/30 bg-suspect-50 text-suspect-600";

  return (
    <div>
      <div className={cn("rounded-lg border p-4", toneClasses)}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
              Verdict
            </p>
            <p className="font-display text-xl font-bold">
              {verdictLabel(result.verdict)}
            </p>
          </div>
          <ConfidenceRing value={result.confidence} />
        </div>
        <p className="mt-2 text-xs opacity-80">
          {confidenceLabel(result.confidence)} ·{" "}
          {llmLive ? "live multimodal read" : "domain-aware mock read"}
        </p>
      </div>

      <div className="mt-4 rounded-md border border-ink-100 bg-cream-100 p-3 text-xs text-ink-600">
        <span className="font-semibold text-ink-800">Product:</span>{" "}
        {result.productName} ·{" "}
        <span className="font-semibold text-ink-800">Craft:</span>{" "}
        {result.claimedCraft} ·{" "}
        <span className="font-semibold text-ink-800">District:</span>{" "}
        {result.district}
      </div>

      <h3 className="mt-5 text-sm font-semibold text-maroon-900">
        Inspection checks
      </h3>
      <ul className="mt-2 space-y-2">
        {result.checks.map((c, i) => (
          <li
            key={i}
            className="rounded-md border border-ink-100 bg-white p-3"
          >
            <div className="flex items-center gap-2">
              <CheckIcon status={c.status} />
              <span className="text-sm font-medium text-ink-800">
                {c.label}
              </span>
              <span
                className={cn(
                  "ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
                  c.status === "pass"
                    ? "bg-verified-50 text-verified-600"
                    : c.status === "fail"
                      ? "bg-fake-50 text-fake-600"
                      : "bg-suspect-50 text-suspect-600",
                )}
              >
                {c.status}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-600">
              {c.note}
            </p>
          </li>
        ))}
      </ul>

      <h3 className="mt-5 text-sm font-semibold text-maroon-900">
        Inspector summary
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-700">
        {result.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/certificate/${result.id}`}
          className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-4 py-2.5 text-sm font-semibold text-maroon-950 hover:bg-gold-400"
        >
          Get QR certificate →
        </Link>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.removeItem(`kk-scan-${result.id}`);
            } catch {
              /* ignore */
            }
          }}
          className="text-sm text-ink-500"
        >
          Certificate saved to this browser
        </button>
      </div>
    </div>
  );
}

function ConfidenceRing({ value }: { value: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold">
        {value}
      </span>
    </div>
  );
}

function CheckIcon({ status }: { status: "pass" | "review" | "fail" }) {
  const color =
    status === "pass"
      ? "text-verified-600"
      : status === "fail"
        ? "text-fake-600"
        : "text-suspect-600";
  return (
    <span className={cn("inline-flex h-5 w-5 items-center justify-center", color)}>
      {status === "pass" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8.5 L6.5 12 L13 4" />
        </svg>
      ) : status === "fail" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <line x1="4" y1="4" x2="12" y2="12" />
          <line x1="12" y1="4" x2="4" y2="12" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="8" cy="8" r="6" />
          <line x1="8" y1="5" x2="8" y2="9" />
          <circle cx="8" cy="11" r="0.6" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}

function Spinner({ large }: { large?: boolean }) {
  const s = large ? "h-8 w-8" : "h-4 w-4";
  return (
    <svg className={cn("animate-spin", s)} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4" />
      <path d="M12 2 a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
