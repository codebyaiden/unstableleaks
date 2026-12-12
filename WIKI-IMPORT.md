# Wiki import contract — v2.0.8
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
