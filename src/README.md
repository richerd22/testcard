# The Test Card - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    TESTCARD_REPORT=src/content TESTCARD_OUT=. STRICT=1 python3 src/build.py
    TESTCARD_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-cards.json`, `*-patterns.json`, `*-tunes.json`, `*-signoffs.json`) become /cards/, /patterns/, /tunes/ and /signoffs/, each also published as JSON.
The hub's TV lives in `app.js` (one dial, three channels, snow between) and `style.css` (`.tv`). Its card is an original drawing, a moth inside a circle; no broadcaster's card is reproduced.
