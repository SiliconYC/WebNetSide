import json
from pathlib import Path
import runpy
import shutil

GAME = Path(__file__).resolve().parents[1]


def assemble(dest):
    evidence = runpy.run_path(str(GAME / "adapter/evidence.py"))["extract"]()
    (dest / "archive.js").write_text("window.archive=" + json.dumps(evidence) + ";\n", encoding="utf8")
    for name in ("index.html", "stage.css", "stage.js", "motion.js"):
        shutil.copyfile(GAME / "ui" / name, dest / name)
    (dest / "assets").mkdir()
    for name in ("sun", "mask", "burn", "sea"):
        shutil.copyfile(GAME / "assets" / (name + ".webp"), dest / "assets" / (name + ".webp"))
