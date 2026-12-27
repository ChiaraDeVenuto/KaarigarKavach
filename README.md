# KaarigarKavach

**कारीगर कवच · The shield for the makers of Uttar Pradesh's One District One Product crafts.**

Built for **Hack Uttar Pradesh 2026** (Riwa Creatives) by **Team ChiaraDev** — Arena: **ODOP & Heritage**, with a bridge to AI for Bharat.

> Build from U.P. for Bharat.

---

## What it is

KaarigarKavach protects the artisans of Uttar Pradesh's One District One Product (ODOP) crafts from counterfeits. It reads the craft itself like an expert inspector, helps the artisan in their own language, and turns every verified product into a traceable, sellable asset.

A real Banarasi silk saree costs ₹15,000 to weave. A power-loom copy, printed with the same motifs and labelled the same way, sells for ₹2,000. The paper GI certificate, the seller's story and the WhatsApp storefront all look identical. KaarigarKavach makes the craft the proof.

### Four pillars

1. **Authenticity Scanner** — a multimodal model inspects a single phone photo, weighs weave, motifs, zari, glaze and tool marks against curated genuine and counterfeit telltale signs for that craft category, and returns a verdict, a confidence score and an honest checklist.
2. **Vernacular Artisan Agent** — a voice-first assistant in Hindi, Awadhi and Bhojpuri that lists products, drafts marketing copy, prices fairly and explains PM Vishwakarma, ODOP, PMEGP and Mudra schemes.
3. **Tamper-proof QR Certificate** — every verified product gets a QR certificate carrying the artisan, district, craft story and authenticity report.
4. **Verified Marketplace & Impact Dashboard** — buyers browse only verified listings by district; a government dashboard aggregates verified scans, counterfeits blocked and artisan income uplift per district and region.

## Live demo

- **App:** _add Vercel deploy URL here_
- **Demo video (2–3 min):** _add demo video link here_
- **Project deliverable (printable PDF):** [`/DELIVERABLE.html`](./public/DELIVERABLE.html) — open in the browser, then Print → Save as PDF.

## Deploy to Vercel

The app is a standard Next.js project and deploys to Vercel in one click.

**Option A — Dashboard (easiest):**

1. Go to [vercel.com/new](https://vercel.com/new) and import the repo `ChiaraDeVenuto/KaarigarKavach`.
2. (Optional) Add the environment variable `GEMINI_API_KEY` with a free key from [aistudio.google.com/apikey](https://aistudio.google.com/apikey) for a live multimodal read. Without it the app runs in domain-aware demo mode.
3. Deploy. The build takes ~90 seconds.

**Option B — CLI:**

```bash
npm i -g vercel
vercel login        # one-time, browser OAuth
vercel --prod --yes # from the project root
# to enable the live LLM read:
vercel env add GEMINI_API_KEY production
vercel --prod --yes
```

The deploy needs no database and no other secrets. The demo runs with or without `GEMINI_API_KEY`.

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) add a Gemini key for the live multimodal read
cp .env.example .env
#   then edit .env and set GEMINI_API_KEY
#   get a free key at https://aistudio.google.com/apikey

# 3. Run the dev server
npm run dev
#   open http://localhost:3000

# 4. Production build
npm run build && npm start
```

### Demo mode

Without a `GEMINI_API_KEY`, both the scanner and the agent fall back to a **domain-aware mock** that uses the curated craft telltale signs. The demo never breaks on a judge's laptop. Add a key in `.env` for a live multimodal read.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) · React 19 · TypeScript |
| Design system | Tailwind CSS v4, Banarasi / chikankari palette |
| Multimodal AI | Google Gemini (authenticity reasoning + vernacular agent) |
| Voice | Web Speech API (hi-IN) for input and readback |
| Provenance | `qrcode` for tamper-proof QR certificates |
| Deployment | Vercel |

## Data and sources

- **District / ODOP product / GI tag status:** official UP ODOP portal, cross-checked with the public state index. All 75 districts covered, 38 GI-tagged.
- **Regional buckets:** follow the Hack Uttar Pradesh 2026 site framing (Awadh HQ, NCR West, Purvanchal, Doab Central, Braj, Bundelkhand).
- **Craft telltale signs** (genuine vs counterfeit): curated from craft documentation and GI-registry descriptions, one set per craft category.
- **Artisan profiles and counts:** representative, clearly labelled as illustrative in the UI.

## Project structure

```
kaarigar-kavach/
├── app/
│   ├── page.tsx                 # Landing
│   ├── scan/                    # Authenticity scanner
│   ├── agent/                   # Vernacular artisan agent
│   ├── marketplace/             # All 75 districts + [id] detail
│   ├── certificate/[id]/        # QR certificate (client, localStorage-backed)
│   ├── dashboard/               # Government impact dashboard
│   ├── about/                   # Team, problem, how it works
│   └── api/
│       ├── scan/route.ts        # Multimodal authenticity route
│       └── agent/route.ts       # Vernacular agent route
├── components/                  # nav, footer, scanner, voice-agent
├── lib/                         # data (75 districts), types, utils, llm
├── public/
│   ├── DELIVERABLE.html         # Printable project deliverable
│   └── patterns/paisley.svg     # Decorative motif
└── README.md
```

## Notes for the judges

- Try the **Authenticity Scan** with a sample tile (no upload needed) or your own craft photo.
- Open the **Artisan Agent** in Chrome or Edge for Hindi voice input and readback. Ask _“मुझे अपने क्राफ्ट की कीमत तय करने में मदद करो”_ or _“explain PM Vishwakarma yojana”_.
- Every verified product links to a printable **QR certificate**.
- The full project brief lives at [`/DELIVERABLE.html`](./public/DELIVERABLE.html).

---

*This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).*
