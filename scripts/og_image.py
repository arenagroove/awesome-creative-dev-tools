"""Render site/og/og-image.html to site/assets/og-image.png (1200×630) with headless Chrome or Edge.

Run by hand after editing the HTML, then run build.py. The build only copies the PNG,
so CI does not need a browser.
"""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "site" / "og" / "og-image.html"
TARGET = ROOT / "site" / "assets" / "og-image.png"

CANDIDATES = [
    "chrome", "google-chrome", "chromium", "msedge",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
]


def find_browser() -> str | None:
    for name in CANDIDATES:
        path = shutil.which(name) or (name if os.path.isfile(name) else None)
        if path:
            return path
    return None


def main() -> int:
    browser = find_browser()
    if not browser:
        print("No Chrome, Chromium or Edge found.")
        return 1
    with tempfile.TemporaryDirectory() as profile:
        subprocess.run([
            browser, "--headless=new", "--disable-gpu", "--hide-scrollbars",
            f"--user-data-dir={profile}", "--force-device-scale-factor=1",
            "--window-size=1200,630", f"--screenshot={TARGET}", SOURCE.as_uri(),
        ], check=True, capture_output=True)
    print(f"wrote {TARGET.relative_to(ROOT).as_posix()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
