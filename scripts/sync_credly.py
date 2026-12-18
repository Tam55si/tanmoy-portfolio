#!/usr/bin/env python3
"""Fetch public, accepted badges from the Credly profile into credentials.json.

Credly's public badges.json feed is an undocumented public endpoint. Keep this
sync small and tolerant of missing optional fields; the portfolio remains usable
when Credly changes or the feed is temporarily unavailable.
"""
import json
import os
import urllib.request
from datetime import datetime, timezone

USERNAME = "tanmoy-si"
ENDPOINT = f"https://www.credly.com/users/{USERNAME}/badges.json"
OUTPUT = "credentials.json"


def main():
    request = urllib.request.Request(
        ENDPOINT,
        headers={"User-Agent": "Mozilla/5.0 (compatible; TanmoyPortfolioCredentialSync/1.0)", "Accept": "application/json"},
    )
    with urllib.request.urlopen(request, timeout=20) as response:
        payload = json.load(response)

    badges = []
    for item in payload.get("data", []):
        if item.get("public") is False or item.get("state") != "accepted":
            continue
        template = item.get("badge_template") or {}
        badge_id = item.get("id")
        name = template.get("name") or item.get("name")
        if not badge_id or not name:
            continue
        entities = ((item.get("issuer") or {}).get("entities") or [])
        issuers = []
        for entity in entities:
            issuer_name = ((entity.get("entity") or {}).get("name"))
            if issuer_name and issuer_name not in issuers:
                issuers.append(issuer_name)
        image = item.get("image_url") or template.get("image_url") or ""
        if isinstance(image, dict):
            image = image.get("url") or ""
        issued = item.get("issued_at_date") or item.get("issued_at") or ""
        badges.append({
            "id": badge_id,
            "name": name,
            "issuer": " / ".join(issuers) or "Credly issuer",
            "issued": str(issued),
            "image": image if isinstance(image, str) else "",
            "url": f"https://www.credly.com/badges/{badge_id}/public_url",
        })

    badges.sort(key=lambda badge: badge["issued"], reverse=True)
    output = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "source": f"https://www.credly.com/users/{USERNAME}",
        "badges": badges,
    }
    with open(OUTPUT, "w", encoding="utf-8") as handle:
        json.dump(output, handle, ensure_ascii=False, indent=2)
        handle.write("\n")
    print(f"Wrote {len(badges)} public, accepted Credly badges to {OUTPUT}")


if __name__ == "__main__":
    main()
