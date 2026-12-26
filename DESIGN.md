# Material 3 Expressive-inspired — Swift Staff Portal

Mode: Operate. Version B selected by the user. Task-first launchers, not a marketing dashboard.

## Visual system
- Official Swift logo, Montserrat 400/600, navy #162d59 and red #b74b3d.
- Light: #f4f6fb canvas, white toolbar, #dce8fa heading surface. Dark: #111925 canvas, #1e285b toolbar, #233c61 heading surface.
- Desktop: full-width toolbar, bounded content, shaped tonal heading and a two-column teaching-app grid. Timetable and Progress reports occupy the first row; Swift Books and Classroom Whiteboard occupy the second. All links remain native.
- App tones: blue (Timetable), violet (Reports), green (Classroom), and warm amber (Swift Books). Colour distinguishes tools, never conveys status alone; labels and icons remain present.
- Compact: three full-width launcher rows, 48px controls and at least 88px launcher targets, safe-area padding. Classroom remains desktop-only.
- Signature: a single theme-aware open-book illustration (selected option B) with a brief transform/opacity entrance; no entrance or transitions when reduced motion is requested.
- No new navigation, fabricated content, accounts, photography, external dependencies or changes to existing report/search/install logic.

## Version B mobile polish
- Light header retains the original white-background logo. Dark header reuses the already published 512px square navy logo, visually matching the supplied navy wordmark. Only surplus outer background is cropped in the header; the app icon files remain untouched. Both variants occupy the same aspect-ratio box and only the active variant is displayed.
- Browser theme-color metadata follows the resolved appearance (white in light mode, #1e285b in dark mode), with CSS/system metadata fallbacks. Browser and OS support governs actual chrome rendering; the static manifest keeps its branded launch colour.
- Compact header padding is 8px plus safe-area inset, logo width 76px, native selector still at least 48px. Compact heading minimum height is 84px (previously 100px); open-book artwork is 108px wide. Dark Reports panel and icon use quieter violet tones (#373346 and #4b455e), with #eee6f6 text. Existing Google search and application layout remain unchanged.

## Seamless dark branding
- The dark toolbar, logo background and native theme selector share #1e285b, taken directly from the existing 512px PNG logo palette. Dark-mode chrome metadata uses the same value. The dark logo container has no rounding and uses a less tight crop (1.18 scale instead of 1.34); the light logo and white toolbar are unchanged. Other Material surfaces and the installed app icon are unchanged.

## Compact appearance and report alignment
- The native appearance selector uses a 20px sun, moon or monitor icon alongside its selected text, with an accessible visually hidden Theme label. The preference icon represents the selected mode, not the resolved OS colour. The control is 136px wide and at least 48px high; all keyboard, native picker and persistence behaviour is retained.
- The Progress reports title and date are vertically centred as one natural-height text block. The two/three-line date-space reservation is moved to the outer launcher minimum height (100px through 420px, 120px through 300px). Longer text is allowed to expand the row naturally. No palette or branding changes.

## Desktop density refinement
- On non-compact layouts, the masthead minimum height is 152px, with 16px block padding and a 264px open-book illustration. The desktop launchers use horizontally aligned icons, titles and chevrons.
- Desktop installation uses an unboxed utility row with an outlined native installation button and existing instructions. The installed/standalone hiding and browser-specific fallback instructions are unchanged. The compact/touch-first layout retains full-width rows, with Swift Books included.

## Swift motion standards

See MOTION.md for Swift Motion Design System v1.1. The portal uses 100ms press feedback, 160ms search border transitions and a 220ms book entrance. Reduced motion retains static focus and active feedback. The theme palette and brand logo switch together without intermediate colour interpolation. Native controls, navigation, layout and application logic are unchanged.

## Swift Design System v2.0

See DESIGN-SYSTEM.md for the ecosystem standard. Local CSS tokens retain approved sizes and spacing; all desktop launcher icons now use the same 52px rounded-square container (18px radius), matching the existing compact family. Press feedback remains visible with reduced motion and keyboard focus is retained on active launchers and buttons. Portal layout, source colours, native controls and functionality are unchanged.
