# MONTRA · Design Direction

## Brief

A premium digital banking and financial management platform for individuals,
freelancers and small teams. The visitor is evaluating whether MONTRA is
credible enough to hold their money picture, and the one action the marketing
site must drive is opening an account (or entering the dashboard demo). The
emotional register is **calm confidence**: precise, private, quietly
intelligent. Proof available: a fully interactive product demo, realistic sample
data, and a design system that is consistent between marketing and application.

## Workspace review (to avoid repeating prior projects)

Existing projects were reviewed for visual direction before designing:

| Project | Direction observed | What MONTRA deliberately avoids |
| --- | --- | --- |
| Finora Finance Dashboard | DM Sans + Fraunces, warm cream/eucalyptus, personal-finance dashboard | Cream background, serif display, same dashboard composition |
| Velora SaaS Dashboard | Indigo/violet SaaS shell, Tailwind v3, light app UI | Indigo/purple accent, generic SaaS sidebar |
| Veyra Global Consulting | Manrope + Newsreader, cream/sage editorial consulting | Warm paper palette, serif editorial voice, Manrope |
| Aurelle eCommerce | Magazine commerce layout, custom CSS | Retail editorial grid |
| Quillora Learning Platform | Custom design-token CSS system | Same token architecture and palette |
| Caelum / Sable / Nexora / Vespera | Portfolio, studio, innovation, dining identities | Any of their type pairings or hero patterns |

MONTRA is intentionally **charcoal + lime "ledger noir"**, with a light mode
that reads like a financial report on fresh paper rather than another cream
editorial site. Typography is Plus Jakarta Sans + Inter, both sans, so the voice
is fintech-native rather than magazine-native.

## Three directions considered

### 1. Ledger Noir (chosen)
- **Concept:** a private banking terminal redesigned by an editorial studio.
- **Lineage:** Swiss financial reports, Linear's dark product surfaces, the
  typographic confidence of Mercury.
- **Type:** Plus Jakarta Sans display / Inter body, tabular figures for data.
- **Palette:** near-black charcoal, one electric lime accent, cool grey text.
- **Grid:** 12-column editorial grid with full-bleed data moments, asymmetric
  splits (5/7, 7/5), hairline rules.
- **Navigation:** floating command bar that condenses on scroll, with a lime
  scroll-progress hairline and a centered pill index.
- **Hero:** oversized two-line statement overlapping an animated banking
  surface with floating transaction slips.
- **Motion:** restrained 2D motion: line reveals, counters, chart draw-ins,
  parallax on the hero only.
- **Risk:** dark-first fintech can feel generic; answered with a genuinely
  designed light theme, editorial typography, and data-dense surfaces rather
  than glow effects.

### 2. Paper Ledger (rejected)
- Concept: a warm, serif-led financial publication you can bank inside.
- Type: Newsreader + Inter. Palette: ivory, forest, clay.
- Strength: distinctive editorial voice.
- Rejected because it repeats the cream/serif direction already present in
  Finora and Veyra, and reads as a magazine rather than a banking product.

### 3. Terminal Bloom (rejected)
- Concept: brutalist mono-type terminal with neon lime on white and dense
  grid lines.
- Type: Space Grotesk + IBM Plex Mono.
- Strength: very memorable, strong data personality.
- Rejected because it feels like a crypto trading tool, not a premium bank for
  individuals and teams; it also ages faster and hurts long-form readability.

## Chosen direction: Ledger Noir

**Why:** it gives MONTRA a distinct identity in this workspace (no cream, no
serif, no indigo), scales from an editorial marketing site into a data-dense
dashboard without a costume change, and lets the lime accent do real signalling
work instead of decorating gradients.

## Design tokens

All tokens live in `src/app/globals.css` and are consumed by
`tailwind.config.ts`. No raw colour literals are used in components.

### Dark (primary brand expression)
| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0B0E11` | page |
| `--surface` | `#14191F` | cards, sidebar |
| `--raised` | `#1C232B` | raised controls, hover |
| `--accent` | `#B8F36B` | primary accent |
| `--accent-strong` | `#91D94C` | accent hover |
| `--ink` | `#F5F7F2` | text |
| `--muted` | `#929BA5` | secondary text |
| `--line` | `#28313A` | borders |

### Light
| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#F7F8F5` | page |
| `--surface` | `#FFFFFF` | cards |
| `--raised` | `#EEF1EA` | raised controls |
| `--accent` | `#77B83D` | primary accent |
| `--accent-strong` | `#A6DB70` | accent hover |
| `--ink` | `#172019` | text |
| `--muted` | `#788279` | secondary text |
| `--line` | `#E4E9E0` | borders |

Semantic colours: positive, negative, warning, info, six chart tones, plus an
`inverse` surface for editorial contrast blocks. Colours are stored as RGB
triplets so Tailwind opacity modifiers work.

**Accessibility adjustments:** the brief's light `muted` (#788279) was darkened
to `#5C675E` to clear 4.5:1 on the light page and raised surfaces. A separate
`accent-text` token (`#4A741B` light / `#B8F36B` dark) is used wherever accent
green appears as text, because the primary lime is a surface colour, not a text
colour. Inverse panels (which flip from dark to light in dark mode) use
`on-inverse` text at 70%+ opacity so they pass AA in both themes.

### Type
- Display: **Plus Jakarta Sans** (500–800), tight tracking at large sizes.
- Body: **Inter** (400–600), 16px base, 1.5–1.8 line height.
- Fluid scale from `display-2xl` (clamp 3.4→7rem) to `label` (11px, tracked).
- All financial figures use tabular numerals.

### Space, shape, motion
- 4/8px spacing rhythm; sections clamp 4→7.5rem.
- Radii: 6 / 10 / 14 / 20 / 28 / pill.
- Motion: 120–240ms micro, 240–400ms transitions, 700–900ms reveals,
  `cubic-bezier(0.22, 1, 0.36, 1)` as the house easing.
- Only transform, opacity and filter are animated. `prefers-reduced-motion`
  is respected globally and by Framer Motion's `MotionConfig`.

## Page compositions

- **Home** – editorial hero + live dashboard collage, capability rail, bento
  features, tabbed product showcase, inverse security band, asymmetric
  testimonials, pricing preview, FAQ, accent CTA.
- **About** – magazine story: oversized statement, fact ledger, drop-cap
  narrative, mission/vision split, numbered values, team monograms, timeline.
- **Features** – scroll-spy index rail + alternating asymmetric feature blocks,
  each with its own product vignette.
- **Feature detail** – breadcrumb hero with a unique demo, numbered benefits,
  vertical process, related grid.
- **Pricing** – comparison-first: billing toggle with animated prices, three
  plans, full feature matrix, FAQ.
- **Security** – trust editorial: four pillars, payment path, auth controls,
  inverse fraud panel, anchored policy summaries, FAQ.
- **Business** – operational split hero with team-spend surface, bento of cards
  / expenses / analytics, role permissions, business pricing.
- **Resources** – searchable, filterable library with saved items and an
  editorial featured guide.
- **Blog** – publication masthead ("The Ledger"), abstract generative covers,
  featured story, asymmetric article grid, search + topics.
- **Blog detail** – reading progress, rich prose, share/copy, author box,
  related stories, newsletter.
- **Contact** – split details/form, validated inquiry form with success state.
- **Auth** – four distinct minimal compositions (split brand panel for sign in
  and sign up, centered cards for recovery flows).
- **Dashboard** – its own application shell: collapsible sidebar, command
  palette (⌘K), theme switch, and nine data-dense pages.

## Dashboard architecture

- `src/app/dashboard/layout.tsx` wraps every app page in `DashboardShell`.
- Zustand stores: UI (`sidebarCollapsed`, mobile nav, command palette) and bank
  data (`frozenCards`, `cardLimits`, `extraCards`, `readNotifications`,
  `budgets`, `transfers`). Bank state is session-only by design, avoiding
  hydration flashes.
- All sample financial data is centralized in `src/data/*` and is clearly
  labelled illustrative.
- Recharts is isolated in client components and theme-aware through
  `useChartColors` (brand constants mirror the CSS tokens for SVG attributes).
- Interactions are real within the demo: search, filtering, sorting,
  pagination, tab switching, freezing cards, limit sliders, budget creation,
  transfer form validation, notification read state, theme switching.
- No page claims to connect to a real bank or move real money. The footer,
  payments form, and business pricing all say so explicitly.

## Accessibility & quality gates

- Semantic landmarks, skip links, one `h1` per page, logical heading order.
- Visible `:focus-visible` ring on every interactive element; keyboard paths
  for dialogs, drawers, menus, tabs, accordions, the command palette.
- ARIA only where native semantics are insufficient (`role="switch"`,
  `aria-pressed`, `aria-sort` intent via labelled controls, `aria-current`).
- WCAG AA contrast in both themes; colour is never the only signal.
- Reduced motion honoured globally; no scroll-jacking; marquee pauses on hover.
- Metadata, canonical URLs, OG image, sitemap and robots for every marketing
  page.
