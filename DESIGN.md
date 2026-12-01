# Design: Converged

## World
White ground, true ink, one reviewer's red pen. The hero is a loss surface drawn as contour lines: noisy at first, then a graphite path runs real momentum gradient descent (same function in GLSL and TypeScript) and the noise calibrates out. Only when it converges does red appear: a ring at the minimum and a double underline under the result. No grid, no gradients, no glow.

Rejected: uppercase tracked labels, 01/02 indices, marquees, neon, navy or gold, reveal-on-scroll, parallax, pinning, smooth-scroll libraries.

## Color (light only)
| Token | Hex | Use |
|---|---|---|
| paper | `#FFFFFF` | ground |
| sheet | `#F6F6F4` | stages and frames |
| ink / ink-2 / ink-3 | `#0F0F0E` / `#3A3936` / `#5E5C57` | headings / body / meta (15px min) |
| rule / rule-strong | `rgba(15,15,14,.12 / .26)` | hairlines |
| field / on-field / on-field-2 | `#0F0F0E` / `#F2F1ED` / `#ABA79F` | dark bands |
| mark / mark-on-field | `#B8360F` / `#FF7A4D` | passed review only |

The mark appears only on the converged ring, `.answer` underlines, the pipeline gate node, focus, selection and the email underline. Never an area over 12px square, never body text.

## Type
- Hubot Sans (display, width axis): `.t-name`, `.t-plate`, `.t-plate-sm`, `.t-hero-cs` only. These are words without a capital I.
- Mona Sans (weight axis, 40 KB): everything else, including `.t-mega` and `.t-role`, which contain "AI". Mona Sans has a plain capital I, which decides the split.
- Mono is `ui-monospace`; no webfont. Font budget on `/`: 150 KB.
- Body 16px (17 from 640px), max 70ch. Display goes past 6rem on purpose.

## Space and shape
`.wrap`: max 1440px, `--gut` 16/32/48/64. Sections `--section-y` 80px phone, 128px desktop. Radius 0 on buttons and frames; the one pill is the Motion switch. One filled `.btn`, one underlined `.act`.

## Motion
Verb: settle into the minimum. `--ease-enter` for arrivals, hover 180ms, press 90ms.
- Hero intro, once: name lines rise at 80/160ms, info fades up at 360 to 520ms, the path draws 700 to 2100ms while noise decays, ring and underline land at 2.1s, drift stops by 2.4s.
- Pointer raises a hill; a click starts a new descent.
- Hovers use the verb, not a colour swap: `.btn` fill settles up from the bottom; `.act`, nav and `.link` underlines draw from the left.
- View Transitions: root crossfades, project names morph into the case-study h1, nav holds still.
- Never moves: body text, ledgers, scroll position.
- `html[data-motion="on"|"off"]` is set before paint from localStorage or `prefers-reduced-motion`. Off: one settled frame, no entrances, no View Transitions, everything visible. `scroll-behavior: smooth` only when motion is on.
- No WebGL keeps the ground and SVG path; no JS shows the drawn path; `html.cf-safe` un-hides after 4s.

## Dev tuning
`?tweak` in development opens a panel that writes the `:root` custom properties (`--name-scale`, `--track-display`, `--body-size`, `--section-y`, `--motion-scale`, `--cf-alpha`). It ships zero bytes to production.
