# UnstableLeaks design system

A restrained, dark, editorial Minecraft fan encyclopedia. Use the existing Geist face for readable interface and body text, and Pixelify Sans sparingly for game-specific item labels and episode numbering. Do not add a typeface merely to satisfy a checklist.

- Neutral near-black background (#101112), opaque surface (#1a1c1e), raised control (#282a2d), readable foreground (#f1f0ee), muted foreground (#afb1ba), warm accent (#e8ad85) for focus and meaningful links only. Creator colors identify creators, not entire glowing panels.
- Use 12px controls, 16px popovers, modestly rounded cards, and pills only where they communicate selection or a switch. No glass, colored edge stripes, decorative grids, spotlight gradients or wide shadows.
- Body and interactive text 15–16px, supporting text 13–14px, readable paragraph measure; clear heading hierarchy and balanced wrapping. Use ordinary sentence case.
- Shared dropdowns retain native select values and events, with a custom opaque popup, checkmarks, keyboard navigation, reduced-motion support and viewport-aware placement. Search, status, cast group and other filters keep their existing semantics.
- The home hero fills the usable viewport above mobile navigation. Restore the owner-approved typewriter headline and original local valley illustration; reserve stable text space, pause offscreen and on hidden tabs, respect reduced motion. Preserve clear actions.
- Reuse the four existing YouTube channel avatars and retain current-account head and neutral fallback behavior. No new artwork approval is implied.
- Motion communicates state: 140–220ms non-elastic transitions; disable nonessential motion when requested.

## Review scope

Reviewed the full 68-item Impeccable slop catalog (https://impeccable.style/slop/) and the existing global CSS and interaction code. Removed the evident ambient background treatments, colored side border, oversized hero caps, tiny labels, animated headline and redundant hero illustration; refreshed menus, search, navigation, filters, tabs, switches, cards and character portraits. Preserved the actual encyclopedia, routes and spoiler policy. Existing meaningful game-item illustrations, thumbnail fallbacks and a thin chronological timeline line are intentionally retained. Browser-only issues (clipping, actual wrapping, focus behavior, contrast in context, layout at all sizes) require browser verification; this document is not a claim that every catalog item has been automatically scanned or passed.

Upload cards: a distinct neutral surface per creator, one prominent unconfirmed forecast, then the latest indexed episode. Historical cadence belongs in an accessible disclosure, collapsed by default; the four-creator grid becomes one column at 760px. Preserve real source dates and avoid presenting estimates as confirmed release dates.

## Editorial dossier layouts (v2.0.24)
Episode pages pair the original thumbnail with a responsive editorial title block and direct watch action. Story chapters avoid self-links; related lore is grouped by entity type. Character identities receive prominent portraits while non-character entries use compact type-specific symbols. Keep unknown media visibly generic rather than inventing or reusing unapproved art. Sources stay attached to the facts they support; incomplete research disclosures and cast-directory records remain accessible without dominating the overview. Profile tabs are a restrained underline navigation, with 50px targets. Existing status-only spoiler policy remains explicit; plot summaries are not spoiler-free. These changes require real-browser visual QA before calling the redesign complete.

Episode reading (v2.0.25): long chapter timelines use native disclosures, first chapter open, actual timestamp links, visible chapter titles and timecodes. Profile appearance facts show original thumbnails with creator/date metadata, respecting the existing thumbnail preference. Documented cast is separate from directory credits; overlapping related entities are not repeated. No lore records were changed.

Archive discovery: episode cards focus on artwork, title, creator, date and available YouTube views; long summaries live in dossiers. Wiki overview previews each category, with paged full results and optional filters. Prediction choices are local-only, with explicit progress and topical links; no fictional community percentages. Preserve contributor evidence in collapsible sections. Popularity ranking uses real view counts only, with missing values sorted after known counts. No new images or data rewrites.

Faction profiles prioritize documented leaders, affiliates, opposition, technology, locations and operations. Locations show associated people and places; items show documented users. Non-character profiles avoid generic placeholder portraits and use a linked, labeled episode thumbnail when available. The contributor archive is read lazily from same-origin JSON, with provisional references kept separate from verified appearances.

Wiki reading uses contextual blue inline links, article-first histories and sourced trim schematics. Non-character directory previews use related episode thumbnails only, never invented portraits. Creator filters reuse official channel avatars, category filters have type icons, and popularity uses real views with unknown values last.

Mobile navigation: sticky translucent-on-scroll top header (brand and search), four core bottom destinations (Home, Leaks, Episodes, Wiki) and More. More opens a thumb-reachable opaque bottom popover with search, uploads, predictions, saved and settings, plus Discord when configured. Desktop retains its navigation. Respect safe areas, keyboard focus, 44px targets and reduced motion. Shared original rounded 24-unit SVG UI glyphs use 2-unit strokes and consistent optical padding, inspired by the supplied Onyx reference; no proprietary icon pack was copied. Keep Minecraft textures, portraits and creator art distinct from UI icons.

Owner-approved homepage identity is a deliberate exception to generic minimalism: preserve the original valley.svg art and lore-focused rotating Know phrases. Do not delete established visuals or animations during unrelated UI cleanups. Restore features selectively, never roll back lore, navigation or statistics.

Homepage messaging prioritizes the encyclopedia and episode archive, not predictions of future releases. Preserve the typewriter, topic colors and local valley artwork; never promise complete independently verified lore merely because all indexed episode dossiers are imported.

Hero typography is invariant between phrases: two reserved rows, one viewport-responsive font size, no per-phrase shrinking. Small original pixel glyphs appear inline before each topic and share its semantic accent. Invisible Mafia uses white invisibility-effect-inspired art; the remaining colors follow each subject. Preserve the background, pause behavior and typewriter.

Hero-specific refinement: Invisible Mafia uses a white and silver pixel humanoid inspired by the invisibility status effect; NULL uses a faceless black Minecraft head and near-black lettering edged in neutral silver. Neither changes the shared UI icon system.

Do not display generic prototype labels on public pages. Keep accurate example-leak disclosures, source limitations and legal-review notices. Protagonist sections consistently use the four canonical POV creators; Jaden_MAN belongs to supporting cast. Hero TNT uses separate readable T-N-T pixel letters.

Mobile navigation refinement: stable 50px header footprint, transparent at top, centered 86%-scale brand and hidden search after scrolling (Search remains in More). Inset safe-area-aware dock with one moving selection surface, no new destination or runtime dependency. See UI-AUDIT.md for scope and remaining verification.

Mobile dock v2.0.43: icon-only rounded pill, accessible labels, moving recessed notch and lifted circular active glyph. Hidden eye replaces lightning for leaks throughout shared UI; homepage primary action Explore leaks, secondary wiki. Header follows scroll progress over 172px with gradual shrinking, centering and translucent blurred backing; no abrupt threshold-based brand movement. Route entry animates the complete new content while chrome remains stable. Neutral grey Not Confirmed labels distinguish uncertainty from example leaks. View all links are plain text, without redundant arrows. Preserve original hero glyphs and lore.

Dock correction v2.0.44: replace independently animated CSS notch and icon lift with one SVG cutout and an actual icon-bearing selection circle. Both follow the same measured position every frame; interruption starts from the current position. Slightly slimmer dock, small raised circle, simpler original rounded Home, Wiki, Leaks and Episodes glyphs shared throughout the site. Test center alignment in Chromium and WebKit, including rapid navigation, More and reduced motion. Preserve all existing content and home animation.

Glass v2.0.45: native CSS backdrop blur/saturation on one bounded dock surface, same SVG notch mask as the existing synchronized marker. No canvas, WebGL, scene cloning, animation library or simulated full optical refraction. Static edge highlights and opaque reduced-transparency/unsupported-browser fallback. Hero timing: 950ms initial hold, 2300ms subsequent holds, 16ms erase, 40ms type; only animate while headline visible. Preserve fixed typography and all existing content.

Homepage polish v2.0.46: leaks-first description and metadata, preserve wiki and rotating lore topics. First hold 1.7s, later holds 1.85s; small blinking caret follows active text without affecting layout and stops offscreen/reduced motion. Mobile dock 48px tall, 36px active marker, max width 354px, lower safe-area placement, lighter bounded glass and synchronized notch. Mobile hero spacing keeps the first content section clear of the resting dock.

Dock v2.0.47: replace the stacked SVG mask and glass layers with a single CSS clip-path silhouette. The actual negative-space notch and raised 36px selection share one position, with an opaque fallback and no continuous renderer. Maintain touch targets, accessible labels and reduced motion. Do not add back independently painted mask layers.
