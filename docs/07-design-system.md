# 07 — Design System

## 1. Brand direction

**Brand:** Skillmetry  
**Tagline:** Measure. Map. Grow.  
**Personality:** precise, encouraging, modern, calm, and engineering-focused.

The interface should feel like a premium internal developer platform: strong hierarchy, clear data density, restrained gradients, crisp surfaces, purposeful status colors, and motion that communicates state instead of distracting from work.

## 2. Color system

Use semantic tokens rather than hard-coded colors inside components. Default to the dark theme; provide a complete light theme. Primary identity is electric indigo with a cyan signal accent. Warm amber is reserved for in-progress/attention states.

### Brand palette

| Token | Hex | Purpose |
|---|---|---|
| Brand 50 | `#F2F1FF` | Tinted light surfaces |
| Brand 100 | `#E5E2FF` | Hover backgrounds |
| Brand 300 | `#B6AEFF` | Soft accent |
| Brand 500 | `#7667F7` | Primary brand |
| Brand 600 | `#6253E8` | Primary hover / light-theme CTA |
| Brand 700 | `#5042CB` | Pressed state |
| Cyan 400 | `#42D6E8` | Secondary signal |
| Cyan 500 | `#1EBBD2` | Secondary action |
| Violet 400 | `#A78BFA` | Decorative highlight |
| Amber 400 | `#F5BE55` | In progress / attention |

### Dark theme

| Token | Hex |
|---|---|
| Canvas | `#0A0D18` |
| Sidebar | `#0D1221` |
| Surface | `#121A2B` |
| Surface elevated | `#182238` |
| Surface hover | `#202C45` |
| Border | `#293650` |
| Border strong | `#3A4966` |
| Text primary | `#F4F6FF` |
| Text secondary | `#A6B1C7` |
| Text muted | `#77849D` |
| Primary | `#9488FF` |
| Primary hover | `#A79DFF` |
| Focus ring | `#8D82FF` |

### Light theme

| Token | Hex |
|---|---|
| Canvas | `#F5F7FC` |
| Sidebar | `#FFFFFF` |
| Surface | `#FFFFFF` |
| Surface elevated | `#FFFFFF` |
| Surface hover | `#F0F2FA` |
| Border | `#E2E7F0` |
| Border strong | `#CDD5E3` |
| Text primary | `#172033` |
| Text secondary | `#526078` |
| Text muted | `#7C879B` |
| Primary | `#6253E8` |
| Primary hover | `#5142D4` |
| Focus ring | `#7667F7`

### Semantic colors

| Meaning | Dark | Light |
|---|---|---|
| Success | `#45D6A1` | `#138A60` |
| Warning | `#F5BE55` | `#A96A08` |
| Danger | `#FF7185` | `#D13F58` |
| Info | `#55B8F2` | `#1779B8` |
| Neutral | `#9AA8BE` | `#64748B` |

Use semantic colors with a text/icon label; never rely on color alone. Avoid using success green for general decorative elements or using red for ordinary low scores without clear context.

## 3. Gradients

Use sparingly for brand moments, progress highlights, and hero/empty-state illustrations only.

- Brand: `linear-gradient(135deg, #7667F7 0%, #5E8BFF 55%, #42D6E8 100%)`.
- Dark glow: `radial-gradient(circle, rgba(118,103,247,.22), transparent 68%)`.
- Progress: `linear-gradient(90deg, #7667F7 0%, #42D6E8 100%)`.

Do not apply gradients to every card, chart, table row, or button.

## 4. Typography

- **Typeface:** Montserrat, with system sans-serif fallback. Load via approved self-hosted font assets or a trusted font provider; do not commit font binaries to this documentation bundle.
- Headings: 600–700; body: 400–500; labels: 500–600.
- Use tabular numerals for scores, percentages, dates, and durations.
- Suggested scale: 12, 14, 16, 18, 20, 24, 30, 36 px.
- Body line height: 1.5–1.65; compact table text may use 1.4.
- Avoid all-caps for long labels; use short uppercase eyebrow labels sparingly.

## 5. Layout and spacing

- 4 px base spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
- Staff sidebar: 248 px expanded, 76 px collapsed.
- Topbar: 64–72 px.
- Main content max width: 1440 px; allow wide tables to use full available width.
- Page padding: 24–32 px desktop, 16–20 px tablet, 16 px mobile.
- Cards: 14–18 px radius; controls: 10–12 px radius; pills: full radius.
- Prefer clear whitespace and grouped information over heavy borders.

## 6. Components

### Buttons

- Primary: filled brand color, clear hover/pressed/disabled/loading states.
- Secondary: surface with visible border.
- Tertiary/ghost: low visual weight for inline actions.
- Destructive: semantic danger, never the default action.
- Minimum practical target height: 40 px desktop and 44 px touch.

### Forms

- Persistent labels; placeholders are examples, not labels.
- Show inline validation and summary errors for long forms.
- Disabled, read-only, invalid, and success states must be visually distinct.
- For assessment runner, autosave status must be visible but quiet.

### Tables

- Sticky header for long tables; subtle row hover; no excessive vertical lines.
- Use compact density option only for high-volume admin lists.
- Provide filters, search, pagination, empty state, and loading skeleton.

### Cards and data visualization

- Use cards to group related information, not as a wrapper around every sentence.
- Score displays show number, band, coverage, and evidence link.
- Progress bars need accessible names and an adjacent numeric value.
- Charts must include labels/legends and an alternate tabular summary for key data.

### Status badges

- `Draft`, `Published`, `In review`, `Needs changes`, `Completed`, `Overdue`, `Provisional`.
- Pair status color with readable text and optionally a small icon.

## 7. Motion and interaction system

Motion should clarify hierarchy, feedback, and continuity. Avoid constant movement in data-heavy screens.

| Token | Duration | Usage |
|---|---:|---|
| `--motion-fast` | 140 ms | Hover, focus, icon response |
| `--motion-base` | 220 ms | Buttons, fields, menu state, cards |
| `--motion-slow` | 320 ms | Drawers, modals, page sections |
| `--motion-enter` | 420 ms | First-load stagger for small groups |

Easing:

- Standard: `cubic-bezier(.2,.8,.2,1)`.
- Emphasis: `cubic-bezier(.16,1,.3,1)`.
- Exit: `cubic-bezier(.4,0,1,1)`.

Allowed patterns:

- Page content fades in with a small 8–12 px vertical offset.
- Cards lift by 2–3 px and strengthen their border on hover.
- Buttons compress slightly on press (`scale(.98)`).
- Progress bars animate from 0 to target once when first entering view.
- Modal/drawer fades and translates 8–16 px.
- Skill nodes use a subtle highlight when their score changes.
- Logo mark uses a restrained draw/rise/pulse animation on load and a brighter accent on hover.

Avoid:

- Large parallax, bouncing dashboards, looping animations on every card.
- Animating layout dimensions that cause reflow when transform/opacity can be used.
- Motion that delays task completion or hides controls.
- Auto-playing motion for users who request reduced motion.

### Reduced motion

Respect `prefers-reduced-motion: reduce`. Remove nonessential entrance/loop animations and set transitions to near-zero while preserving state visibility.

## 8. Accessibility and responsive behavior

- Target WCAG 2.2 AA contrast where practical.
- Keyboard-first navigation; clear focus rings.
- Dialogs trap focus and return focus to trigger on close.
- Do not communicate score status by color alone.
- Support Arabic RTL by switching logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`) rather than duplicating styles.
- Mobile: sidebar becomes a drawer; tables use controlled horizontal scroll or stacked cards; assessment runner remains focused and avoids distracting side panels.

## 9. Theme behavior

- Default to dark for first visit unless system preference should be honored by product decision.
- Provide explicit Light / Dark / System setting.
- Persist theme preference in a user preference or local cookie.
- Use CSS variables so theme changes do not require component remounts.
- Ensure SVG logos use the appropriate light/dark wordmark variant.

## 10. Design assets

- Brand gradient and mark: see `app/assets/brand/` and `public/svg/`.
- Theme variables: `app/assets/css/design-tokens.css`.
- Motion utilities: `app/assets/css/motion.css`.
- Use the same palette in charts, badges, illustrations, charts, and Stitch screens.
