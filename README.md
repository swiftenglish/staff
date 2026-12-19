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

## Appearance and layout

Apple Workspace uses the existing school logo, self-hosted Montserrat and a restrained cool-toned workspace. Desktop uses a utility rail for appearance and installation, with all three teaching applications in a grouped navigation surface and Google search directly below. Compact and touch-first screens use a single-column layout with Timetable and Progress reports; Classroom Whiteboard is desktop-only. Light, Dark and System appearance options use the same local `swift-staff-theme` preference. The OS scheme is respected without JavaScript. Theme choices apply only to this portal.

The decorative dialogue SVG is authored inline, theme-aware and hidden on compact screens. Its single brief entrance and colour transitions are enabled only when reduced motion is not requested. Native keyboard focus and 48px form controls are retained. The official logo and all application destinations are unchanged. No notices, new accounts, exams, resource links, trackers or dependencies are added.

## Performance

The theme bootstrap is inline in the HTML head; the 600-weight font is preloaded. Keep `theme.js` for older cached HTML. The report-date fetch waits for the page load event or at most 800ms, then uses its five-second request deadline, omitted credentials and existing same-origin source of truth. No service worker, analytics or new dependencies are added.

See DESIGN.md for the current interface system. The previous visual revisions remain available in Git history.
