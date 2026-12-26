// Small utility helpers — no external deps.

export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatINR(n: number): string {
  return "\u20B9" + n.toLocaleString("en-IN");
}

export function formatNumber(n: number): string {
  return n.toLocaleString("en-IN");
}

export function confidenceLabel(c: number): string {
  if (c >= 85) return "High confidence";
  if (c >= 65) return "Moderate confidence";
  if (c >= 45) return "Low confidence";
  return "Very low confidence";
}

export function verdictLabel(v: string): string {
  switch (v) {
    case "authentic":
      return "Authentic";
    case "likely-authentic":
      return "Likely authentic";
    case "needs-review":
      return "Needs expert review";
    case "likely-counterfeit":
      return "Likely counterfeit";
    case "counterfeit":
      return "Counterfeit detected";
    default:
      return v;
  }
}

export function verdictTone(v: string): string {
  switch (v) {
    case "authentic":
    case "likely-authentic":
      return "verified";
    case "needs-review":
      return "suspect";
    case "likely-counterfeit":
    case "counterfeit":
      return "fake";
    default:
      return "suspect";
  }
}

// Deterministic short id for certificates (not crypto, demo only).
export function makeCertificateId(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) | 0;
  }
  const hex = (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
  const rnd = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0");
  return `KK-${hex}-${rnd}`;
}
