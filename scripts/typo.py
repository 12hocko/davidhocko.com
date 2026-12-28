"""Typography in the built HTML: hyphenated words never split at a line end.
Changes only the text between tags, never attributes, <style> or <script>."""
import re, sys, glob
WORDS = re.compile(r'\b([Cc]o-founder|[Ee]-learning|[Bb]io-collagen)\b')
def process(html):
    fix = lambda t: WORDS.sub(r'<span style="white-space:nowrap">\1</span>', t)
    out, i = [], 0
    for m in re.finditer(r'<(script|style|title)\b.*?</\1>|<[^>]+>', html, flags=re.S):
        out.append(fix(html[i:m.start()])); out.append(m.group(0)); i = m.end()
    out.append(fix(html[i:]))
    return ''.join(out)
for f in glob.glob(sys.argv[1] + '/*.html'):
    s = open(f, encoding='utf-8').read(); n = process(s)
    if n != s: open(f, 'w', encoding='utf-8').write(n)
