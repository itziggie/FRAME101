# G. Design System

**Product:** Frame  
**Direction:** Luxury creative agency + Airbnb + Stripe + editorial portfolio  
**Not:** generic SaaS dashboard, neon startup template, heavy gradients, toy rounded UI

---

## 1. Principles

1. **Photography is the interface.** UI gets out of the way of the work.
2. **Editorial, not playful.** Asymmetry, crop, type hierarchy — not badges everywhere.
3. **Navy as atmosphere, not a blue button site.** Deep colour in heroes and footers; ice and white for reading.
4. **One accent for interaction.** Indigo for links, focus, and primary actions — used sparingly.
5. **Generous whitespace.** If a screen feels busy, remove chrome before adding a new colour.
6. **Honest materials.** 1px silver borders, no fake glass, no drop-shadow stacks.
7. **Type does the luxury.** A refined serif for display; a quiet sans for UI.
8. **Trust is quiet.** Verification is a small mark, not a sticker explosion.
9. **Mobile first.** Sticky CTAs; never shrink type to fit a toolbar.
10. **Same tokens, different density.** Public pages breathe. Studios are calmer and tighter, still not “AdminLTE”.

---

## 2. Colour

Refined blue palette. Values are the **source of truth** for CSS variables.

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | `#0B1F3A` | Brand, footer, dark heroes, primary text on ice if needed |
| `midnight` | `#061428` | Premium full-bleed sections, overlay base |
| `indigo` | `#2C4A7C` | Interactive: links, focus ring, primary button fill |
| `indigo-hover` | `#243E68` | Hover |
| `royal` | `#3D5A80` | Secondary interactive, chips |
| `soft` | `#8BA3C7` | Icons on dark, placeholders, charts |
| `ice` | `#F4F7FB` | Page background alternate, form surfaces |
| `white` | `#FFFFFF` | Primary background |
| `charcoal` | `#1A1F26` | Body text |
| `slate` | `#4A5568` | Secondary text |
| `silver` | `#D4D8DE` | Borders, rules |
| `mist` | `#E8EEF5` | Dividers, table row hover |
| `success` | `#2F6F5E` | Quiet green — accept, verified |
| `danger` | `#8F3A3A` | Errors, decline — never neon red |
| `warning` | `#8A6A2F` | Holds, pending |

**Do not use:** bright `#2563EB`, purple gradients, gold unless a single hairline on a physical card mock, black-on-black galleries without padding.

**Dark sections:** text `ice` / `white`; borders at 12–16% white.

**Verified mark:** indigo or success, 16–18px, adjacent to the name — not a floating lanyard.

```css
:root {
  --color-navy: #0b1f3a;
  --color-midnight: #061428;
  --color-indigo: #2c4a7c;
  --color-indigo-hover: #243e68;
  --color-royal: #3d5a80;
  --color-soft: #8ba3c7;
  --color-ice: #f4f7fb;
  --color-white: #ffffff;
  --color-charcoal: #1a1f26;
  --color-slate: #4a5568;
  --color-silver: #d4d8de;
  --color-mist: #e8eef5;
  --color-success: #2f6f5e;
  --color-danger: #8f3a3a;
  --focus-ring: 0 0 0 2px var(--color-white), 0 0 0 4px var(--color-indigo);
}
```

---

## 3. Typography

### Pairing (recommended)

| Role | Family | Fallback | Notes |
| --- | --- | --- | --- |
| Display | **Fraunces** or **Newsreader** | `Georgia` | Headlines, hero, profile name |
| UI / body | **Geist** or **Satoshi** or **Inter** | `system-ui` | UI, forms, reviews |
| Price / meta | Same sans, tabular nums | | Package prices |

Load two families only. Subset. `font-display: swap`.

### Scale (mobile → desktop)

| Token | Mobile | Desktop | Weight |
| --- | --- | --- | --- |
| `display` | 40 / 1.1 | 64 / 1.05 | 500–600 serif |
| `h1` | 32 / 1.15 | 44 / 1.1 | 500 serif |
| `h2` | 26 / 1.2 | 32 / 1.15 | 500 serif |
| `h3` | 20 / 1.3 | 24 / 1.25 | 500 sans or serif |
| `body` | 16 / 1.6 | 17 / 1.65 | 400 |
| `small` | 13 / 1.5 | 14 / 1.5 | 400 |
| `meta` | 12 / 1.4 | 12 / 1.4 | 500, tracking 0.04em, uppercase sparingly |

**Line length:** 40–70 characters for about text. Portfolios are full-bleed; copy is not.

**Avoid:** 12px UI labels as the default, ultra-thin weights, all-caps paragraphs.

---

## 4. Spacing and layout

4px base. Use **8, 16, 24, 40, 64, 96** as the common rhythm.

| Token | px |
| --- | --- |
| `space-1` | 4 |
| `space-2` | 8 |
| `space-3` | 12 |
| `space-4` | 16 |
| `space-6` | 24 |
| `space-8` | 32 |
| `space-10` | 40 |
| `space-16` | 64 |
| `space-24` | 96 |

**Page gutters:** 20px mobile, 40–64px desktop. Max content 1200–1280px. Full-bleed heroes and portfolio.

**Section padding:** 64–96px vertical on marketing pages; 32–40px in studios.

**Grid:** 12 column desktop. Search cards: 1 col mobile, 2 tablet, 3 desktop. Portfolio: masonry-like rows with consistent gaps (12–16px), not a messy collage.

---

## 5. Elevation, radius, motion

| Token | Value |
| --- | --- |
| Radius control | 4px |
| Radius card | 6px |
| Radius image | 2–4px or **0** on editorial crops |
| Radius pill | 999px only for tiny chips |
| Shadow | Almost none. Optional `0 1px 0 rgba(11,31,58,0.06)` |
| Overlay | `midnight` at 40–55% on hero text |

**Motion:** 150–220ms, ease-out. Image zoom on card hover ≤ 1.03. No bounce. No page-wide parallax.

**Avoid:** 16–24px rounded cards, colored shadows, gradient borders.

---

## 6. Imagery rules

- Real photography only. No illustrations of cameras, no 3D blobs.
- Faces and venues cropped with intent; never stretch.
- Always reserve aspect ratio (`aspect-[3/4]`, `4/5`, `16/9`) to protect CLS.
- Card image: 4/5 portrait preferred (editorial).
- Profile hero: 16/9 or full viewport height 70–85% on desktop.
- Alt text required (from caption).
- Lazy-load below the fold; **one** priority image per page (hero).
- Video: muted, no autoplay sound; poster required.

---

## 7. Components

Build these primitives first (Sprint 1). Each has hover, focus, disabled, and error where relevant.

### 7.1 Button

| Variant | Look | Use |
| --- | --- | --- |
| Primary | Indigo fill, white text, 4px radius, 14–16px, padding 14×24 | Search, Request Booking, Submit |
| Secondary | Ghost / outline silver, charcoal text | Message, Join as Creative on dark (invert) |
| Ghost | No border, indigo text | Inline |
| Danger | Quiet outline danger | Decline, disable |

Height 44px minimum (touch). No icons unless they clarify (arrow on Search).

### 7.2 Input / select / date

- Label above, slate, 13px
- Border silver, 4px radius
- Focus: indigo ring
- Ice fill optional
- Error: danger border + text below
- Search module on hero: sits on a white/ice panel with 1px silver, not a glass blob

### 7.3 Badge

- Verified: small check + “Verified”
- Featured: “Featured” in soft/navy, not gold shout
- Medium: Photo / Video
- Status: Requested / Accepted — in studio only

Max **two** badges next to a name.

### 7.4 Creative card

```text
┌─────────────────────────┐
│                         │
│      Portfolio image    │  Save (heart, top-right, quiet)
│                         │
├─────────────────────────┤
│ [avatar] Name  ✓        │
│ Location · Specialty    │
│ ★ 4.9 (18)   From £750  │
│ One-line description    │
│          [View Profile] │
└─────────────────────────┘
```

Image ≥ 60% of card height. Price as “From £750”, not “£750/hr” unless that is the package.

### 7.5 Package card

Editorial list, not three cartoon columns with a “Most popular” burst. The selected package gets a 1px indigo border. Price in tabular nums, large.

### 7.6 Review

Serif quote optional. Stars as simple marks (not yellow cartoon). Dimensions as a slim breakdown. Reviewer first name + date + “Verified booking”.

### 7.7 Navigation

Public: transparent over hero, then solid white + 1px silver on scroll.  
Studio: left rail desktop (navy type, ice background), bottom tabs mobile.

### 7.8 Empty state

One sentence, one optional image (photography), one CTA. No clip-art.

### 7.9 Modal

Avoid. Prefer pages and sheets (filters, mobile booking). If used: 1 at a time, ice surface, charcoal title.

---

## 8. Page recipes

### Homepage hero

- Full-bleed image or silent film still
- Left-aligned type on a dark gradient scrim (midnight, not a rainbow)
- Headline in display serif
- Search module beneath supporting copy, not a floating island in the sky unless it remains highly readable
- CTAs: Find a Creative (primary), Join as a Creative (secondary)

### Profile

- Hero media
- Identity row
- Horizontal jump links: Work, About, Packages, Availability, Reviews
- Desktop: packages + CTA rail sticky
- Mobile: sticky **Request Booking** / **Message**

### Studio

- Page title in serif
- Lists as refined rows with a thumbnail, not data-dense tables (admin may use tables)
- No sidebar widgets, no “congratulations” empty illustrations

---

## 9. Iconography

Stroke icons, 1.5px, 20–24px. Consistent set (e.g. Lucide) restroked to charcoal/soft. Do not mix filled cartoon icons.

---

## 10. Accessibility

- Contrast: charcoal on white, white on navy — check indigo on white for AA
- Focus visible always
- Keyboard: search filters, lightbox, messages
- `prefers-reduced-motion`
- Form errors linked with `aria-describedby`
- Do not convey state by colour alone (verified has a mark + text)

---

## 11. What “done” looks like for design QA

A stranger should not mistake Frame for Linear, Notion, Airbnb clone templates, or Fiverr. They should think: **studio site that happens to be a marketplace.**
