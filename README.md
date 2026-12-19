# Swift Staff Portal

Static, mobile-first application launcher for Swift English School. Deployment target: `https://swiftenglish.github.io/staff/`.

## Deployment

1. In repository Settings → Pages, select **Deploy from a branch**, `main`, `/(root)`, then Save.
2. Check the Pages build and open the site on a phone. Confirm two application links on mobile and three on desktop, installation and the report sign-in flow.

No framework, build command, credentials, API key, service worker or backend is needed. The PWA manifest provides install metadata; installation depends on browser support and HTTPS. There is no deliberate offline caching or personal data collection. App links navigate normally, so separate apps may open in a browser rather than remain in the standalone portal window. No single sign-on is implemented.

## Link and access policy

Teacher-facing destinations were selected from the existing public `timetable`, `reports-v3`, and `classroom` repositories. Mobile layouts show only timetable and reports; desktop layouts also show Classroom Whiteboard. The administration notice has been removed. Teacher Library is excluded on every device. The layout switches at 767 CSS pixels or on touch-first screens up to 1024 CSS pixels. Application cards show their names and icons. Progress reports displays the default report date from the public reports page when available. GitHub Pages builds for the linked apps were verified successful on 10 December 2026; independent direct HTTP access could not be verified in the session. `reports-v3` is the current report app, not the legacy `reports` repository. Private repository URLs and administrative links are deliberately excluded until role-based access and intended audience have been confirmed. A public static launcher is not an authentication boundary. Do not place staff/student information, secrets or restricted content in it.

## Maintenance

Change application links in `index.html`. Update the default report date only in `reports-v3/index.html` (the `input#date[type=date]` value). The portal reads that public same-origin HTML with credentials omitted, using an inert template, with a five-second request deadline. It shows a checking state and a plain-language fallback directing staff to Reports if the source cannot be read or is invalid. The fallback also works without JavaScript. The report date is not a submission deadline. The header uses the official Swift English School logo from the existing reports app, matching the supplied school logo. The favicon and 180, 192 and 512 px app icons use the supplied navy square logo; the header retains the white-background school logo. The reports app's public date input is the source of truth; no changes to authentication or other existing app functionality are needed.

Teaching applications lead the homepage in both visual and keyboard order. Google web search sits below them and spans the available content width on desktop and mobile, and displays its confidentiality guidance next to the input. Installation remains secondary. Search terms are trimmed before submission, and whitespace-only terms are rejected. Search terms are sent to Google only on submission; the portal does not collect or store them. Results open in a separate browsing context, subject to browser behaviour. Staff should not search for confidential student information.

## Design assets

Montserrat is self-hosted as two Latin WOFF2 files (400 and 600), with system-font fallback and font-display: swap. Source: Fontsource font-files, commit `5e05ecd594775567f5a3e01556b69fcbb912baa2`, `fonts/google/montserrat/`. The SIL Open Font License is included at `fonts/LICENSE.txt`. No external font requests are required.

## Resilience

The teaching application links remain native anchors. The date request never blocks navigation, sends no credentials, and cannot overwrite the fallback after a timeout. Search remains a native Google GET form with UTF-8 text and automatic input direction; JavaScript trims leading/trailing whitespace only. The installation instructions distinguish embedded iOS browsers from Safari and do not assume every browser supports installation. Cross-application return navigation is intentionally unchanged pending device testing.

## Final interface polish

Application icons use the existing navy outline artwork without decorative tiles. Primary links and search controls have distinct active and keyboard-focus states. Search control boundaries use a shared high-contrast border token. The Reports link keeps a stable accessible name and associates its dynamic date status as a description. No application destinations, device visibility rules, report-date logic or installation logic have changed in this pass.

## Branded masthead

The navy masthead contains the unchanged official school logo on a white plaque and a self-contained, decorative inline SVG using the existing Swift palette. The graphic is hidden on compact/touch-first layouts. Application links use left-aligned text, existing outline icons and a consistent chevron affordance. No additional libraries, third-party asset requests or application behaviour changes are required.

## Appearance

The portal uses a Material-inspired visual language: rounded surfaces, circular semantic icon containers, pill-shaped search and filled primary actions. The official masthead and Montserrat remain unchanged. Theme options are System (default), Light and Dark. System follows the operating system; explicit preferences are stored only in this browser under the namespaced key `swift-staff-theme`. No staff or student information is stored. The portal also follows the system colour scheme if JavaScript is unavailable. These settings apply to the portal only, not the linked applications. No Material framework or third-party assets are required.

## Swift Signature

On desktop, Timetable and Progress reports occupy two stacked launchers beside the larger Classroom Whiteboard launcher. On compact and touch-first layouts the classroom launcher and decorative artwork are hidden, retaining the two existing mobile destinations. The geometric dialogue artwork has a single, finite entrance animation. Theme changes use short colour transitions, with all new motion disabled by the reduced-motion preference. The theme selector and all navigation remain native controls. No animation libraries or new services are used.

## Taste 2.6 refinement

Applied the published `design-taste-frontend` guidelines (Taste Skill v2.6.0) to this existing task-focused portal: reduce ornamental navigation, keep the heading and actions close, and group the launchers as one workspace surface. The compact masthead retains the animated dialogue SVG and existing theme preferences. Desktop retains the asymmetric layout; mobile keeps its original two destinations. No upstream scripts or dependencies are installed. Source: https://github.com/Leonxlnx/taste-skill/blob/v2.6.0/skills/taste-skill/SKILL.md

## Performance

The theme bootstrap is inlined in the HTML head so the saved appearance can be resolved without a separate parser-blocking request. Keep the existing theme.js file for older cached HTML; the inline script is the current implementation. The 600-weight self-hosted Montserrat font is preloaded. Space for the theme control is reserved when the bootstrap runs, and the report status has a two-line minimum height at widths up to 360 CSS pixels. The report-date fetch waits for the page load event or at most 800 ms, whichever is first, and requests low network priority where supported. The existing five-second request deadline, origin restriction, credential omission and HTML source of truth are retained. The whole Reports HTML is still fetched once; no duplicate date or additional backend is introduced. No service worker, analytics or new dependencies are added.

## Frontend-design review

Applied the published frontend-design guidance from Anthropic's skills repository (revision c82f95bc9d46711013adb11f692bcd915f559ce0) as a targeted refinement, not a redesign. Design direction: Swift navy (#162d59), red (#b74b3d), light surface (#ffffff), light background (#f4f6f8), dark surface (#1d2735) and dark background (#101722). Montserrat remains the single type family. The animated dialogue motif is the sole decorative focal point; the asymmetric workspace and native theme control are retained. Underlined application names provide an explicit link affordance without routine arrows. Hover effects on application links are restricted to fine-pointer devices; keyboard focus and pressed states remain independent. Report and supporting text are slightly larger; narrow-screen report status space is reserved through 420px to accommodate wrapping. No new copy, script, font or dependency is introduced. Source: https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md

## Mobile UI review

Applied relevant mobile-app-ui-design principles from https://github.com/ceorkm/mobile-app-ui-design/blob/main/SKILL.md (inspected blob 2e3c52fd15a7e3756ba55560accebd59e751138c). Compact layouts use three font sizes (14, 16, 24px), two existing font weights, 4px/8px spacing increments and larger native touch targets (48px controls, 88px launcher rows). Safe-area padding accommodates notches and home indicators in standalone and browser views. The theme selector remains a native control; application links and search remain directly accessible. The desktop layout, two mobile destinations and three appearance modes are unchanged. No sticky bottom controls, search history, ornamental motion or framework added; these would not serve this launcher and could introduce privacy or interaction costs.
