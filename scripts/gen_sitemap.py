"""Regenerate public/sitemap.xml from products.js.

Called automatically by Update LocalTech Website.bat before every build.
Can also be run manually:  python scripts/gen_sitemap.py

- Real paths only (no "#") so Google indexes each page separately.
- URLs end in "/" because GitHub Pages serves each route from a real
  <route>/index.html file (see scripts/make_static_routes.py). Without the
  trailing slash Google would hit a 301 redirect on its way to the page.
- Drafted products are excluded; out-of-stock ones stay (page still exists).
- Blog posts come from src/data/posts.js (drafts excluded). Each post URL
  carries its own <lastmod> from the post's `updated` (or `date`) field
  instead of today, so Google only sees articles as changed when they are.
- Also writes public/page-meta.json (per-page title/description/OG), which
  scripts/make_static_routes.py injects into each route's index.html.
"""
import datetime
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PRODUCTS = os.path.join(ROOT, "src", "data", "products.js")
CATEGORIES = os.path.join(ROOT, "src", "data", "categories.js")
POSTS = os.path.join(ROOT, "src", "data", "posts.js")
OUT = os.path.join(ROOT, "public", "sitemap.xml")
META_OUT = os.path.join(ROOT, "public", "page-meta.json")
BASE = "https://localtechza.co.za"

JS_STR = r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\''


def un_js_str(literal):
    body = literal[1:-1]
    body = re.sub(
        r"\\(.)",
        lambda m: {"n": "\n", "t": "\t", "r": "\r"}.get(m.group(1), m.group(1)),
        body,
    )
    return body


with open(PRODUCTS, "r", encoding="utf-8", newline="") as f:
    text = f.read()

# Walk every product object, string-aware enough to read handle/status.
handles = []
for m in re.finditer(r"\{\s*\n\s*id:\s*(\d+),", text):
    start = m.start()
    depth = 0
    i = start
    in_str = None
    while i < len(text):
        c = text[i]
        if in_str:
            if c == "\\":
                i += 2
                continue
            if c == in_str:
                in_str = None
        elif c in ('"', "'"):
            in_str = c
        elif c in "{[":
            depth += 1
        elif c in "}]":
            depth -= 1
            if depth == 0:
                break
        i += 1
    block = text[start:i + 1]

    handle_m = re.search(r"handle:\s*(" + JS_STR + ")", block)
    status_m = re.search(r'\bstatus:\s*"(live|out|draft)"', block)
    if not handle_m:
        continue
    if status_m and status_m.group(1) == "draft":
        continue  # hidden from the site, so not indexable
    handles.append(un_js_str(handle_m.group(1)))

# Category pages are read straight out of src/data/categories.js, so a category
# Product Lister creates is indexed by Google without editing this script.
def category_pages():
    try:
        with open(CATEGORIES, "r", encoding="utf-8", newline="") as f:
            src = f.read()
    except OSError:
        return []
    return list(dict.fromkeys(re.findall(r'path:\s*"(/[^"]+)"', src)))


# Static pages, in a sensible crawl order (root is handled separately).
static_pages = ["/products/all", "/blog"] + category_pages() + [
    "/services",
    "/bookings",
    "/contact",
    "/about",
    "/returns",
    "/terms",
    "/privacy",
]
static_pages = list(dict.fromkeys(static_pages))

# Blog posts are read from src/data/posts.js, so an article the SEO/AEO
# Employee adds there is indexed without editing this script. Draft posts are
# skipped, exactly like draft products.
def blog_posts():
    try:
        with open(POSTS, "r", encoding="utf-8", newline="") as f:
            src = f.read()
    except OSError:
        return []
    found = []
    for m in re.finditer(r"\{\s*\n\s*slug:\s*", src):
        start = m.start()
        depth = 0
        i = start
        in_str = None
        while i < len(src):
            c = src[i]
            if in_str:
                if c == "\\":
                    i += 2
                    continue
                if c == in_str:
                    in_str = None
            elif c in ('"', "'"):
                in_str = c
            elif c in "{[":
                depth += 1
            elif c in "}]":
                depth -= 1
                if depth == 0:
                    break
            i += 1
        block = src[start:i + 1]

        slug_m = re.search(r"slug:\s*(" + JS_STR + ")", block)
        if not slug_m:
            continue
        if re.search(r"\bdraft:\s*true\b", block):
            continue  # not published, so not indexable

        date_m = re.search(r'date:\s*"(\d{4}-\d{2}-\d{2})"', block)
        upd_m = re.search(r'updated:\s*"(\d{4}-\d{2}-\d{2})"', block)
        title_m = re.search(r"title:\s*(" + JS_STR + ")", block)
        exc_m = re.search(r"excerpt:\s*(" + JS_STR + ")", block)
        img_m = re.search(r"image:\s*(" + JS_STR + ")", block)

        slug = un_js_str(slug_m.group(1))
        found.append({
            "slug": slug,
            "lastmod": (upd_m or date_m).group(1) if (upd_m or date_m) else today,
            "title": un_js_str(title_m.group(1)) if title_m else slug,
            "excerpt": un_js_str(exc_m.group(1)) if exc_m else "",
            "image": un_js_str(img_m.group(1)) if img_m else "",
        })
    return found


today = datetime.date.today().isoformat()

posts = blog_posts()

# Every URL is a (path, lastmod) pair: static and product pages stamp the
# build date; each article stamps the date it was last edited.
pages = [("/", today)] + [(p + "/", today) for p in static_pages]
pages += [("/products/" + h + "/", today) for h in handles]
pages += [("/blog/" + p["slug"] + "/", p["lastmod"]) for p in posts]

parts = [
    "<?xml version='1.0' encoding='UTF-8'?>\n"
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
]
for path, lastmod in pages:
    parts.append(
        "  <url>\n"
        f"    <loc>{BASE}{path}</loc>\n"
        f"    <lastmod>{lastmod}</lastmod>\n"
        "  </url>\n\n"
    )
parts.append("</urlset>\n")

with open(OUT, "w", encoding="utf-8", newline="") as f:
    f.write("".join(parts))

# Per-page <title>/description/OG for make_static_routes.py to inject into
# each route's index.html. Only pages with something to say are listed —
# everything else keeps the shell's defaults.
page_meta = {
    "blog": {
        "title": "Blog | LocalTech",
        "description":
            "Buying advice, repairs and maintenance tips from the LocalTech "
            "workshop in Waterfall, KwaZulu-Natal.",
        "url": BASE + "/blog/",
    }
}
for p in posts:
    page_meta["blog/" + p["slug"]] = {
        "title": p["title"] + " | LocalTech",
        "description": p["excerpt"],
        "url": BASE + "/blog/" + p["slug"] + "/",
        "type": "article",
        **({"image": p["image"]} if p["image"] else {}),
    }
with open(META_OUT, "w", encoding="utf-8", newline="") as f:
    json.dump(page_meta, f, ensure_ascii=False, indent=2)

print(f"wrote {OUT}")
print(f"wrote {META_OUT} ({len(page_meta)} pages)")
print(
    f"  {len(pages)} urls ({len(handles)} products, {len(posts)} posts, "
    f"{len(pages) - len(handles) - len(posts)} static)"
)
assert "#" not in "".join(parts), "hash found in sitemap!"
