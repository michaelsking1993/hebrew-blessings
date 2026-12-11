# Builds ../index.html (one self-contained page) from the sources in this folder.
import pathlib
d = pathlib.Path(__file__).parent
css, js = (d/"style.css").read_text(), "\n".join((d/f).read_text() for f in ["lex.js", "data.js", "app.js"])
html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hebrew Blessings</title>
<meta name="claude:search" content="A searchable guide to Hebrew blessings for Shabbat, Havdalah, meals, waking and bedtime, life moments and Hanukkah. Search a moment or a food to find its blessing, then read it in Hebrew with transliteration and English, tapping any word for its meaning and root. Blue and white, like a printed siddur card; also called brachot or a bencher.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=Assistant:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{css}</style>
</head>
<body>
<div id="app"></div>
<footer class="band"><div class="wrap">Prototype. Ashkenazi wording; families' versions differ slightly. Word notes written by Claude: worth a check by someone who reads Hebrew. Customs for which food gets which blessing vary; ask your rabbi when it matters. No recordings yet.</div></footer>
<div class="pop" id="pop" role="dialog" aria-modal="false" aria-label="Word"></div>
<script>
{{
{js}
}}
</script>
</body>
</html>
'''
(d.parent/"index.html").write_text(html)
print("wrote index.html", len(html))
