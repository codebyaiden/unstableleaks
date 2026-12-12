# Wiki import contract — v2.0.15
Use one canonical entry per entity (stable slug), and one episode per YouTube ID. Preserve existing IDs and routes. Reference other entries rather than duplicating summaries.
- description: brief introduction; biography: distinct narrative; history: [{title,summary,season,arc,date,episodeId,source}] in chronological order. Avoid repeating prose.
- relationships: [{targetId,name,type,state,detail,episodeId,source}]. Use stable slug where known. Preserve distinct historical states, remove identical records. Legacy allies/enemies are supported; populate complete structured relationships before migrating.
- affiliations: legacy strings or [{targetId,name,state,detail,source}]. Do not infer current membership.
- equipment: [{targetId,name,type,state,detail,source,image}]. Do not duplicate existing signature items.
- relatedIds: canonical entry slugs.
- portrait and gallery: {src,alt,source,rights,caption?}. Only approved local assets with documented permission/license. Do not invent or mark unverified assets approved.
- kind: Character, Faction, Location, Storyline, Item, Artifact or documented category.
- Preserve source, verifiedAt, citations, status and condition distinctions, debutEpisodeId, latestAppearanceId, latestSpecialAppearance, appearanceIds. Creator uploads and documented appearances are separate evidence, combined and deduplicated in the UI. No invented appearances.
- Unknown fields stay absent. Write original source-linked summaries, respect attribution/licensing and access limits. Keep canon and theories separate. Run node --test and verify browser/mobile profiles before release. No changes to unrelated pages or launch indexing.

Chronology: designate one stable `eventId` for each detailed event in its owning Storyline history. Use ordered `episodeIds` for multiple POVs; legacy `episodeId` still works. A hub may link to a chapter without reproducing its plot. An event `date` is an in-story date only when sourced; upload dates stay on episodes. Keep uncertainty explicit (e.g. unlisted/possible retcon), and note which arc plot was used when individual episodes are still awaiting review.

## Evidence queue

Update WIKI-INVENTORY.json in place. Match the exact source URL and retain unresolved names in reconciliation. Main namespace listings do not establish relevance. A redirect requires a verified destination before merging. Log exclusions with a reason, inaccessible surfaces with lastAttempt, and only read sections in inspected. A complete record requires checking tabs, templates, histories, media, references and linked evidence, then reconciling the website. Keep WIKI-MEDIA.json in sync with assets and source links. Neither file belongs in the runtime bundle.

A directoryOnly character has evidence from memberDirectory, a unique category article and no reviewed personal article implied. roster.article is a reading link. roster.group preserves the directory label. Each roster.credits entry references an episodeId, the original season group and listed, new or returning. These are directory claims. Verify individual scenes before assigning appearanceIds, character status or dates. When upgrading a profile, retain its slug and roster, remove directoryOnly and cite primary evidence. Recheck existing story links before adding a second event.

Run node --test and exercise both spoiler modes, narrow layouts, back navigation, directory filters, episode credits and long histories. Keep the gated sync disabled. After the full historical review, compare changed articles, new titles and official episodes every three days, reconcile affected records and test before publication. No schedule has been configured here.

Public account head previews (`accountPreview: {account,source,kind}`) are explicitly separate from approved portraits and historical character skins. Use only documented usernames or sourced matching public accounts; never substitute an actor for a distinct character. The MCHeads endpoint is a remote reference, not a license grant. Allow users to disable it, retain image failure fallbacks, and use external links only for artwork without reuse approval (`imageReference`). Review rights before monetization. The spoiler preference now hides only character status badges and filtering, not narrative content.

Episode `research` can store a user-confirmed transcript report with explicit access disclosure, duration, chapterId, timestamped mentions, unresolved identities and details. It is not a direct visual review or a completed wiki article. Primary YouTube timestamp URLs are valid evidence for these records; never count mentions as physical appearances. Keep canonical chapter events in a linked storyline rather than duplicating them in multiple histories.

Contributor report chapters may be stored directly in `episode.research.chapters` as `{start,end,title,summary}`. Use `research.sourceVideoId` for all report timestamp links, particularly for reuploads; never replace the canonical video ID. Keep existing independently sourced summaries and canon notes intact. Treat report claims as provisional pending review.

Contributor report findings can enrich wiki histories, equipment and affiliations using timestamped YouTube sources. Preserve visible evidence limitations and canonical routes. `additionalSources` links supporting evidence to existing events without duplicating shared chronology. Disputed reupload claims remain disputed.

Optional goals/trivia: [{text,source}]; leadership: [{targetId,state,detail,source}]; trimSets: [{name,color,chest,detail,source}]. Trim illustrations are schematic, not exact textures. Never infer active roles from historical evidence. Current account body previews are not historical skins.

## Contributor archive catalog
The original ZIP is already imported. `node scripts/build-research-catalog.mjs` indexes all 166 reports and 56 source documents, preserving original dossier sections and extracting reported labels separately from confirmed wiki appearances. The automatic research-catalog workflow publishes the generated catalog. New manually reviewed source-derived location profiles use `reportedEpisodeIds`, never inferred `appearanceIds`.
