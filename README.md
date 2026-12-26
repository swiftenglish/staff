# Swift Staff Portal

Static, mobile-first application launcher for Swift English School. Deployment target: `https://swiftenglish.github.io/staff/`.

## Deployment

1. In repository Settings → Pages, select **Deploy from a branch**, `main`, `/(root)`, then Save.
2. Check the Pages build and open the site on a phone. Confirm three application links on mobile and four on desktop, installation and the report sign-in flow.

No framework, build command, credentials, API key, service worker or backend is needed. The PWA manifest provides install metadata; installation depends on browser support and HTTPS. There is no deliberate offline caching or personal data collection. App links navigate normally, so separate apps may open in a browser rather than remain in the standalone portal window. No single sign-on is implemented.

## Link and access policy

Teacher-facing destinations were selected from the existing public `timetable`, `reports-v3`, `resources`, and `classroom` repositories. Mobile layouts show Timetable, Progress reports and Swift Books; desktop layouts also show Classroom Whiteboard. Swift Books opens the current PIN-gated resource library, not the retired legacy interface. The administration notice has been removed. The layout switches at 767 CSS pixels or on touch-first screens up to 1024 CSS pixels. Application cards show their names and icons. Progress reports displays the default report date from the public reports page when available. GitHub Pages builds for the linked apps were verified successful on 10 December 2026; independent direct HTTP access could not be verified in the session. `reports-v3` is the current report app, not the legacy `reports` repository. Private repository URLs and administrative links are deliberately excluded until role-based access and intended audience have been confirmed. A public static launcher is not an authentication boundary. Do not place staff/student information, secrets or restricted content in it.

## Maintenance

Change application links in `index.html`. Update the default report date only in `reports-v3/index.html` (the `input#date[type=date]` value). The portal reads that public same-origin HTML with credentials omitted, using an inert template, with a five-second request deadline. It shows a checking state and a plain-language fallback directing staff to Reports if the source cannot be read or is invalid. The fallback also works without JavaScript. The report date is not a submission deadline. The header uses the official Swift English School logo from the existing reports app, matching the supplied school logo. The favicon and 180, 192 and 512 px app icons retain the supplied navy square logo. The header uses the existing 512 px navy logo in both appearances, with surplus outer background cropped by CSS. The reports app's public date input is the source of truth; no changes to authentication or other existing app functionality are needed.

Teaching applications lead the homepage in both visual and keyboard order. Google web search sits below them and spans the available content width on desktop and mobile, and displays its confidentiality guidance next to the input. Installation remains secondary. Search terms are trimmed before submission, and whitespace-only terms are rejected. Search terms are sent to Google only on submission; the portal does not collect or store them. Results open in a separate browsing context, subject to browser behaviour. Staff should not search for confidential student information.

## Design assets

Montserrat is self-hosted as two Latin WOFF2 files (400 and 600), with system-font fallback and font-display: swap. Source: Fontsource font-files, commit `5e05ecd594775567f5a3e01556b69fcbb912baa2`, `fonts/google/montserrat/`. The SIL Open Font License is included at `fonts/LICENSE.txt`. No external font requests are required.

## Resilience

The teaching application links remain native anchors. The date request never blocks navigation, sends no credentials, and cannot overwrite the fallback after a timeout. Search remains a native Google GET form with UTF-8 text and automatic input direction; JavaScript trims leading/trailing whitespace only. The installation instructions distinguish embedded iOS browsers from Safari and do not assume every browser supports installation. Cross-application return navigation is intentionally unchanged pending device testing.

## Appearance and layout

Version B uses a Material 3 Expressive-inspired visual system: a compact toolbar, shaped tonal masthead and two-column teaching-app grid, with distinct blue, violet, warm amber and green launcher surfaces. Compact and touch-first screens show Timetable, Progress reports and Swift Books. Classroom Whiteboard remains desktop-only. The official logo, self-hosted Montserrat and Light, Dark and System preferences remain unchanged. Theme choices apply only to this portal.

The static abstract masthead artwork scales down on compact screens. Optional interaction transitions are enabled only when reduced motion is not requested. The light/dark palette switches without colour interpolation; the header and logo remain navy. Native keyboard focus, 48px controls and safe-area padding are retained. The official logo and existing application destinations are unchanged. No new accounts, trackers or dependencies are added.

## Performance

The theme bootstrap is inline in the HTML head; the 600-weight font is preloaded. Keep `theme.js` for older cached HTML. The report-date fetch waits for the page load event or at most 800ms, then uses its five-second request deadline, omitted credentials and existing same-origin source of truth. No service worker, analytics or new dependencies are added.

See DESIGN.md for the current interface system. The previous visual revisions remain available in Git history.

Browser theme-colour metadata is navy in both appearances, including without JavaScript. The manifest's static branded launch colour and app icons are unchanged. Version B's compact toolbar and masthead are shorter; the native theme selector remains at least 48px and the dark Reports surface uses a more muted violet. No application, search or installation logic changes.

The dark header and theme selector use #1e285b, the existing navy logo asset's background colour, also reflected in theme-colour metadata. Dark logo cropping is relaxed and its container is square-cornered so the wordmark blends into the header. The navy header is now shared by light and dark modes.

The appearance control uses a mode-specific SVG icon and compact native select, with an accessible Theme label. The Progress reports row reserves its minimum height rather than adding blank space beneath the date, allowing the title and date to centre together. All previous links, colour preferences, status-bar metadata, and report/search/install behaviours remain intact.

Desktop density refinement: smaller masthead and artwork, horizontally aligned launcher content, and compact unboxed installation utility with the existing install button and browser-specific instructions. All changes are scoped to desktop layouts; compact/touch-first styles, theme palettes and application behaviour are unchanged.

See MOTION.md for Swift Motion Design System v1.1 and the Staff Portal's first implementation. No motion library or new runtime dependency is used.

See DESIGN-SYSTEM.md for Swift Design System v2.0. The portal implements the local spacing, type, geometry and target-size tokens; other apps adopt the standard independently. No shared runtime stylesheet or new dependency is required.

## Mobile workspace refresh
The compact portal uses a navy masthead, two-column Timetable/Swift Books launchers, a full-width Progress reports launcher, and a fixed four-link shortcut bar. The official navy logo and header are used in both appearances. No authentication or personal data is added. Existing links, desktop-only classroom visibility, report-date fetching, search and installation remain unchanged. Browser/device validation is still required.

## Mobile density polish
Compact native appearance picker, unified navy, abstract brand-inspired artwork, shorter launcher surfaces, quieter search and hash-based shortcut selection. Report date and all existing routes remain unchanged. Device QA pending.

## Regression tests (development only)

The GitHub Actions browser QA workflow runs the checked-out portal in Chromium using Python Playwright, without accessing live Swift applications. Fixtures supply synthetic report dates and intercept Google search. No runtime dependency, production data or credentials are required.

```sh
python -m pip install playwright==1.57.0
python -m playwright install --with-deps chromium
python -m unittest discover -s tests -p 'test_*.py' -v
```

Set CHROMIUM_PATH to an installed Chromium executable if needed. Review the Actions job output before merging. Browser tests do not establish iOS installation support or live-site availability. Broad CSS consolidation is deliberately deferred until the regression suite has a verified passing baseline.
