# Tidefall Arcade design system

Implementation-aligned reference for the React prototype. The live CSS tokens are in `src/style.css`.

## Design principles

1. **Easy to enter:** explain the game before asking for a commitment.
2. **Warm and optimistic:** ocean colors with a quiet, approachable surface.
3. **Consistent, not repetitive:** shared controls; distinct art treatments for game genres.
4. **Clear feedback:** selected, paused, complete, disabled, and focus states are visible.
5. **Responsive by default:** the same core flows work with a mouse, keyboard, and touch.

## Color tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#f5f5ef` | `#102927` | Page canvas |
| `--surface` | `#fffefa` | `#173632` | Cards, fields, menus |
| `--surface-soft` | `#edf2eb` | `#20453f` | Quiet controls and secondary panels |
| `--ink` | `#173a39` | `#edf5e9` | Primary text |
| `--ink-soft` | `#526d68` | `#bfd0c5` | Supporting text |
| `--muted` | `#82928b` | `#90aaa0` | Labels and metadata |
| `--line` | `#e2e8de` | `#31534c` | Borders and separators |
| `--deep` | `#143b39` | `#d8f2e5` | Navigation and primary actions |
| `--mint-strong` | `#75cba9` | `#73cfad` | Brand accent, success |
| `--coral` | `#ff886e` | `#ff9a82` | Arcade genre accent |
| `--lavender` | `#d7d1f6` | `#514d70` | Puzzle genre accent |
| `--sun` | `#f8d77e` | `#ecd282` | Highlights and player avatar |

Genre art uses mint for strategy, coral for arcade, and lavender for puzzle. Text should use semantic foreground tokens rather than the art colors.

## Typography

- **Display and headings:** Manrope, weight 700–800; system fallback `sans-serif`.
- **Body and controls:** DM Sans, weights 400–700; system fallback `sans-serif`.
- **Eyebrows / metadata:** 8–10 px, bold, uppercase, letter spacing around 1–1.7 px.
- **Body copy:** 10–14 px in the compact game interface; line-height 1.6–1.8.
- **Headings:** responsive sizes with tight negative tracking; avoid using display type for long instructions.

Fonts use the installed system fallback if Google Fonts cannot be reached.

## Layout and spacing

- Main desktop content: maximum width 1200 px, 32 px outer gutters.
- Tablet content: maximum width 760 px, 21 px outer gutters.
- Mobile content: 14 px outer gutters.
- Common spacing steps: 4, 8, 12, 16, 24, 32, 48, 64 px.
- Card radius: 9–18 px depending on hierarchy; pill radius for filters and status labels.
- Layout breakpoints: 900 px for tablet layout; 680 px for mobile layout.

## Components and states

| Component | Variants / states | Behavior |
|---|---|---|
| Primary button | Default, hover, keyboard focus, disabled | High-contrast action; one primary action per panel |
| Quiet button | Default, hover, focus | Secondary or navigation action |
| Game card | Strategy, arcade, puzzle; hover; focus | Card art and content share one clear detail action |
| Genre pill | Strategy, arcade, puzzle | Short category label, not a button |
| Filter chip | Selected, unselected, focus | Filters catalog by game genre |
| Player chip | Initial, name, hover, focus | Opens the local player profile |
| Score row | Default, top-three rank | Presents local player, game, date, and score |
| Game tile | Hidden, revealed, matched, disabled | Memory puzzle state is conveyed visually and with accessible labels |
| Reef target | Ready, active, paused, disabled | Target buttons report their point value to assistive technology |
| Island tile | Open, selected through building state, occupied, flooded, disabled | Action is described with an accessible tile label |
| Toast | Informational, dismissible | Uses a live status region and does not block the page |
| Confirmation dialog | Open, cancel, confirm | Modal semantics, clear consequence, reversible choice where possible |

## Themes

The theme toggle changes semantic CSS custom properties, so layouts and component states stay the same. Preference is saved in `localStorage` as `tidefall-theme`. Both themes use the same content and interaction model.

## Accessibility

- Use native buttons and inputs for actions and editable values.
- Keep keyboard focus visible with `:focus-visible`.
- Provide accessible names for game actions, icon buttons, and island map tiles.
- Announce toast feedback through `role="status"`.
- Respect `prefers-reduced-motion`.
- Avoid communicating score, status, or selection with color alone.
- Continue contrast checks with a contrast analyzer before final submission; this document is not a formal WCAG conformance report.

## Asset notes

The current hero is a CSS illustration; game imagery uses emoji and in-project icons. No third-party artwork is hotlinked. AI-generated assets are not present in the current source, and should only be claimed if they are generated, licensed, and added with appropriate provenance.
