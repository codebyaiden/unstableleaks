# Interface audit — v2.0.41

Scope: source-level audit of home, leaks, predictions, uploads, episode index and dossiers, wiki directory and profiles, search, saved/settings, and shared controls. Live site could not be loaded by the web reader. Existing browser tests cover four viewport sizes; this change extends them. No claim of full visual QA or lore verification.

## Changes
- Header: sticky transparent mobile header, centered smaller wordmark after scrolling, top search fades out with a menu fallback. Constant header footprint and threshold hysteresis avoid layout jumps. Profile tabs and anchor scrolling account for the header.
- Bottom navigation: inset dock with safe-area clearance, restrained moving active surface and small active accent; four primary links plus More retained. Reselecting the same route scrolls to the top without creating history entries. More remains accessible and closes with Escape.
- Episode cards: small source creator avatars, readable three-line mobile titles without empty reserved space, compact metadata separators.
- Filters: useful monochrome option glyphs, creator photos retained, long selection labels truncate cleanly; only chevron rotates.
- Wiki: preserved existing banned-status icon and styling; added contextual links in History biographies.
- Preserve existing 16px search input (already avoids iOS zoom), valley artwork, all hero phrases/glyphs, research records, spoiler behavior, canonical URLs, statistics and example labels.

## Next visual QA
- Check real iOS Safari address-bar and keyboard behavior, notch and landscape safe areas, dock contrast on thumbnails, long names, and rapid route changes.
- Check image coverage and broken external images, all profile tabs and episode research disclosures, and mobile filter density. Verify predictions remain labeled local-only and upload estimates are not portrayed as announcements. Do not introduce new icon packs or overhaul data as part of polish.

## Follow-up v2.0.43
Refined dock, header scroll motion, route entry, uncertainty badges and redundant section-link arrows per owner feedback. Test real Safari translucency and notch motion; automated checks are not a substitute for visual inspection.

## Performance pass v2.0.45
Avoid repeated header style writes after scroll progress settles; only update changed typewriter text, observe the headline itself rather than the entire hero, reuse one compact view formatter, and read episode filter controls once per filtering pass. Removed moving SVG drop-shadow filter. Native dock blur is bounded to one small surface, with static highlights and solid fallback. No runtime dependencies added. Browser tests validate geometry and timing, but physical-device FPS, energy use and glass appearance still require measurement; no performance percentage claimed.

## v2.0.46 polish
Adjusted headline cadence and copy, non-layout-affecting caret, reduced dock dimensions and blur, improved mobile hero/button spacing. No new runtime dependencies. Real iPhone appearance remains unverified.

## v2.0.47
Owner's Safari screenshot showed the glass filling the cutout. Replaced layered masks with one clipped backdrop, deeper curved notch and raised, restrained selection. Browser tests now check actual notch hit geometry in addition to marker alignment. Physical Safari appearance remains to be verified.
