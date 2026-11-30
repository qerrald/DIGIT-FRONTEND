# DESIGN.md — DIGIT · TK Telkom Mojokerto

> **Format:** Agent-Ready Design System Specification (terinspirasi [Refero Styles `DESIGN.md`](https://styles.refero.design/))  
> **Tujuan:** Menjadi *Single Source of Truth* visual, tipografi, komponen, layout Desktop–Mobile, dan pagar anti-AI-slop saat menulis atau merevisi kode antarmuka **DIGIT**.

---

## 1. Visual Identity & Aesthetic Direction

- **Product:** DIGIT — Monitoring Perkembangan dan Portofolio Murid TK Telkom Mojokerto.
- **Users:** Orang Tua (dominan HP), Guru TK (HP di kelas + Laptop untuk rapor), Kepala Sekolah (Laptop/Tablet/HP), Admin (Desktop).
- **Aesthetic Thesis:** **Tactile School Journal × Calm Studio Workspace** — kehangatan buku penghubung dan galeri karya anak TK yang dipadukan dengan kerapian perangkat kerja modern.
- **Brand Ratio (92 / 5 / 3):**
  - **92% Permukaan Netral:** Cotton Paper `#F8F7F4`, Pure Sheet `#FFFFFF`, Warm Stone `#F1EFEA`.
  - **5% Tinta & Struktur:** Charcoal Ink `#1C1917` (diambil dari tipografi logo resmi `assets/logo.png`) + hairline border `#E5E2DC`.
  - **<= 3% Aksen Merek:** Telkom Crimson `#D51E28` (diambil dari ikon buku merah `assets/logo.png`) — hanya untuk CTA primer (maks 1 per layar), penanda navigasi aktif, focus ring, garis aksen kartu murid, dan seri utama grafik rapor.
- **Strict Anti-AI-Slop Rules:**
  - **NO** violet, purple, indigo, or lavender anywhere.
  - **NO** full-height bright-red gradient sidebars or full-bleed red hero banners on inner dashboards.
  - **NO** glassmorphism blur cards, heavy drop shadows on static cards, or 3D/WebGL/shader effects.
  - **NO** generic 4-KPI-card left-border stripes with translucent corner circles.
  - **NO** Gen-2 "fake editorial" defaults: no `#F4F1EA` yellow-cream, no terracotta `#D97757`, no Instrument Serif, no tracked ALL-CAPS eyebrow labels above headings, no `→` appended to buttons, no Unicode emojis/chess symbols as UI icons.

---

## 2. Design Tokens (`css/tokens.css`)

```css
:root {
  /* === Surfaces (92% Neutral Calm) === */
  --bg-canvas: #F8F7F4;          /* Main page ground (Cotton Paper) */
  --bg-surface: #FFFFFF;         /* Cards, tables, inputs, modals, print sheets */
  --bg-subtle: #F1EFEA;          /* Desktop sidebar, table header, muted panels (Warm Stone) */
  --bg-hover: #EAE6DF;           /* Subtle interactive row/nav hover */
  --bg-scrim: rgba(28, 25, 23, 0.48); /* Drawer & modal backdrop */

  /* === Borders (Hairline-First) === */
  --border-hairline: #E5E2DC;    /* Default 1px structural border */
  --border-strong: #CFCAC0;      /* Hover borders, active table dividers */

  /* === Typography Ink (WCAG AA/AAA Verified) === */
  --ink-primary: #1C1917;        /* 15.8:1 on white — Headings, body, metrics */
  --ink-secondary: #57534E;      /* 7.1:1 on white — Subtitles, labels, table secondary */
  --ink-muted: #78716C;          /* 4.6:1 on white — Placeholders, timestamps */
  --ink-on-brand: #FFFFFF;       /* 5.0:1 on --brand-primary */

  /* === Telkom Schools Brand Accent (<= 3% Screen Area) === */
  --brand-primary: #D51E28;      /* Telkom Crimson (from assets/logo.png) */
  --brand-hover: #B0161F;        /* Hover / pressed crimson */
  --brand-active: #92121A;       /* Deep pressed state */
  --brand-tint: #FDF1F2;         /* Soft active nav fill / highlight surface */
  --brand-border: #F5C6C9;       /* Soft brand outline */

  /* === Semantic Status (Always Paired with Icon + Text) === */
  --status-ok-ink: #156F4B;
  --status-ok-bg: #ECF8F2;
  --status-ok-border: #C7EAD9;

  --status-warn-ink: #9A5B0C;
  --status-warn-bg: #FEF6E6;
  --status-warn-border: #F7DFB0;

  --status-danger-ink: #B42318;
  --status-danger-bg: #FEF0EF;
  --status-danger-border: #F6C8C4;

  --status-neutral-ink: #475569;
  --status-neutral-bg: #F1F5F9;
  --status-neutral-border: #DCE3EC;

  /* === 7 Developmental Aspect Dots (Subtle 8px Markers Only) === */
  --aspect-agama: #0F766E;
  --aspect-kognitif: #1D4ED8;
  --aspect-bahasa: #D51E28;
  --aspect-motorik-kasar: #B45309;
  --aspect-motorik-halus: #4D7C0F;
  --aspect-sosial: #BE185D;
  --aspect-seni: #C2410C;

  /* === Typography === */
  --font-display: "Bricolage Grotesque", system-ui, -apple-system, sans-serif;
  --font-sans: "Figtree", system-ui, -apple-system, sans-serif;

  --text-display: clamp(1.75rem, 3vw, 2.75rem);  /* 28px–44px (Auth hero only) */
  --text-h1: clamp(1.375rem, 2vw, 1.75rem);      /* 22px–28px */
  --text-h2: 1.125rem;                           /* 18px */
  --text-h3: 1rem;                               /* 16px */
  --text-metric: clamp(1.5rem, 2vw, 1.75rem);    /* 24px–28px tabular-nums */
  --text-body: 0.9375rem;                        /* 15px */
  --text-input: 1rem;                            /* 16px (prevents iOS auto-zoom) */
  --text-ui: 0.875rem;                           /* 14px (buttons, labels, table cells) */
  --text-meta: 0.8125rem;                        /* 13px (ABSOLUTE MINIMUM — never <12px) */

  /* === Spacing Scale (4/8px Rhythm) === */
  --s-1: 4px;
  --s-2: 8px;
  --s-3: 12px;
  --s-4: 16px;
  --s-5: 20px;
  --s-6: 24px;
  --s-8: 32px;
  --s-10: 40px;
  --s-12: 48px;

  /* === Radius (One Soft-Tactile Family) === */
  --r-sm: 8px;
  --r-md: 12px;
  --r-lg: 16px;
  --r-xl: 20px;
  --r-full: 9999px;

  /* === Elevation (Flat Static, Subtle Floating Only) === */
  --shadow-none: none;
  --shadow-hover: 0 8px 20px rgba(28, 25, 23, 0.06);
  --shadow-overlay: 0 20px 48px rgba(28, 25, 23, 0.16);

  /* === Layout Shell Dimensions === */
  --sidebar-w: 248px;
  --topbar-h: 64px;
  --topbar-h-mobile: 56px;
  --bottom-nav-h: 64px;
  --content-max: 1280px;

  /* === Motion === */
  --ease-ui: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-enter: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-press: 90ms;
  --dur-out: 120ms;
  --dur-in: 150ms;
  --dur-panel: 220ms;
  --dur-photo: 450ms;

  /* === Z-Index Scale (Prevents Mobile Trap Bug!) === */
  --z-topbar: 20;
  --z-bottom-nav: 30;
  --z-scrim: 40;
  --z-drawer: 50;
  --z-modal: 60;
  --z-toast: 70;
}
```

---

## 3. Typography Rules

- **Google Fonts Import:** `Bricolage Grotesque` (`opsz 12..96; wght 500, 600, 700`) + `Figtree` (`wght 400, 500, 600, 700`).
- **Sentence Case Everywhere:** Every heading, table column header, form label, tab, and button uses natural Indonesian sentence case (`Nomor Induk Siswa`, `Verifikasi laporan semester`, `Simpan catatan`). Never use tracked ALL-CAPS labels.
- **Tabular Numbers:** Apply `font-variant-numeric: tabular-nums` to all KPI counters, dates, NIS codes, attendance tallies, and `1–10` report scores.
- **Line Measure:** Constrain long observation notes and descriptions to `max-width: 68ch` with `line-height: 1.6`.
- **Single Heading Hierarchy:** One `<h1>` per page (`--text-h1`), followed sequentially by `<h2>` and `<h3>` without skipping levels.

---

## 4. Layout & Responsive Breakpoints

| Breakpoint | Shell Layout | Navigation Pattern | Tables | Modals / Forms |
|---|---|---|---|---|
| **Desktop (`>= 1024px`)** | `248px` fixed Warm Stone sidebar + fluid main (`max-width: 1280px`, `24–32px` padding) | Permanent left sidebar with role-grouped links + profile & *Ubah Sandi* footer | Clean 1px hairline table (`52px` row height) | Centered dialog (`max-width: 540px`, `--r-xl`) |
| **Tablet (`768px–1023px`)** | Full-width main + `64px` topbar (`20px` padding) | Slide-over drawer (`--z-drawer: 50`) + dark scrim (`--z-scrim: 40`) + `44px` close button + `Escape`/outside click | Clean responsive table | Centered dialog (`max-width: 520px`) |
| **Mobile (`320px–767px`)** | Full-width single column (`16px` padding, bottom clearance `calc(80px + env(safe-area-inset-bottom))`) | **Fixed Bottom Nav Bar** (`64px + safe-area`, 4–5 items max) + **"Lainnya" Bottom Sheet** (includes *Ubah Sandi* & *Keluar*) | **Auto-transformed Stacked Card List** (zero horizontal scroll!) | **Bottom Sheet** (`border-radius: 20px 20px 0 0`, sticky `48px` action bar) |

---

## 5. Component Specifications

### 5.1 Buttons (Strict 3-Tier Hierarchy)
- **Height:** `44px` default (`48px` in auth forms & primary mobile CTAs); compact row actions `36px` on desktop, **`44px` minimum on touch screens (`pointer: coarse`)**.
- **Primary (`.btn-primary`):** Solid `--brand-primary`, `--ink-on-brand`, `--r-md`, `font-weight: 600`. **Maximum 1 filled primary button per visible viewport.**
- **Secondary (`.btn-secondary`):** `--bg-surface`, `1px solid var(--border-hairline)`, `--ink-primary`. Hover: `--bg-subtle` + `--border-strong`.
- **Destructive (`.btn-danger`):** `--status-danger-bg`, `1px solid var(--status-danger-border)`, `--status-danger-ink`. Hover deepens background; never uses solid bright red unless inside a final delete confirmation dialog.
- **Text / Ghost Link (`.btn-ghost`):** Transparent fill, `--ink-secondary`, hover `--bg-hover` + `--ink-primary`.

### 5.2 Unified Metric Ledger (Replaces 4 Striped KPI Cards)
- One crisp `--bg-surface` container with `1px solid var(--border-hairline)` and `--r-lg`.
- Divided internally by `1px` vertical hairlines on desktop (`grid-template-columns: repeat(4, 1fr)`) and a `2×2` grid with `1px` cross-dividers on mobile (`< 640px`).
- Each cell: `13px` secondary label → `28px` tabular-nums display number → optional `13px` contextual helper (e.g., *"TK A aktif"*).

### 5.3 Student Presence Pass (Signature Component — Parent Dashboard)
- Replaces both `#anak-kartu` and `#anak` duplicate blocks.
- White `--bg-surface` card with a `3px` top accent bar in `--brand-primary`, `1px` hairline border, `--r-lg`.
- Content: `64×64px` avatar + Name (`Bricolage Grotesque 18px`) + Class & NIS + live latest attendance status pill + 2 balanced action buttons (`Kartu Identitas` & `Laporan Semester`).

### 5.4 Forms & Inline Validation
- Visible `<label for="...">` above every field (`14px/600`, `--ink-primary`). Placeholders only show format hints, never act as labels.
- Input height `48px`, font size `16px` (`--text-input`), `--r-sm`, `1px solid var(--border-hairline)`.
- Focus: `border-color: var(--brand-primary)` + `box-shadow: 0 0 0 3px rgba(213, 30, 40, 0.14)`.
- Validation: validate on blur (when touched) and submit; show inline error directly beneath the offending field linked via `aria-describedby` + `aria-invalid="true"`; focus first invalid input; preserve all typed input on failure.

### 5.5 Icons
- **Family:** Phosphor Icons (inline SVG via `icon(name)` helper in `js/ui.js`), `1.75px` stroke (`regular` default, `fill` for active bottom-nav/sidebar item).
- **Sizes:** `20px` (nav, buttons, header actions), `16px` (badges, metadata, inline cues).
- **Accessibility:** `aria-hidden="true"` beside visible text; icon-only buttons require Indonesian `aria-label`.

### 5.6 Charts & Print Report Card
- **Attendance Ring:** Pure SVG donut (`stroke-linecap="round"`), semantic colors (`#156F4B`, `#D97706`, `#64748B`, `#D51E28`), paired with explicit text counts & percentages.
- **Semester Score Chart (1–10):** SVG polyline + filled area (`6%` `--brand-primary` tint) + crisp value labels directly above each point (`8/10`) so printouts are legible even in monochrome.
- **Print (`@media print`):** Hides sidebar, topbar, bottom nav, filters, toasts, and modals; renders clean white A4 sheet with official TK Telkom Mojokerto letterhead, `break-inside: avoid` on report sections and photos.

---

## 6. Motion & Accessibility Checklist (Pre-Ship Gate)

- [ ] Zero scroll-reveal animations on cards, tables, or list rows.
- [ ] Hover effects wrapped in `@media (hover: hover) and (pointer: fine)`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all transforms/slides.
- [ ] All interactive controls `>= 44×44px` on touch devices with `>= 8px` spacing.
- [ ] Keyboard `Tab`, `Shift+Tab`, `Escape`, and visible `2px` `--brand-primary` focus ring verified across modals, drawers, tabs, and forms.
- [ ] Zero horizontal overflow tested at `1440px`, `1024px`, `768px`, `390px`, and `320px`.
- [ ] All 4 user roles (`admin`, `guru`, `ortu`, `kepsek`) verified on both Desktop and Mobile, including reaching `ubah-sandi.html` on `390px`.
- [ ] Zero English leakage in Indonesian UI copy (e.g., no *"Student Report Card"* or *"Download .pdf"*).
