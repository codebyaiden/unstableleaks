#!/usr/bin/env python3
"""Convert an authorized local MediaWiki XML export into a JSONL inventory.
No network access. Write output outside the public website/repository.
"""
import argparse
import json
import os
import xml.etree.ElementTree as ET

def local(tag):
    return tag.rsplit("}", 1)[-1]

def get(element, name, default=""):
    child = next((c for c in element if local(c.tag) == name), None)
    return child.text if child is not None and child.text is not None else default

def convert(source, output, include_text=False):
    count = 0
    context = ET.iterparse(source, events=("start", "end"))
    _, root = next(context)
    for event, page in context:
        if event != "end" or local(page.tag) != "page":
            continue
        revisions = [r for r in page if local(r.tag) == "revision"]
        revision = max(revisions, key=lambda r: (get(r, "timestamp"), int(get(r, "id", "0"))), default=None)
        if revision is None:
            raise ValueError("Page without revision: " + get(page, "title"))
        redirect = next((c for c in page if local(c.tag) == "redirect"), None)
        record = {"pageId": int(get(page, "id")), "title": get(page, "title"),
                  "namespace": int(get(page, "ns", "0")), "revisionId": int(get(revision, "id")),
                  "timestamp": get(revision, "timestamp"), "redirect": redirect is not None}
        if redirect is not None:
            record["redirectTarget"] = redirect.attrib.get("title")
        if include_text:
            record["wikitext"] = get(revision, "text")
        output.write(json.dumps(record, ensure_ascii=False) + "\n")
        count += 1
        root.clear()
    return count

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("xml")
    p.add_argument("output")
    p.add_argument("--include-text", action="store_true", help="Only when permission covers local content processing")
    args = p.parse_args()
    if os.path.exists(args.output):
        p.error("Refusing to overwrite existing output")
    tmp = args.output + ".partial"
    with open(args.xml, "rb") as source, open(tmp, "x", encoding="utf-8") as output:
        total = convert(source, output, args.include_text)
    os.replace(tmp, args.output)
    print(f"{total} pages exported to local JSONL")
