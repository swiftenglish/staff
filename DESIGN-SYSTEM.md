# Swift Design System v2.0

A shared design standard for Swift English School web applications. This is a practical specification, not a component framework. The Staff Portal is the reference implementation for the new local primitives; other applications adopt them selectively after inspecting their own contracts and testing their actual journeys.

## 1. Identity and purpose

Preserve the official logo, navy #162d59, red #b74b3d, and the seamless navy #1e285b dark portal header. Use semantic roles for foreground, canvas, surface, divider, focus, selection, and status. Retain the approved light and dark palettes in each application. Avoid equating brand colour with success, warning or error.

Design operating tools for fast reading, accurate work and predictable controls. Use the existing Material 3-inspired portal as the approved baseline; Apple-inspired or experimental alternatives are not automatically adopted. Editorial storytelling and larger decorative effects belong to the public website, not critical staff or exam workflows.

## 2. Foundation tokens

| Role | Value or rule |
| --- | --- |
| Spacing | 4, 8, 12, 16, 20, 24px; larger spacing in multiples of 8 where practical |
| Body / detail | 16px / 14px defaults; dense data may use validated smaller type |
| Launcher title | 18px desktop, 16px compact |
| Display heading | Fluid, bounded size; portal 24px compact and 32–48px desktop |
| Control targets | Prefer 48px in portal; aim for at least 44px where practical elsewhere |
| Icon containers | Rounded-square geometry; portal 52px/18px radius desktop, 48px/16px compact |
| Launcher surfaces | Portal 24px radius desktop, 20px compact; preserve approved application-specific geometry |
| Focus | Visible contrast-based ring; never remove keyboard focus for appearance |
| Motion | Refer to MOTION.md v1.1: 100ms feedback, 160ms state, 180ms menus, 220ms entrance |

Keep tokens local and versioned with each application. Do not fetch a shared stylesheet from another app at runtime. Use consistent semantic names, not mandatory identical dimensions. Preserve each application's font decision: self-hosted Montserrat in the Staff Portal; Atkinson Hyperlegible in Timetable. Use tabular numerals for comparable dates, times and marks where supported. Variable fonts are optional, not a reason to replace working assets. Keep educational course-card typography and approved colour canon separate from application controls.

## 3. Layout and components

Align visual centres, baselines, icon boxes and action affordances. Group related controls with tighter gaps than between sections; use negative space to separate tasks. Keep text allowed to wrap. Prefer semantic native controls and clear hierarchy. Use grouped lists for comparable rows, a grid for direct application launchers, and tables for comparable numerical data. Preserve timetable time coordinates and original lesson colours, and exam scales, section marks and assessment rules.

Use a restrained radius family, consistent SVG strokes, readable labels and visible selected states. Rounded squares are the portable approximation of squircle-like geometry; do not require experimental corner-shape support. Use actual images for book covers and genuine audio controls for media. Avoid redundant decoration, nested panels, invented dashboards and unnecessary shadows. A scrim may clarify a real modal; use blur only with a solid accessible fallback.

## 4. Interaction catalogue

| Pattern | Adoption rule |
| --- | --- |
| Section/page transitions | Optional, short and non-blocking; preserve focus and real navigation |
| Cursor interaction | Stationary targets, fine-pointer hover only; no magnetic target movement |
| Micro-interactions | Use MOTION.md; genuine state changes, no fake progress or delays |
| Scroll reveals / masked reveals / stagger | Optional for public editorial or resource presentation; content visible without motion |
| Media showcase / duotone | Real resources, original artwork, stable aspect ratios; no autoplay by default |
| Kinetic type / parallax / overshoot / rubber banding | Optional only where demonstrably useful; avoid in routine staff tasks and assessments |
| Bento layout | Only where meaningful information grouping warrants it; never fabricate data |
| Glass / mesh gradients / halftone / dithering | Not defaults for staff surfaces; only purposeful, accessible editorial uses |
| Chromatic aberration | Excluded from functional text and controls |
| Skeuomorphism | Selective functional affordances, such as a whiteboard eraser or pen |

## 5. Accessibility and performance

Target WCAG 2.2 AA: normal text 4.5:1, large text 3:1, applicable non-text contrast 3:1; verify actual states, not only tokens. Use labels, semantic reading order, visible focus, accessible names, text status messages, and reduced-motion fallbacks. Keep press and selected feedback available without animation. Test forced colours where relevant. Check 320/390/768/1280px, zoom and long text; preserve legitimate scrollable data grids and native interaction. Never shrink or hide core actions just to fit a screenshot.

Prefer native CSS, SVG and JavaScript. No new dependencies, paid infrastructure, external font requests or network calls merely for visual polish. Keep visual assets local where supported. No confidential data in analytics, preview fixtures, URLs or browser logs. Preserve authentication and permissions; visual consistency is not an authentication boundary.

## 6. Application adoption

| Application | Next targeted pass | Preserve |
| --- | --- | --- |
| Staff Portal | Local spacing, typography, rounded-square launcher icons, consistent focus/press feedback | Four routes, mobile visibility, report dates, theme/branding and native search |
| Timetable | Verify deployed grid polish and motion; align controls only where needed | Atkinson, lesson colour, time geometry, scroll state, privacy and offline cache |
| Swift Books | Cover aspect ratios, loading handoff, audio and menu states | Existing catalogue, authentication, Drive access and publication pipeline |
| Progress reports | Form hierarchy, genuine PDF/save state, recoverable errors | Report content, signed-in teacher, filenames and Drive save contract |
| Classroom Whiteboard | Tool selection and tactile interaction | Teaching workflow, drawing/undo, classroom display and data handling |
| Exam Tracker | Numeric alignment, accessible marks tables, real saving and summaries | Existing assessment scales, marks, student privacy and authorisation |
| Public website | Editorial hierarchy and media, selective scroll choreography | Verified school content, performance and accessibility |

Staff Portal adopts this release first. Remaining rows are candidates, not completed changes. Inspect each repo and its deployment process before editing, especially generated private/public pairs.

## 7. Release evidence

For every adoption: identify baseline and scope; retain existing functionality; check contrast, keyboard/touch, focus, disabled/active/loading/error states, reduced motion, narrow and wide layouts. Compare rendered screens with the baseline. Run existing regression tests and relevant new tests. Version cache assets; verify source and generated outputs. Report source, browser and live deployment evidence separately. Obtain explicit deployment approval. Never treat a design standard as verified runtime behaviour or claim formal accessibility compliance from contrast checks alone.
