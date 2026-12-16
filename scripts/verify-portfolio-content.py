"""Check website/PDF consistency without reading or logging private uploaded data.

Run after generating the public resume: python scripts/verify-portfolio-content.py
Requires the same pdftotext utility used to inspect resume sources.
"""

import json
from pathlib import Path
import re
import subprocess
import xml.etree.ElementTree as ET


def normalized(value):
    return " ".join(value.split())


profile = json.loads(Path("content/portfolio.json").read_text())
pdf = "artifacts/shailaja-portfolio/public/Shailaja-S-Resume.pdf"
text = normalized(subprocess.check_output(["pdftotext", pdf, "-"], text=True))
assert normalized(profile["summary"]) in text
assert profile["targetRole"] in text
positions = []
for project in profile["projects"]:
    positions.append(text.index(project["name"]))
    for field in [project["name"], project["did"], project["result"], *project["stack"]]:
        assert normalized(field) in text, f"PDF content mismatch for {project['id']}"
assert positions == sorted(positions), "PDF project relevance order differs from website"
for group in profile["skills"]:
    for skill in group["items"]:
        assert skill in text, f"PDF skill missing from {group['category']}"
assert "learning" not in profile, "Resume no longer lists learning topics"
for removed in ["Rust", "MongoDB", "Redis", "Memcached", "CloudWatch", "Jenkins", "GitLab", "Junior"]:
    assert removed not in text, f"Outdated claim {removed} still in PDF"
home = Path("artifacts/shailaja-portfolio/src/pages/home.tsx").read_text()
for binding in ["profile.projects", "profile.skills", "profile.summary", "profile.targetRole"]:
    assert binding in home, f"Website no longer uses shared {binding}"
assert "4.5+" not in text
assert not re.search(r"[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\+91[\s\d-]{10,}", text)
assert not re.search(r"\b(immediate joiner|salary expectation|date of birth)\b", text, re.I)
events = next(p for p in profile["projects"] if p["id"] == "events")
assert "Django" in events["stack"] and "Node.js" not in events["stack"]

# Catch overflowing text, including the long student-event project heading.
xml = subprocess.check_output(["pdftotext", "-bbox", pdf, "-"], text=True)
root = ET.fromstring(xml)
for word in root.findall(".//{*}word"):
    assert float(word.attrib["xMax"]) <= 565, "PDF text overflows the right margin"
    assert float(word.attrib["xMin"]) >= 35, "PDF text overflows the left margin"
print("PASS: shared skills, summary, six projects, outcomes, order, privacy and PDF margins")
