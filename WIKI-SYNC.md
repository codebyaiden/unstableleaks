# Wiki synchronization — authorization required

This is a metadata-only change detector, separate from Bro's encyclopedia import. It does not overwrite data.js, publish lore, fetch images, or deploy. It is disabled until written authorization is received from Fandom. See https://www.fandom.com/terms-of-use and https://community.fandom.com/wiki/Help:Database_download.

## Permission and initial export
- Request a current-pages XML database dump from a wiki administrator through https://unstable-universe-mc.fandom.com/wiki/Wiki_Staff and https://unstable-universe-mc.fandom.com/wiki/Special:Statistics.
- Ask Fandom for written permission for automated API access, local processing of the text export, and proposed reuse in an independent potentially monetized fan encyclopedia: https://support.fandom.com/hc/en-us/requests/new. Ask for permitted rate, contact/User-Agent and scope; adapt the implementation if their requirements differ.
- Do not treat public availability or wiki-admin approval as platform permission. Image rights are separate.
- Once an authorized XML file is obtained, decompress the .7z locally, then run python3 scripts/wiki-dump.py /path/wiki.xml /path/inventory.jsonl. Add --include-text only if the permission covers processing article text. Keep export files outside the public repository and deployment root. Give the authorized inventory to Bro to classify every page including redirects, templates and categories. The script supports the usual MediaWiki XML page/revision/text structure; no real dump has been obtained or tested.

## Enable after approval only
In GitHub repository Settings > Secrets and variables > Actions > Variables, set WIKI_SYNC_AUTHORIZED to true and WIKI_SYNC_CONTACT to the contact approved by Fandom. Do not store a private email in public files. Run the workflow manually once, then the schedule runs every six hours (subject to GitHub scheduling delays). Set authorization to false to stop.
The API inventory covers namespaces 0 (articles including subpages/redirects) and 14 (categories). Other relevant namespaces must be classified using the initial dump. Baseline + weekly inventory, incremental recentchanges with ten-minute overlap, full scan on logs or stale state. HTTP/API errors stop without bypass. No API text downloads are implemented.

## Review process
Download the wiki-sync-state artifact from the successful workflow. It contains page IDs, titles, revision IDs, redirect flags, cursor and pending changes. Metadata may include spoilers; do not publish it as encyclopedia data. A reviewer researches each changed revision using authorized sources, updates existing canonical entities according to WIKI-IMPORT.md, runs tests and commits reviewed changes to main. A removed source page is a review signal, not an automatic deletion.
After reviewing, add exact acknowledgements to wiki-sync-reviewed.json in the repository root, keyed by page ID, e.g. {"123":{"revisionId":456,"title":"Example page","removed":false}}. For a removal use removed:true. Review acknowledgements do not themselves change lore. The next run removes only exact matching pending revisions. Keep this file small and avoid sensitive notes.
State is stored in workflow artifacts (30-day retention), not in production. If no state remains, the next run rebuilds the inventory and queues unacknowledged entries. No external service or LLM is used. Actual GitHub Actions minutes/storage depend on repository visibility and plan.
