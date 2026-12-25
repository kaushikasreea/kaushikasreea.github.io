"""Read-only checks for a clean checkout. Run with Python 3.9+."""
import argparse
import re
import sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://kaushikasreea.github.io/"
PROFILE = "https://www.linkedin.com/in/kaushikasreea/"
SECTIONS = "overview about expertise projects endorsements certifications education highlights contact"


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.tags = []
        self.feed(text)
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def select(self, tag=None, cls=None, attr=None):
        return [a for t, a in self.tags if (tag is None or tag == t)
                and (not cls or cls in a.get("class", "").split())
                and (not attr or attr in a)]


def require(ok, message):
    if not ok:
        raise ValueError(message)


def check_local():
    source = (ROOT / "index.html").read_text(encoding="utf-8")
    page = Page(source)
    ids = Counter(a["id"] for a in page.select(attr="id"))
    require(all(n == 1 for n in ids.values()), "Duplicate HTML/SVG ID")
    require([a.get("id") for a in page.select("section")] == SECTIONS.split(),
            "Review section order and navigation")
    require((ROOT / ".nojekyll").is_file(), "Missing .nojekyll")
    require([a.get("data-theme") for a in page.select("html")] == ["corporate-hybrid"],
            "Check default theme")
    choices = page.select(attr="data-choice")
    require(Counter(a["data-choice"] for a in choices) ==
            Counter("hybrid midnight corporate-hybrid corporate-dark".split()), "Check theme list")
    require([a["data-choice"] for a in choices if a.get("aria-checked") == "true"]
            == ["corporate-hybrid"], "Initial theme selection")
    canonical = [a["href"] for a in page.select("link") if a.get("rel") == "canonical"]
    meta = {a["property"]: a["content"] for a in page.select("meta", attr="property")}
    require(canonical == [ORIGIN] and meta["og:url"] == ORIGIN, "Canonical or social URL")
    require(meta["og:image"].startswith(ORIGIN + "assets/"), "Social preview origin")

    files = {"index.html"}
    assets = {p.relative_to(ROOT).as_posix() for p in (ROOT / "assets").rglob("*") if p.is_file()}

    def reference(value):
        if value.startswith("#"):
            require(value[1:] in ids, "Missing fragment " + value)
            return
        if value.startswith(ORIGIN):
            value = value[len(ORIGIN):] or "index.html"
        url = urlsplit(value)
        if url.scheme in ("https", "mailto", "data"):
            return
        require(not url.scheme and not url.netloc, "Review external resource scheme")
        name = unquote(url.path).lstrip("/")
        path = ROOT / name
        require(name and ROOT in path.resolve().parents and path.is_file(), "Missing " + name)
        files.add(name)

    reference(meta["og:image"])
    for tag, a in page.tags:
        for key in ("href", "src", "data-src", "xlink:href"):
            if a.get(key):
                reference(a[key])
                if tag in ("image", "img", "script", "link") and a.get("rel") != "canonical":
                    require(not urlsplit(a[key]).netloc, "Check remote dependency in " + tag)
        for key in ("aria-controls", "aria-labelledby", "aria-describedby"):
            for target in a.get(key, "").split():
                reference("#" + target)

    text = source
    for name in sorted(files):
        if name.endswith((".css", ".js")):
            text += "\n" + (ROOT / name).read_text(encoding="utf-8")
    for target in re.findall(r"""url\(\s*["']?([^"')\s]+)["']?\s*\)""", text):
        reference(target)
    for target in re.findall(r"""['"](assets/[^'"]+)['"]""", text):
        reference(target)
    unused = sorted(a for a in assets - files if not a.endswith("-LICENSE.txt"))
    require(not unused, "Review unused public assets " + repr(unused))
    for family in ("manrope", "dm-sans", "dm-mono"):
        require("assets/fonts/" + family + "-LICENSE.txt" in assets, "Missing license " + family)

    links = [a["href"] for a in page.select("a", attr="href")]
    require(not page.select(attr="download") and not list(ROOT.rglob("*.pdf")),
            "Keep the résumé private")
    require(not re.search(r"\.pdf\b|\btel:|\bsms:|\b\d+\s+(?:global )?(?:clients|projects)\b",
                          source, re.I), "Review public contact information and project metrics")
    contact = page.select("a", cls="primary")
    addresses = [a["href"] for a in contact if a["href"].startswith("mailto:")]
    requests = [a["href"] for a in page.select("a", cls="resume-request")]
    require(len(addresses) == 1 and len(requests) == 2 and len(set(requests)) == 1 and
            requests[0].startswith(addresses[0] + "?subject=Resume%20request"),
            "Check email and résumé requests")
    require("https://github.com/kaushikasreea" in links, "GitHub profile missing")
    require(links.count(PROFILE) == 2, "Check both LinkedIn buttons")
    posts = [a for a in links if a.startswith("https://www.linkedin.com/feed/update/urn:li:activity:")]
    require(len(set(posts)) == len(posts) == 6, "Review post targets")
    refs = page.select("a", cls="rec-source")
    require(len(refs) == len(page.select(cls="quote")) == 6 and
            all(a["href"].startswith(PROFILE + "details/recommendations/") for a in refs),
            "Review endorsement attributions")
    require([a["data-slide"] for a in page.select(attr="data-slide")] ==
            [str(i) for i in range(len(refs))], "Review endorsement navigation")
    require(not page.select(attr="data-photo") and not page.select("dialog"),
            "Review photo controls")
    require([a["src"] for a in page.select("img", cls="milestone-art")] ==
            ["assets/exchange.svg", "assets/signoff.svg"], "Review milestone illustrations")
    require(len(page.select(cls="paper")) == len(page.select("a", cls="post-link")) == 3,
            "Check the three Technical perspectives cards and links")
    topics = "registers power safety coverage interfaces training internship".split()
    require([a["id"] for a in page.select("details", cls="assignment")] == topics and
            len(page.select("article", cls="project")) == len(topics), "Review public topic links")
    require(not page.select(cls="client") and not page.select(cls="client-list"),
            "Review public attribution")
    print("Local checks passed. %d files in assets/." % len(assets), flush=True)
    return sorted(files | assets)


def check_live(name):
    url = ORIGIN if name == "index.html" else ORIGIN + quote(name)
    local = (ROOT / name).read_bytes()
    try:
        with urlopen(url, timeout=25) as response:
            if response.url != url or response.status != 200:
                return name + " returned an unexpected URL or status"
            if response.read(len(local) + 1) != local:
                return name + " differs from this checkout"
    except OSError as error:
        return name + " " + str(error)
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true", help="compare the public deployment with local files")
    args = parser.parse_args()
    try:
        names = check_local()
        if args.live:
            with ThreadPoolExecutor(max_workers=4) as pool:
                errors = list(filter(None, pool.map(check_live, names)))
            require(not errors, "\n".join(errors))
            print("Live comparison passed for %d files." % len(names))
    except (ValueError, KeyError, OSError) as error:
        print("Check failed:", error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
