#!/usr/bin/env python3
"""Builds public/index.html (the client-only version of the hub) from the hub's HTML.
Usage: python3 make-client-page.py hub.html "Page title"
Re-run this and re-upload public/index.html whenever the hub's layout/features change
(data changes don't need it: they flow through Notion via Publish update)."""
import re, sys
src, title = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else 'Project Hub')
h = open(src, encoding='utf8').read()
h = re.sub(r'<script id="seed" type="application/json">.*?</script>', '<script id="seed" type="application/json">null</script>', h, flags=re.S)
h = re.sub(r'<title>.*?</title>', '<title>' + title.replace('&', '&amp;') + '</title>', h, count=1, flags=re.S)
if '<script>window.__CLIENT_ONLY__=1</script>' not in h:
    h = h.replace('</head>', '<script>window.__CLIENT_ONLY__=1</script>\n</head>', 1)
open('public/index.html', 'w', encoding='utf8').write(h)
print('Wrote public/index.html', len(h), 'bytes')
