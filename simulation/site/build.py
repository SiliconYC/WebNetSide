"""Assemble a fresh public tree. Only explicit release files are copied."""
import hashlib
import html
import json
import os
from pathlib import Path
import re
import runpy
import shutil
import subprocess
import sys

SITE = Path(__file__).resolve().parent
ROOT = SITE.parents[1]


def write_json(path, obj):
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding="utf8")


def build(out, catalog):
    if out.exists() and any(out.iterdir()):
        raise ValueError("Use a new empty output directory")
    out.mkdir(parents=True, exist_ok=True)
    ids, slugs, features = set(), set(), []
    for item in catalog:
        slug, code = item["slug"], item["game_id"]
        if not re.fullmatch("g[0-9]{3}-[a-z0-9-]+", slug) or slug in slugs or code in ids:
            raise ValueError("Duplicate or invalid game")
        if item["entry"] != f"games/{slug}/" or not slug.startswith(code.lower()+"-"):
            raise ValueError("Invalid entry")
        slugs.add(slug)
        ids.add(code)
        game = SITE.parent / "games" / slug
        dest = out / item["entry"]
        dest.mkdir(parents=True)
        runpy.run_path(str(game / "adapter/release.py"))["assemble"](dest)
        if not (dest / "index.html").is_file() or not (dest / "assets" / item["cover"]).is_file():
            raise ValueError("Incomplete game")
        features.append((SITE / "feature.html").read_text(encoding="utf8").format(
            **{key: html.escape(val) for key, val in item.items()}))
    cover = html.escape(catalog[0]["entry"] + "assets/" + catalog[0]["cover"]) if catalog else ""
    preload = f'<link rel="preload" as="image" href="{cover}" fetchpriority="high">' if cover else ""
    (out / "index.html").write_text((SITE / "index.html").read_text(encoding="utf8")
                                    .replace("<!--COVER-->", preload).replace("<!--CATALOG-->", "".join(features)), encoding="utf8")
    shutil.copyfile(SITE / "hall.css", out / "hall.css")
    (out / ".nojekyll").touch()
    write_json(out / "catalog.json", catalog)
    revision = os.getenv("GITHUB_SHA") or subprocess.check_output(
        ["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    files = {p.relative_to(out).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
             for p in sorted(out.rglob("*")) if p.is_file()}
    write_json(out / "release.json", dict(schema=1, source=revision, sha256=files))


if __name__ == "__main__":
    build(Path(sys.argv[1]), json.loads((SITE / "catalog.json").read_text(encoding="utf8")))
