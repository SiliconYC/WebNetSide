"""Build the stage and comparison lab from the immutable EXP-001 tables."""
import hashlib
import re
from pathlib import Path

REPORT = "docs/40-experiments/EXP-001-artifact-experiment-report.md"
REV = "53d32085ea3c50b8d559df6d0949776ae8144376"
DIGEST = "d4943fcb23582f1165ee5cad70e7cbca2e9d5bf7a6573581bf2e385de0e4a0bc"


def rows(section):
    for line in section.splitlines():
        if line.startswith("| "):
            yield [c.strip() for c in line.strip("|").split("|")]


def extract():
    report = (Path(__file__).resolve().parents[4] / REPORT).read_text(encoding="utf8")
    if hashlib.sha256(report.encode()).hexdigest() != DIGEST:
        raise ValueError("EXP-001 missing or changed. Review evidence before release.")
    parts = dict(section.split("\n", 1) for section in report.split("\n## ")[1:])
    scenarios = {}
    for name, *config in list(rows(parts["Scenario configuration"]))[1:]:
        section = parts[name]
        metrics = list(rows(section))[1:]
        data = dict(zip(["surplus", "net", "wait", "quality", "ratio"],
                        [row[1:] for row in metrics], strict=True))
        for key, label in {
            "burn": "burn fraction", "wash": "wash-only coalition net",
            "gross": "gross allocated pool / actual external revenue",
            "sales": "funded/settled", "missed": "missing audits",
            "price": "final posted price", "convergence": "converged"
        }.items():
            values = re.findall(re.escape(label) + r" (NA|[\d/.-]+(?: \[.*?\])?)", section)
            if len(values) != 2:
                raise ValueError((name, label))
            data[key] = values
        scenarios[name] = {"config": config, **data}
    count, seeds, size = map(int, re.search(
        r"(\d+) scenarios; (\d+) paired seeds each; (\d+) external", report).groups())
    if len(scenarios) != count:
        raise ValueError("Incomplete archive")
    return dict(schema=1, report=REPORT, revision=REV, sha256=DIGEST,
                evidence="SYNTHETIC", scenarios=scenarios, pairs=seeds, size=size,
                runs=count * seeds * 2, arrivals=count * seeds * 2 * size)
