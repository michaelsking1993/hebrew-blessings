# Hebrew blessings

- Source of truth is `src/`. `index.html` is generated: edit `src/*`, then run `python3 src/build.py`. Never hand-edit `index.html`.
- It's published as Claude artifact `10fde85c-0389-4697-9efb-7e00c47d5089` (title "Hebrew Blessings"). After a change, republish `index.html` to that artifact rather than creating a new one.
- Every word id used in `src/data.js` lines must exist in `L` in `src/lex.js`; check with a quick node eval before publishing.
- Hebrew is Ashkenazi with full nikud; God's name is written יְיָ. Check new liturgical text against Sefaria's Siddur Ashkenaz before publishing.
- English translations are our own wording, not copied from a published siddur.
- Routes are plain hashes (`#home`, `#shabbat`, `#shabbat-kiddush`); occasion ids must not contain a hyphen. The artifact viewer only passes plain `#name` hashes.
