"""Give every sitemap URL a real index.html so GitHub Pages returns HTTP 200.

GitHub Pages has no URL rewriting. Its 404.html trick works in a browser but
the server still sends a 404 status, which Google refuses to index. Copying
the built SPA shell into <route>/index.html fixes the status code; React
Router still renders the right page, and trailing slashes match its routes.

Called automatically by Update LocalTech Website.bat after npm run build.
Run manually with:  python scripts/make_static_routes.py

Also injects per-page <title>, meta description and Open Graph tags from
public/page-meta.json (written by scripts/gen_sitemap.py) so the blog's
static pages do not all share the SPA shell's one title.
"""
import html
import json
import os
import re
import shutil
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / "build"
SITEMAP = ROOT / "public" / "sitemap.xml"
META = ROOT / "public" / "page-meta.json"
MANIFEST = ROOT / "generated-routes.txt"
BASE = "https://localtechza.co.za"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"

# Real app routes that must stay out of Google's index (functional pages such
# as the cart). They still get a real index.html so GitHub Pages answers with
# HTTP 200 instead of 404, but they carry a noindex tag and are deliberately
# absent from sitemap.xml.
EXTRA_ROUTES = ["cart"]

index_file = BUILD / "index.html"
if not index_file.exists():
    raise SystemExit("build/index.html not found — run npm run build first")

shell = index_file.read_text(encoding="utf-8")

# Optional per-page metadata (title/description/OG) written by gen_sitemap.py
# for the pages that have their own — blog index and blog articles today.
page_meta = {}
if META.exists():
    try:
        page_meta = json.loads(META.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        print(f"warning: could not read {META.name}: {exc}")


def esc(value):
    return html.escape(str(value), quote=True)


def inject_page_meta(page, rel, url):
    """Swap the shell's one <title>/description for this page's own, and add
    Open Graph tags so shared links preview properly. Pages absent from
    page-meta.json keep the shell defaults untouched."""
    meta = page_meta.get(rel)
    if not meta:
        return page

    if meta.get("title"):
        page = re.sub(
            r"<title>.*?</title>",
            lambda _: f"<title>{esc(meta['title'])}</title>",
            page,
            count=1,
            flags=re.S,
        )
    if meta.get("description"):
        replacement = (
            f'<meta name="description" content="{esc(meta["description"])}" />'
        )
        page, count = re.subn(
            r'<meta\s+name="description"\s+content="[^"]*"\s*/>',
            lambda _: replacement,
            page,
            count=1,
            flags=re.S,
        )
        if count == 0:  # shell had no description tag — add one
            page = page.replace("</head>", "    " + replacement + "\n  </head>", 1)

    og_tags = []
    if meta.get("title"):
        og_tags.append(f'<meta property="og:title" content="{esc(meta["title"])}" />')
    if meta.get("description"):
        og_tags.append(
            f'<meta property="og:description" content="{esc(meta["description"])}" />'
        )
    og_tags.append(f'<meta property="og:url" content="{esc(meta.get("url") or url)}" />')
    og_tags.append(
        f'<meta property="og:type" content="{esc(meta.get("type", "website"))}" />'
    )
    if meta.get("image"):
        og_tags.append(f'<meta property="og:image" content="{esc(meta["image"])}" />')
    if meta.get("site_name"):
        og_tags.append(
            f'<meta property="og:site_name" content="{esc(meta["site_name"])}" />'
        )
    # Product pages: price and stock state in the Open Graph product
    # namespace, so link previews and bots know what the item costs and
    # whether it can be bought — no JavaScript needed.
    if meta.get("price"):
        og_tags.append(
            f'<meta property="product:price:amount" content="{esc(meta["price"])}" />'
        )
        og_tags.append(
            '<meta property="product:price:currency" content="ZAR" />'
        )
    if meta.get("availability"):
        og_tags.append(
            f'<meta property="product:availability" content="{esc(meta["availability"])}" />'
        )

    # Static JSON-LD (schema.org Product with price/stock/condition) for
    # crawlers and AI agents that never run JavaScript. The element id is
    # the same one ProductJsonLd.js uses at runtime, so when the React app
    # renders it removes this tag and writes its own — one block for
    # shoppers, one for bots, never two.
    if meta.get("jsonld"):
        payload = json.dumps(meta["jsonld"], ensure_ascii=False)
        jsonld_tag = (
            '<script type="application/ld+json" id="localtech-product-jsonld">'
            + payload
            + "</script>"
        )
        page = page.replace(
            "</head>", "    " + jsonld_tag + "\n  </head>", 1
        )

    page = page.replace("</head>", "    " + "\n    ".join(og_tags) + "\n  </head>", 1)
    return page

# Remove folders generated by an earlier deploy so deleted products do not
# leave live, orphaned pages behind. The manifest keeps this list exact.
if MANIFEST.exists():
    for rel in MANIFEST.read_text(encoding="utf-8").splitlines():
        rel = rel.strip()
        if not rel or rel.startswith("/") or ".." in rel.split("/"):
            continue  # safety: never delete outside the project
        target = ROOT / rel
        if target.is_dir():
            shutil.rmtree(target)

tree = ET.parse(str(SITEMAP))
written = []
for loc in tree.findall(".//" + NS + "loc"):
    url = (loc.text or "").strip()
    if not url.startswith(BASE):
        continue
    rel = url[len(BASE):].strip("/")
    if not rel:
        continue  # the homepage is build/index.html itself

    # A per-page canonical keeps /about/ as the indexed URL even though
    # in-app links use /about. Replace any canonical from the root shell.
    page = re.sub(r'<link rel="canonical"[^>]*>', "", shell)
    canonical = f'<link rel="canonical" href="{BASE}/{rel}/" />'
    page = page.replace("</head>", "    " + canonical + "</head>")
    page = inject_page_meta(page, rel, f"{BASE}/{rel}/")

    dest = BUILD / rel
    try:
        dest.mkdir(parents=True, exist_ok=True)
        (dest / "index.html").write_text(page, encoding="utf-8")
        written.append(rel)
    except OSError as exc:
        print(f"warning: skipped route (path too long or invalid): {rel[:120]}... ({exc})")

# Non-indexable app routes (e.g. /cart/): HTTP 200, no sitemap entry, noindex.
for rel in EXTRA_ROUTES:
    page = re.sub(r'<link rel="canonical"[^>]*>', "", shell)
    page = page.replace(
        "</head>",
        '    <meta name="robots" content="noindex, follow" />\n'
        "</head>",
    )

    dest = BUILD / rel
    try:
        dest.mkdir(parents=True, exist_ok=True)
        (dest / "index.html").write_text(page, encoding="utf-8")
        written.append(rel)
    except OSError as exc:
        print(f"warning: skipped route (path too long or invalid): {rel[:120]}... ({exc})")

MANIFEST.write_text("\n".join(written) + "\n", encoding="utf-8")
print(f"created {len(written)} real route pages in build/")
print(f"  e.g. {written[0] if written else '(none)'}/index.html")
