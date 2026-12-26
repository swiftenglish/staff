# Swift Staff Portal — current interface

Mobile-first static launcher for Swift English School. The current design supersedes the earlier Material 3 Expressive-inspired layout; historical variants remain in Git.

## Visual system

- Official navy Swift logo in both appearances; header, masthead and native appearance selector use #1e285b. Brand navy #162d59 and red #b74b3d remain identity colours; masthead accent #d65c4d.
- Self-hosted Montserrat 400/600. Light and dark canvas, text, focus, selection and application tones use the existing CSS tokens.
- Compact layout (through 767px, or touch-first through 1024px): Timetable and Swift Books in the first row; Progress reports spans both columns; Classroom Whiteboard is hidden. Native links, no new authentication.
- Desktop: Timetable and Swift Books in the first row; Reports and Classroom Whiteboard in the second. Desktop launchers remain horizontal.
- Compact masthead: 112px minimum height (108px through 340px), abstract brand-inspired artwork hidden through 340px. Compact launchers: 112px minimum height; reports row 88px minimum; all content may grow naturally.
- Appearance: 48px native theme select on compact screens with mode icon and accessible Theme label. System, Light and Dark persist locally; header stays navy.
- Four shortcut links in fixed compact bottom navigation: Home, Timetable, Apps and Search. Same-page links track the URL fragment with aria-current="location". Footer and scroll padding reserve navigation and safe-area clearance.
- Search follows applications, retains confidentiality guidance and submits only the trimmed query to Google. The report-date source and fallback, installation instructions and app routes remain unchanged.

## Motion and accessibility

See MOTION.md and DESIGN-SYSTEM.md. The abstract artwork is static; interaction motion is optional and disabled when reduced motion is requested. Native focus and stationary touch targets remain in place. The portal has no runtime framework, additional account or dependency.

## Release verification

Run the browser QA suite described in README.md before consolidating active CSS or approving further layout changes. Test on real mobile browsers for installation, native theme picker and safe-area behavior. Source review is not browser verification.
