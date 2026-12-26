# Swift Motion Design System v1.1

Shared guidance for Swift staff and educational web applications. First implementation: Staff Portal. Motion is independent of the selected visual style. Adopt primitives locally; no shared CDN, framework or service is required.

## Timing

| CSS token | Default | Purpose |
| --- | --- | --- |
| `--swift-motion-feedback` | 100ms | Press, small icon response |
| `--swift-motion-state` | 160ms | Component state changes |
| `--swift-motion-menu` | 180ms | Origin-aware menus |
| `--swift-motion-entrance` | 220ms | Meaningful entrance or continuity |
| `--swift-motion-ease` | cubic-bezier(.16,1,.3,1) | Restrained deceleration |

Use 100ms for immediate feedback, 160ms for routine state transitions, 180ms for menus and 220ms for panels and dialogs. These durations never delay the action. Prefer native CSS, finite keyframes, transform and opacity. Keep pointer targets stationary; animate children where practical. Do not animate layout dimensions, use transition: all, or add motion dependencies without a demonstrated requirement.

## Accessibility and state

- Gate optional movement with prefers-reduced-motion: no-preference; retain static focus, active, selected, loading and outcome feedback in both modes.
- Switch palette, text, logo and browser chrome together without broad colour interpolation. Preserve native theme controls.
- Hover is only for hover-capable fine-pointer devices. Maintain keyboard navigation, target sizes, responsive layout and labels.
- Never hide meaningful content pending an animation, fake loading, delay navigation, or animate measured progress beyond the operation's actual progress.
- Confirmation, focus, errors and completion must remain understandable without motion.

## Pattern catalogue

| Pattern | Intended use | Guidance |
| --- | --- | --- |
| Toggle Squash | Appearance and settings | Small press response; preserve native semantics |
| Hold to Confirm | Destructive actions | Only where warranted; accessible explicit confirmation alternative |
| Magnetic Button | Optional desktop decoration | Not adopted; do not move pointer targets |
| Tab Pill Glide | Timetable day/week, exam sections | Follow actual selection; preserve keyboard and focus |
| Skeleton Handoff | Timetable, books, records | Pending requests only; no simulated waiting; retain accessible status and errors |
| Button to Progress | PDFs, saves, uploads | Busy state follows actual work; determinate progress only if measurable; recover on failure |
| Origin-Aware Menu | Filters and contextual menus | Animate from actual trigger when useful; preserve focus and dismissal |
| Search Expand | Resource and student searches | Adopt only if it improves available space; preserve query, focus and privacy |
| Velocity Tilt | Book covers | Not adopted for routine staff workflows |
| Liquid Heart | Resource favourites | Only for a real existing favourite action |

## Staff Portal implementation

- The current abstract masthead artwork is static. The previous open-book entrance was removed.
- Launcher icons compress to 94% on press while links remain stationary. Fine-pointer arrow response is 2px.
- Enabled buttons retain stationary hit targets and display an inset press outline; disabled buttons retain existing state.
- Theme icon press response; the palette changes without interpolation, while the navy header and logo remain constant. Native picker retained.
- Search focus retains existing input focus indication and adds a visible form outline; border transition is optional.
- No changes to report fetching, installation logic, search submission, app routes, device visibility or theme persistence.

## Release checklist

Verify keyboard, touch and pointer input; reduced motion; light/dark and no-JavaScript defaults; 320/390px mobile and 768/1280px desktop reflow; focus/active/disabled states; real loading/error outcomes. Check native activation does not wait for motion. Distinguish source checks, isolated component tests and live runtime tests. Each Swift application requires its own inspection and targeted implementation before adoption. Keep generated private/public source pairs in sync, version cached assets, and require review and runtime verification before deployment.
