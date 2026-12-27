#!/usr/bin/env python3
"""Build the Hack Uttar Pradesh 2026 submission deck for Team ChiaraDev."""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

# ---------------------------------------------------------------- palette
MAROON_DK = RGBColor(0x3D, 0x0C, 0x11)   # deep maroon, cover bg
MAROON = RGBColor(0x5C, 0x12, 0x24)       # heading maroon
GOLD = RGBColor(0xC9, 0xA2, 0x27)         # accent gold
CREAM = RGBColor(0xFB, 0xF6, 0xEC)        # content bg
CREAM_TX = RGBColor(0xF5, 0xEF, 0xE0)     # light text on dark
INK = RGBColor(0x2B, 0x1A, 0x1E)          # body text
MUTED = RGBColor(0x6B, 0x54, 0x58)        # secondary text

SW, SH = Inches(13.333), Inches(7.5)
MARGIN = Inches(0.75)

prs = Presentation()
prs.slide_width = SW
prs.slide_height = SH
BLANK = prs.slide_layouts[6]


def _bg(slide, color):
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = color


def _box(slide, l, t, w, h, anchor=MSO_ANCHOR.TOP):
    tb = slide.shapes.add_textbox(l, t, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = Inches(0.05)
    tf.margin_top = tf.margin_bottom = Inches(0.02)
    return tf


def _para(tf, text, size, color, bold=False, first=False,
          space_before=6, space_after=4, align=PP_ALIGN.LEFT,
          italic=False, font="Calibri"):
    p = tf.paragraphs[0] if first else tf.add_paragraph()
    p.alignment = align
    p.space_before = Pt(space_before)
    p.space_after = Pt(space_after)
    r = p.add_run()
    r.text = text
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = color
    r.font.name = font
    return p


def _rule(slide, top, color=GOLD, weight=Pt(3)):
    ln = slide.shapes.add_shape(1, MARGIN, top, Inches(3.0), weight)  # 1 = rectangle
    ln.fill.solid()
    ln.fill.fore_color.rgb = color
    ln.line.fill.background()
    return ln


def content_slide(title, kicker=None):
    s = prs.slides.add_slide(BLANK)
    _bg(s, CREAM)
    # gold side bar
    bar = s.shapes.add_shape(1, Inches(0), Inches(0), Inches(0.22), SH)
    bar.fill.solid()
    bar.fill.fore_color.rgb = MAROON
    bar.line.fill.background()

    top = Inches(0.55)
    if kicker:
        kf = _box(s, MARGIN, top, SW - MARGIN * 2, Inches(0.4))
        _para(kf, kicker.upper(), 15, GOLD, bold=True, first=True,
              space_before=0, space_after=0)
        top = top + Inches(0.42)

    tf = _box(s, MARGIN, top, SW - MARGIN * 2, Inches(1.0))
    _para(tf, title, 34, MAROON, bold=True, first=True,
          space_before=0, space_after=0, font="Calibri")
    _rule(s, top + Inches(0.92))
    return s


def bullets(slide, items, top=Inches(2.0), left=MARGIN,
            width=None, size=17, gap=12):
    width = width or (SW - MARGIN * 2)
    tf = _box(slide, left, top, width, SH - top - Inches(0.6))
    for i, it in enumerate(items):
        if isinstance(it, tuple):
            head, sub = it
            p = _para(tf, "●  " + head, size, MAROON, bold=True,
                      first=(i == 0), space_before=0 if i == 0 else gap,
                      space_after=2)
            _para(tf, "     " + sub, size - 2, INK, space_before=0,
                  space_after=0)
        else:
            _para(tf, "●  " + it, size, INK, first=(i == 0),
                  space_before=0 if i == 0 else gap, space_after=0)
    return tf


# ================================================================ 1. COVER
s = prs.slides.add_slide(BLANK)
_bg(s, MAROON_DK)

# gold hairline frame
fr = s.shapes.add_shape(1, Inches(0.35), Inches(0.35),
                        SW - Inches(0.7), SH - Inches(0.7))
fr.fill.background()
fr.line.color.rgb = GOLD
fr.line.width = Pt(1.5)

tf = _box(s, Inches(1.0), Inches(1.15), SW - Inches(2.0), Inches(1.2))
_para(tf, "HACK UTTAR PRADESH 2026", 22, GOLD, bold=True, first=True,
      space_before=0, space_after=0, align=PP_ALIGN.CENTER)

tf = _box(s, Inches(0.8), Inches(2.05), SW - Inches(1.6), Inches(1.5))
_para(tf, "KaarigarKavach", 66, CREAM_TX, bold=True, first=True,
      space_before=0, space_after=0, align=PP_ALIGN.CENTER)

tf = _box(s, Inches(1.6), Inches(3.5), SW - Inches(3.2), Inches(1.1))
_para(tf, "A shield for the makers of Uttar Pradesh's\n"
          "One District One Product crafts.",
      24, GOLD, first=True, space_before=0, space_after=0,
      align=PP_ALIGN.CENTER)

tf = _box(s, Inches(1.0), Inches(5.15), SW - Inches(2.0), Inches(1.3))
_para(tf, "Team ChiaraDev", 28, CREAM_TX, bold=True, first=True,
      space_before=0, space_after=6, align=PP_ALIGN.CENTER)
_para(tf, "Arena: ODOP & Heritage   ·   Bridging to AI for Bharat",
      18, CREAM_TX, space_before=0, space_after=0, align=PP_ALIGN.CENTER)

# ============================================== 2. THE PROBLEM
s = content_slide("The buyers can't verify. The makers can't prove.", "The problem")
bullets(s, [
    ("Artisans keep a fraction of retail.",
     "A Banarasi saree sells for ₹3,500-8,000 in Varanasi. The weaver who made it earns ₹400-900."),
    ("Fakery is the biggest threat to that value.",
     "A 2025 audit found 65% of what was sold online as \"handloom\" was powerloom or mill-print."),
    ("GI tags are being counterfeited at scale.",
     "38 of 75 UP districts hold a GI tag, yet counterfeiters sell \"Banarasi\" for ₹300."),
    ("The middleman captures the spread.",
     "No proof of origin means no premium for the maker and no trust for the buyer."),
], top=Inches(2.05), size=17, gap=16)

# ============================================== 3. THE INSIGHT
s = content_slide("One platform, five layers", "The solution")
bullets(s, [
    ("Multimodal AI scanner.", "A photo plus your district returns a craft verdict with a confidence score."),
    ("Vernacular artisan agent.", "Hindi, Awadhi and Bhojpuri voice help on pricing, listings and govt schemes."),
    ("Tamper-proof QR certificates.", "Every verified item gets a public, shareable proof of origin."),
    ("Verified marketplace.", "Buyers see the district, GI status and the artisan behind each piece."),
    ("Impact dashboard.", "Pricing, listings, scans and GI coverage across all 75 districts."),
], top=Inches(2.05), size=17, gap=13)

# ============================================== 4. DEMO WALKTHROUGH
s = content_slide("The demo, end to end", "Live walkthrough")
bullets(s, [
    ("1. Scan.", "Upload a photo, pick Varanasi, and the inspector returns a verdict with six named checks."),
    ("2. Certify.", "One tap issues a QR certificate at a public URL anyone can open and scan."),
    ("3. Browse.", "Explore 75 district storefronts with GI badges and verified artisan records."),
    ("4. Ask.", "Question the agent in Hindi on how to price Chikankari or which scheme applies."),
], top=Inches(2.05), size=18, gap=18)

# ============================================== 5. TECHNICAL ARCHITECTURE
s = content_slide("How it is built", "Technical architecture")
bullets(s, [
    ("Frontend.", "Next.js 16 (App Router, Cache Components) with React 19, Tailwind v4 and TypeScript."),
    ("AI layer.", "Google Gemini multimodal for the craft read, plus a domain-aware fallback so the demo never dies without a key."),
    ("Voice.", "Web Speech API tuned to hi-IN for the artisan agent."),
    ("Certificates.", "qrcode library with localStorage-backed records: no database, deployable in seconds."),
    ("Data.", "A hand-curated catalog of all 75 districts, 38 GI tags and 12 craft inspection guides."),
], top=Inches(2.05), size=16, gap=13)

# ============================================== 6. DATA FOUNDATION
s = content_slide("Built on the real ODOP map", "Data foundation")
bullets(s, [
    ("All 75 districts.", "Every district of Uttar Pradesh with its ODOP product and GI status."),
    ("38 GI-tagged districts.", "Mapped to the exact craft that earns the tag, from Banarasi silk to Lucknow Chikankari."),
    ("6 regions.", "Awadh, Bundelkhand, Western UP and the rest, for clean browsing."),
    ("Sourced officially.", "Drawn from odopup.in and kidharmilega.in, the government ODOP portals."),
    ("12 craft guides.", "Genuine-versus-counterfeit inspection criteria per category."),
], top=Inches(2.05), size=17, gap=14)

# ============================================== 7. WHY WE WIN
s = content_slide("Why this scores", "Judging criteria")
# two stat cards
for i, (big, lab) in enumerate([("25%", "Innovation"), ("30%", "Technical Complexity")]):
    cx = MARGIN + i * Inches(3.05)
    card = s.shapes.add_shape(1, cx, Inches(2.0), Inches(2.8), Inches(1.25))
    card.fill.solid()
    card.fill.fore_color.rgb = MAROON
    card.line.fill.background()
    ctf = card.text_frame
    ctf.word_wrap = True
    ctf.vertical_anchor = MSO_ANCHOR.MIDDLE
    _para(ctf, big, 40, GOLD, bold=True, first=True, space_before=0,
          space_after=0, align=PP_ALIGN.CENTER)
    _para(ctf, lab, 16, CREAM_TX, space_before=2, space_after=0,
          align=PP_ALIGN.CENTER)

bullets(s, [
    ("Innovation.", "Nobody pairs a photo authenticity read with a public QR certificate and a vernacular agent in one flow."),
    ("Technical complexity.", "Multimodal LLM, speech, QR and a 75-district data layer, wired end to end."),
    ("Relevance.", "It answers the ODOP arena directly and bridges to AI for Bharat through vernacular voice."),
    ("Completeness.", "A working demo, not a mockup: scan, certify, browse, ask."),
], top=Inches(3.55), size=16, gap=12)

# ============================================== 8. IMPACT & ROADMAP
s = content_slide("Where it goes next", "Impact and roadmap")
bullets(s, [
    ("Near term.", "Ship the live Gemini read in production and onboard artisans in Varanasi and Lucknow."),
    ("Then.", "Cooperative tie-ups, GI-slip OCR, and WhatsApp delivery for the artisan voice agent."),
    ("The prize.", "A trusted layer that lets a ₹6,000 saree prove it is worth ₹6,000, and lets the weaver keep more of it."),
], top=Inches(2.05), size=18, gap=20)

# ============================================== 9. AI DISCLOSURE
s = content_slide("AI disclosure", "Transparency")
bullets(s, [
    "This project and this presentation were developed with the assistance of generative AI tools for research, structuring and content generation.",
    "Final content has been reviewed and validated by the author.",
    "Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50, Italian Law 132/2025 Art. 13, EU Code of Practice on AI Transparency (2026), U.S. AI Labeling Act (S. 4915), U.S. H.R.8479, U.S. Executive Order on AI (Dec 2025), California TFAIA & AB 2013.",
], top=Inches(2.15), size=16, gap=16)

# ============================================== 10. CLOSING / LINKS
s = prs.slides.add_slide(BLANK)
_bg(s, MAROON_DK)
fr = s.shapes.add_shape(1, Inches(0.35), Inches(0.35),
                        SW - Inches(0.7), SH - Inches(0.7))
fr.fill.background()
fr.line.color.rgb = GOLD
fr.line.width = Pt(1.5)

tf = _box(s, Inches(1.0), Inches(1.5), SW - Inches(2.0), Inches(1.0))
_para(tf, "KaarigarKavach", 48, CREAM_TX, bold=True, first=True,
      space_before=0, space_after=0, align=PP_ALIGN.CENTER)

tf = _box(s, Inches(1.0), Inches(2.7), SW - Inches(2.0), Inches(2.4))
_para(tf, "GitHub", 18, GOLD, bold=True, first=True, space_before=0,
      space_after=4, align=PP_ALIGN.CENTER)
_para(tf, "github.com/ChiaraDeVenuto/KaarigarKavach", 20, CREAM_TX,
      space_before=0, space_after=18, align=PP_ALIGN.CENTER)
_para(tf, "Live demo and demo video", 18, GOLD, bold=True,
      space_before=0, space_after=4, align=PP_ALIGN.CENTER)
_para(tf, "attached to the Unstop submission form", 20, CREAM_TX,
      space_before=0, space_after=0, align=PP_ALIGN.CENTER)

tf = _box(s, Inches(1.0), Inches(5.7), SW - Inches(2.0), Inches(0.9))
_para(tf, "Team ChiaraDev   ·   Hack Uttar Pradesh 2026", 24, GOLD,
      bold=True, first=True, space_before=0, space_after=0,
      align=PP_ALIGN.CENTER)

out = "/home/chiara/PROGETTI_OPENCODE/kaarigar-kavach/KaarigarKavach_HackUP2026_ChiaraDev.pptx"
prs.save(out)
print("saved:", out, "slides:", len(prs.slides.__iter__.__self__._sldIdLst))
