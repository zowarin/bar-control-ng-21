# Design System Strategy

## 1. Overview & Creative North Star
In the high-velocity, low-light environment of premium hospitality, interface clarity is not just a preference—it is a requirement. This design system departs from the "standard" administrative dashboard, adopting a North Star we call **"The Nocturnal Conductor."** 

Like a master bartender moving with fluid precision, the UI must feel effortless, authoritative, and sophisticated. We achieve this by moving away from rigid, "boxy" web patterns and embracing **Organic Brutalism**. By utilizing high-contrast typography, intentional asymmetry in layouts, and a "layered-glass" depth model, we create a tool that feels like a premium piece of bar equipment rather than a generic piece of software.

## 2. Colors & Surface Philosophy
The palette is rooted in deep, obsidian tones, punctuated by the "Amber Glow" of primary actions.

### The "No-Line" Rule
To achieve a high-end editorial feel, **1px solid borders are strictly prohibited** for sectioning. Boundaries must be defined solely through background color shifts.
- **Surface Nesting:** Use `surface-container-low` for the base background. Place `surface-container` or `surface-container-high` cards on top to define structure. 
- **The Glass & Gradient Rule:** For floating elements like Modals or Navigation bars, use Glassmorphism. Apply a backdrop-blur (12px-20px) to `surface-container-highest` at 80% opacity. 
- **Signature Textures:** Main CTAs (like "Add Order") should not be flat. Use a subtle linear gradient from `primary` (#ffac54) to `primary-container` (#ff9800) to give buttons a tactile, "lit from within" quality.

| Token | Value | Role |
| :--- | :--- | :--- |
| `surface` | #0e0e0e | Deepest base background |
| `primary` | #ffac54 | "The Amber Glow" - Primary actions |
| `tertiary` | #ffe483 | "Bill Requested" Status |
| `error` | #ff7351 | "Occupied/Critical" Status |
| `secondary-container` | #3a485b | "Available" / Neutral slate state |

## 3. Typography: The Editorial Edge
We utilize **Inter** not as a generic sans-serif, but as a high-readability tool for fast-paced environments.

*   **Display & Headlines:** Use `display-md` (2.75rem) for high-level metrics (e.g., Total Sales). This creates a bold, "magazine-style" hierarchy that is readable from across the bar.
*   **The Utility Layer:** `title-md` and `label-md` are the workhorses. All labels must use `on-surface-variant` to maintain a clear hierarchy against the bright `on-surface` data points.
*   **Intentional Scale:** We use a high-contrast scale. A massive `headline-lg` table number next to a tiny, all-caps `label-sm` status creates a "Premium App" aesthetic that avoids the "Bootstrap" look.

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "dirty" for this aesthetic. We use **Tonal Layering** to create a clean, sophisticated sense of space.

*   **The Layering Principle:** Depth is achieved by stacking. A table card (`surface-container-high`) sits on the floor (`surface`). This 2-tone shift is enough to signify a clickable object without a single line of border.
*   **Ambient Shadows:** If a "floating" action button is required, use a 32px blur with 6% opacity using a tint of `primary`. It should feel like a soft glow, not a dark shadow.
*   **The Ghost Border:** If a visual separator is needed for accessibility, use `outline-variant` at **15% opacity**. It should be felt, not seen.
*   **Interaction States:** When a card is pressed, transition the background from `surface-container-high` to `surface-bright`. The "lift" is visual, not physical.

## 5. Components & Interaction Patterns

### Tables & Cards (The Grid)
*   **Forbid Dividers:** Do not use lines to separate orders. Use `surface-container-low` for the card body and `surface-container-highest` for the card header. Use 1.5rem (24px) of vertical white space to separate items.
*   **Status Indicators:** Instead of small dots, use a vertical "Status Bar" on the left edge of the card (4px wide) using `tertiary` (Yellow), `error` (Red), or `secondary` (Slate).

### Buttons (The Touch Targets)
*   **Primary:** Large (min-height: 56px), utilizing the Amber Gradient. Text is `on-primary-fixed` (dark brown/black) for maximum contrast.
*   **Secondary:** Ghost-style buttons using `outline` at low opacity.
*   **Rounding:** Apply `xl` (0.75rem) to all buttons and cards. This softens the "Brutalist" edges and makes the app feel more approachable and modern.

### Inputs & Search
*   **The "Inset" Look:** Use `surface-container-lowest` for input fields. This creates a "recessed" look, making the interactive areas feel like they are carved into the interface.

### New Component: The "Quick-Action Rail"
A slim, vertical or horizontal rail of `surface-container-highest` glass that houses high-frequency icons (Drinks, Food, Settings). Icons should be 24px with a 2px stroke—never filled—to maintain a light, airy feel against the dark backgrounds.

## 6. Do’s and Don’ts

### Do
*   **DO** use whitespace as your primary separator.
*   **DO** use `surface-bright` for hover states to create a "backlit" effect.
*   **DO** ensure all touch targets are at least 48x48px for bartenders in motion.
*   **DO** use `headline-lg` for table numbers; they are the most important info in the room.

### Don’t
*   **DON'T** use 100% black (#000000) for anything other than `surface-container-lowest`. It kills the depth.
*   **DON'T** use standard "Select" dropdowns. Use full-screen or half-sheet overlays (Glassmorphism) for selection to keep the experience immersive.
*   **DON'T** use generic "Success Green." Use the system's `secondary` slate for available states to keep the palette sophisticated; save the vibrant colors for "Action Needed" states.