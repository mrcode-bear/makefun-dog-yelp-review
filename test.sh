#!/bin/sh
# Gate test: dog Yelp review, one line, at most 199 characters.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
text = open("/output/entry.txt", encoding="utf-8").read().strip()
assert text, "entry is empty"
assert "\n" not in text, "entry must be one line"
assert len(text) <= 199, f"entry is {len(text)} chars, limit 199"
assert "★" in text, "entry should carry a star rating"
print(f"PASS dog-yelp gate ({len(text)}/199 chars)")
PY
