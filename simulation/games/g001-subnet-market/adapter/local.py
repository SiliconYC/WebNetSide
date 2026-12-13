"""Optional local-only build with a hash-pinned M1 package and local Pyodide."""
from pathlib import Path
from dataclasses import asdict
import hashlib
import json
import shutil
import sys
import subprocess

ROOT = Path(__file__).resolve().parents[4]
GAME = Path(__file__).resolve().parents[1]


def make(source, runtime, output):
    hashes = json.loads((GAME / "adapter/m1-hashes.json").read_text())
    for module, sha in hashes.items():
        body = (source / module).read_bytes().replace(b"\r\n", b"\n")
        if hashlib.sha256(body).hexdigest() != sha:
            raise ValueError("Source mismatch: " + module)
    if json.loads((runtime / "package.json").read_text())["version"] != "0.26.4":
        raise ValueError("Expected pyodide@0.26.4")
    sys.path.insert(0, str(source.resolve()))
    from run_experiment import scenarios, audit_self_tests
    if sum(audit_self_tests().values()) != 27:
        raise ValueError("Unexpected reference checks")
    subprocess.run([sys.executable, str(ROOT / "simulation/site/build.py"), output], check=True)
    dest = output / "games" / GAME.name
    for module in hashes:
        if module != "run_experiment.py":
            shutil.copyfile(source / module, dest / module)
    shutil.copyfile(GAME / "adapter/session.py", dest / "session.py")
    for asset in ("business.js", "business.css", "worker.js"):
        shutil.copyfile(GAME / "ui" / asset, dest / asset)
    for asset in ("pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"):
        shutil.copyfile(runtime / asset, dest / asset)
    configs = {c.name: asdict(c) for c in scenarios(800)}
    (dest / "scenarios.json").write_text(json.dumps(configs))
    index = dest / "index.html"
    index.write_text(index.read_text(encoding="utf8").replace("</head>",
        '<link rel="stylesheet" href="business.css"><script defer src="business.js"></script></head>'), encoding="utf8")
    (output / "release.json").unlink()
    (output / "private-build.json").write_text(json.dumps(dict(m1=hashes, runtime="0.26.4",
        files={p.relative_to(output).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
               for p in output.rglob("*") if p.is_file()}), indent=2))


if __name__ == "__main__":
    make(*map(Path, sys.argv[1:]))
