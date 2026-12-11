# hebrew-blessings

Hebrew blessings for daily reading practice: a searchable page for Shabbat, Havdalah, meals, waking and bedtime, life moments and Hanukkah. Every Hebrew word is tappable for its meaning, parts and root.

Live page: https://claude.ai/artifact/36hRXZgg9V1TUC3XKH3B5i (Claude artifact `10fde85c-0389-4697-9efb-7e00c47d5089`)

## Layout

- `src/lex.js`: word notes, one entry per word form (shaped like Coco's AI Dictionary answer)
- `src/data.js`: blessings (`B`), occasions in the order they're said (`O`), and the food finder list (`FOODS`)
- `src/app.js`: search, "right now" suggestions, occasion pages, word popover, routing
- `src/style.css`: styles
- `src/build.py`: builds `index.html`, the single self-contained page that gets published

Run `python3 src/build.py` after any change, then republish `index.html` to the artifact.

## Text

Ashkenazi wording, checked line by line against Sefaria's Siddur Ashkenaz (Dec 2026). Known, deliberate variants: Hanerot Halalu uses אָנוּ (not שֶׁאָנוּ); Kiddush includes וְרַבָּנָן; the traveler's prayer includes וְתִשְׁלַח בְּרָכָה… and וְתִשְׁמַע קוֹל תַּחֲנוּנֵינוּ. Word notes were written by Claude and are worth a check by someone who reads Hebrew.

## Not yet

Recordings; V'ahavta; the rest of Birkat Hamazon; Al hamichya; Saturday-morning Kiddush; Havdalah's opening verses; Ma'oz Tzur verses 2–6.
