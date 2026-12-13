"""Browser smoke checks for the deployed shape, with a temporary project prefix."""
import functools
import http.server
from pathlib import Path
import os
import runpy
import tempfile
import threading
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[4]
SITE = ROOT / "simulation/site"
GAME = Path(__file__).resolve().parents[1]
build = runpy.run_path(str(SITE / "build.py"))["build"]
extract = runpy.run_path(str(GAME / "adapter/evidence.py"))["extract"]


def evidence():
    doc = extract()
    assert (doc["arrivals"], doc["runs"], doc["pairs"], doc["size"]) == (2240000, 2800, 100, 800)
    for line in """
main quality 56.411 69.109 12.697
main surplus 4.246 4.971 0.725
main convergence 4/100 34/100
main ratio 0.029 0.028
wash_only20 burn 99.842 99.842
wash_only20 wash -4037.928 -4037.928
wash_only20 gross 39.472 39.472
well_priced surplus 8.073 7.903 -0.170
well_priced quality 95.140 92.037
missing50 sales 0.000 0.000
missing50 missed 0.000 0.000
missing50 ratio NA NA
judge_failure30 net 838.730 896.047
""".strip().splitlines():
        name, key, *values = line.split()
        row = doc["scenarios"][name][key]
        assert [v.split()[0] for v in row[:len(values)]] == values
    assert doc["scenarios"]["wash_only20"]["config"][:2] == ["100%", "20"]


def exercise(browser, base, width, height):
    page = browser.new_page(viewport=dict(width=width, height=height),
                            reduced_motion="reduce" if width != 1440 else "no-preference")
    page.set_default_timeout(5000)
    errors, urls = [], []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.on("request", lambda r: urls.append(r.url))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)

    def click(action):
        scope = page.locator("dialog") if page.locator("dialog").is_visible() else page
        scope.locator(f'[data-do="{action}"]').first.click()

    page.goto(base)
    page.locator(".actions a").first.click()
    page.wait_for_selector("h1")
    game = page.url.split("#")[0]
    assert game.endswith("/games/g001-subnet-market/")
    for idx in range(1, 6):
        page.goto(game+f"#pitch-{idx}")
        page.reload()
        page.wait_for_selector(f'[data-do="jump{idx-1}"].current')
    click("restart")
    page.wait_for_load_state("networkidle")
    page.wait_for_selector('.evidence[data-ready=yes]')
    page.context.set_offline(True)
    click("clip0")
    click("clip1")
    page.keyboard.press("Escape")
    for idx in range(12):
        if idx:
            page.keyboard.press("ArrowRight")
        page.wait_for_selector(f'#screen[data-scene="{idx}"] h1')
        assert page.evaluate("document.body.scrollWidth<=innerWidth"), (width, idx)
        if width >= 1300:
            assert page.evaluate("document.body.scrollHeight<=innerHeight+1"), idx
        if idx == 1:
            click("scheme")
            click("close")
        if idx == 2:
            click("lane1")
            click("lane2")
            click("task")
            for j in range(1, 5):
                click("task"+str(j))
            click("close")
        if idx == 3:
            assert "99.75%" in page.locator("main").text_content()
            click("formula")
            click("close")
            if width == 1440:
                click("replay")
                click("pause")
                click("pause")
        if idx == 4:
            for i in (1, 2, 3, 0):
                click("audit"+str(i))
            click("standards")
            click("close")
            click("price")
            click("price2")
            assert "5.70" in page.locator("dialog").text_content()
            click("close")
        if idx in (8, 9, 10):
            assert page.locator(".failnav button").count() == 3
            click("reason")
            click("close")
    click("prev")
    page.keyboard.press(" ")
    page.wait_for_selector('[data-scene="11"]')
    page.keyboard.press("3")
    page.wait_for_selector('[data-scene="5"]')
    click("lab")
    for name in extract()["scenarios"]:
        page.select_option("select", name)
        assert page.locator("tbody tr").count() == 8
    click("source")
    assert extract()["revision"] in page.locator("dialog a").first.get_attribute("href")
    click("close")
    click("sandbox")
    page.wait_for_selector('[data-scene=sandbox]')
    click("pitch")
    page.context.set_offline(False)
    page.locator(".brand").click()
    page.wait_for_url(base)
    assert not errors, errors
    assert all(url.startswith(base) and ".wasm" not in url for url in urls)
    print("PASS", width, height, len(set(urls)), "distinct local URLs")
    page.close()


if __name__ == "__main__":
    evidence()
    with tempfile.TemporaryDirectory() as directory, sync_playwright() as pw:
        build(Path(directory) / "WebNetSide", json.loads((SITE / "catalog.json").read_text(encoding="utf8")))
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=directory)
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
        print(browser.version)
        for wh in [(1440, 900), (1920, 1080), (390, 844), (360, 800)]:
            exercise(browser, f"http://127.0.0.1:{server.server_port}/WebNetSide/", *wh)
        server.shutdown()
        browser.close()
