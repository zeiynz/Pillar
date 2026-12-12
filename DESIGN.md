# DESIGN.md — Digital Products Store
reference design (https://www.remygaskell.com/)

Single-page, minimal personal-brand storefront. Reference layout: remygaskell.com. The "Media" section is replaced by **Products**.

## 1. Principles

- Quiet, monochrome, editorial. Content over decoration.
- One narrow column, generous whitespace, hairline borders, no shadows.
- SF Pro Display throughout, including metadata and analytics counters.
- Color comes only from tokens in `globals.css`. Never hardcode hex in components.

## 2. Stack

- Next.js (App Router) + Tailwind CSS v4 + shadcn/ui + tw-animate-css
- Fonts: `--font-sf-pro-display` (local)
- Icons: `lucide-react` for interface controls and `@icons-pack/react-simple-icons` for Threads, Instagram, and YouTube.

## 3. Color Tokens (light only)

| Role | Token | Value |
|---|---|---|
| Page bg | `bg-background` | `#ffffff` |
| Primary text / headings | `text-foreground` | `#1d1d1f` |
| Body / secondary text | `text-muted-foreground` | `#66666b` |
| Card / button bg | `bg-card` | `#f5f5f7` |
| Hover / chips / icon tile | `bg-secondary`, `bg-muted`, `bg-accent` | `#e8e8ed` |
| Borders / inputs | `border-border` | `#d2d2d7` |
| Primary button | `bg-primary text-primary-foreground` | `#1d1d1f` / `#ffffff` |
| Focus ring | `ring-ring` | `#1d1d1f` |
| Error | `text-destructive` | `#dc2626` |
| Status dots (optional) | `ember` / `sunbeam` / `sprout` | `#ff5f57` / `#ffbd2e` / `#28c840` |

Rules:
- Headings use `text-foreground`; paragraphs default to `text-muted-foreground` (set globally).
- Inline emphasis (links, bold names) uses `text-foreground` + underline `decoration-border`.
- Product cards use `bg-background` with `border-border`; hover → `bg-card`.

## 4. Typography

| Use | Style |
|---|---|
| Name (H1) | SF Pro Display, `text-xl`, `font-semibold`, `tracking-tight` |
| Tagline | SF Pro Display, `text-base`, `text-muted-foreground`, centered, max 2 lines |
| Section label | SF Pro Display, `text-sm`, `text-muted-foreground` |
| Body | SF Pro Display, `text-[15px]`, `leading-7` |
| Card title | SF Pro Display, `text-[15px]`, `font-medium`, `text-foreground` |
| Card description | SF Pro Display, `text-sm`, `leading-6`, `text-muted-foreground` |
| Meta (time, coords, views, clicks) | SF Pro Display, `text-xs`, `text-muted-foreground` |
| Footer | SF Pro Display, `text-xs`, `text-muted-foreground` |

## 5. Layout

- Page: `min-h-screen bg-background`, content wrapper `mx-auto max-w-[640px] px-6`.
- Header block: centered, `pt-16 pb-24`.
- Sections: 2-column grid on `md+`: `grid-cols-[96px_1fr] gap-x-8`; label left, content right. Stack to 1 column on mobile (label above content, `mb-4`).
- Vertical rhythm: `py-12` between sections, `gap-3` between cards.
- Radius: see section 13 (Apple card style). Cards `rounded-2xl` (16px), thumbnails `rounded-lg` (8px, concentric), buttons/inputs `rounded-lg`, CTA and chips `rounded-full` (capsule), avatar `rounded-full`.
- Borders: `1px border-border`. No shadows.

## 6. Sections (top to bottom)

### 6.1 Header (centered)
1. Local time, SF Pro Display `text-xs` (e.g. `10:35 PM`), live-updating client-side.
2. Avatar 72×72, `rounded-full`, grayscale.
3. Name + tagline.
4. Social icons row: `size-5`, `text-muted-foreground`, hover `text-foreground`, `gap-5`.
5. Buttons: **Contact me** (mail icon) · "or" · **Copy email** (copy icon). Style: `bg-card border border-border rounded-lg h-10 px-4 text-sm`; hover `bg-secondary`. Copy shows "Copied" for 2s.
6. Location line, SF Pro Display `text-xs`: `CITY · 00.0000° N, 00.0000° W`.

### 6.2 About
- Label: `About`.
- 3–5 short paragraphs. Brand names/links bold in `text-foreground` with underline.

### 6.3 Products (replaces Media)
- Label: `Products`.
- Vertical list of cards, each with one or more external checkout links.
- Card: use `<ProductCard />` (section 13–14). Show only the thumbnail, title, and real-time views. The card links to the first non-empty `href` in its `linkCategory`.
- Set each product's optional `image` in `content.ts` to a public asset path (for example, `/assets/product1.png`). Use 1280×720px (16:9) images for consistent thumbnails.
- Base classes: `flex gap-3 p-2 rounded-2xl border bg-background hover:bg-card transition-colors`.
  - Left: responsive 16:9 thumbnail, `w-[72px]` on mobile and `w-32` from `md`, `rounded-md`, `object-cover`.
  - Right:
    - Title (medium, max 2 lines).
    - Meta row (SF Pro Display, xs): `Views 1.2k`.
- Limit to 3–6 items; add `View all products →` text link if more.

### 6.4 Work → Featured / Bundles (optional)
- Label: `Featured` (or `Bundles`).
- Card: `flex gap-4 p-5 rounded-2xl border`.
  - Left: 40×40 icon tile `bg-card rounded-lg`, icon `size-5`.
  - Right: title (medium) + description (sm, muted).

### 6.5 Stack → Included / Tools (optional)
- Label: `Included` (formats/tools the products ship in, e.g. Notion, Figma, PDF, Canva).
- Grid: `grid-cols-2 sm:grid-cols-4 gap-3`.
- Tile: `aspect-[1/0.85] rounded-2xl border flex flex-col items-center justify-center gap-2`; icon `size-6 text-foreground`, label `text-xs text-muted-foreground`.

### 6.6 Footer
- Centered, `py-16`, `text-xs`. Copyright + one short line.

## 7. Components (shadcn)

Use: `Button`, `Card` (restyled to the tokens above), `Badge` (category pill alternative), `Tooltip`, `Sonner` (copy-email toast).
Button variants:
- `default`: `bg-primary text-primary-foreground hover:bg-primary/90` (checkout / buy CTA)
- `secondary`: `bg-card border border-border hover:bg-secondary` (header buttons)
- `ghost`: icon links

## 8. Interaction & Motion

- Transitions: `transition-colors duration-150`. No scale or shadow on hover.
- Page load: subtle fade-up on sections (`animate-in fade-in slide-in-from-bottom-2`, staggered 60ms).
- Respect `prefers-reduced-motion` (already in global CSS).
- Focus: `focus-visible:ring-2 ring-ring ring-offset-2`.

## 9. Responsive

| Breakpoint | Behavior |
|---|---|
| `< md` | Single column; section label above content; product thumbnail `72×40.5px` |
| `≥ md` | Label/content 2-column grid; product thumbnail `128×72px` |
| Tap targets | Min 40px height |

## 10. Product Metrics

- Set the first `href` in each product's `linkCategory` to its destination. Additional entries remain available in the data but aren't displayed on the product card.
- Count a product view once per browser tab session when its card enters the viewport.
- Count every payment-link click and refresh displayed counts every five seconds.
- Store shared counts in Supabase; keep the service-role key server-only.

## 11. Accessibility

- Contrast: `#66666b` on white ≈ 5.4:1 (passes AA); never use `border` color for text.
- All icons-only links need `aria-label`.
- Thumbnails need meaningful `alt`.
- Product cards are articles with separate payment links; each link is keyboard accessible.

## 12. Do / Don't

- Do keep everything grayscale; let product thumbnails carry the visual interest.
- Do use SF Pro Display throughout.
- Don't add gradients, shadows, or accent colors.
- Don't exceed 640px content width.
- Don't hardcode colors; use tokens.

## 13. Apple-Style Card

### 13.1 What Apple officially specifies
Source: Apple Developer Documentation and WWDC25 "Get to know the new design system".
- Corners use a **continuous curve** (squircle), not a plain circular arc (`cornerRadius` doc: "continuous corner curve").
- Three shape types: **fixed** (constant radius), **capsule** (radius = height ÷ 2), **concentric** (radius = parent radius − padding).
- Avoid corners that feel pinched or flared; use a fallback radius for components that live both inside and outside a container.
- **Apple publishes no fixed pixel radius for cards. Data unavailable.** The value below is our design decision, aligned to the existing `--radius-2xl: 16px` token.

### 13.2 Our implementation

| Element | Radius | Rule |
|---|---|---|
| Card (outer) | `16px` (`rounded-2xl`) | Fixed |
| Inner media (thumbnail) | `8px` (`rounded-lg`) | Concentric: 16 − 8px card padding |
| CTA button, chips, badges | `rounded-full` | Capsule |
| Icon tile | `10px` | Fixed |
| Input | `rounded-lg` | Fixed |

- Card padding `p-2` (8px) so inner radius stays concentric; text gets its own `px-2 py-1`.
- Style: flat, `bg-background` + `1px border-border`; hover `bg-card`. Feature/highlight cards may use `bg-card` with no border (Apple gray tile). No shadow.
- Continuous corners (progressive enhancement):

```css
@supports (corner-shape: squircle) {
  .apple-card { corner-shape: squircle; border-radius: 20px; } /* squircle reads smaller, bump radius */
}
```
Fallback is the standard `rounded-2xl`.

## 14. Apple Interaction Pattern: Action → Detail

Progressive disclosure. Each level shows only what is needed for the next decision.

1. **List (home):** clickable thumbnail card with title and views only. No descriptions or visible link labels.
2. **Detail (`/products/[slug]`):** hero image, one-paragraph description, what's included, preview, FAQ. One primary CTA.
3. **Action:** single capsule button (`Get`), sticky on mobile. Secondary action is a text link (`Preview`).
4. **Checkout:** hosted provider, minimal fields.

Rules:
- Clicking a product card opens its first configured link in a new tab.
- One primary action per detail screen.
- Show the product metrics and CTA at the top of detail, repeat once at the bottom.
- Details collapse into accordions (shadcn `Accordion`), not long walls of text.
- Use clear, short verbs: `Get`, `Buy`, `Preview`, `Download`.

## 15. Instructions for AI Agent (Reusable Components)

Build every UI piece as a reusable, props-driven component. No one-off markup in pages.

### 15.1 Setup
```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add card button badge tooltip sonner accordion separator
```
Primitives live in `components/ui/` (shadcn, edit via tokens only). Site-specific components live in `components/site/`.

### 15.2 Structure
```
components/
  ui/            # shadcn primitives (card, button, badge, ...)
  site/
    section-row.tsx       # label column + content column
    profile-header.tsx    # time, avatar, name, tagline, socials, buttons, location
    local-time.tsx
    social-links.tsx
    copy-email-button.tsx
    product-card.tsx      # Apple-style list card
    featured-card.tsx     # icon tile + title + description
    tool-tile.tsx
    product-metrics.tsx   # live views and clicks
    site-footer.tsx
data/
  profile.ts   products.ts   featured.ts   tools.ts   # all content here
app/
  page.tsx
  products/[slug]/page.tsx
```

### 15.3 Component rules
- Props-driven; content comes from `data/*.ts`, never hardcoded in JSX.
- Variants via `cva`; merge classes with `cn()`.
- Colors from tokens only (section 3). No hex values.
- Radius per section 13. Cards extend shadcn `Card` (override to `rounded-2xl p-2 shadow-none`).
- Each component: typed props, `className` passthrough, no internal data fetching.
- Product cards are articles; each payment link is its own external anchor.
- Server components by default; `"use client"` only for `LocalTime`, `CopyEmailButton`, and live product metrics.

### 15.4 Example contract
```ts
type Product = {
  slug: string
  title: string
  linkCategory: { href: string }[]
  image?: string
  soldOut?: boolean
}
// <ProductCard product={product} />
```

### 15.5 Acceptance checklist
- [ ] Page visually matches remygaskell.com layout (label/content grid, narrow column, SF Pro Display metadata).
- [ ] "Media" section is "Products".
- [ ] All cards use `ProductCard`/`FeaturedCard`/`ToolTile`; no duplicated markup.
- [ ] Colors come from global CSS tokens only.
- [ ] Card list → detail → single CTA flow works.
- [ ] Responsive at 375px, 768px, 1280px.