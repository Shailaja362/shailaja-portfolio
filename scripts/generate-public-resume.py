"""Generate the public resume from an allowlist of approved, non-private facts.

No source PDF bytes or metadata are copied. Uses only Python's standard library.
Run from the repository root with: python scripts/generate-public-resume.py
"""

from pathlib import Path
import json
import textwrap

PROFILE = json.loads(Path("content/portfolio.json").read_text())

SECTIONS = [
    ("SHAILAJA S", [
        "Target role: " + PROFILE["targetRole"],
        PROFILE["professionalTitle"],
        "LinkedIn: https://www.linkedin.com/in/shailaja-s-32075026a/",
        "GitHub: https://github.com/Shailaja362",
    ]),
    ("PROFESSIONAL SUMMARY", [
        PROFILE["summary"],
        "Delivered 8+ production systems end to end across e-commerce, subscription delivery, research admissions, "
        "events, examination management, inventory/POS and college ERP/LMS.",
        "Automated examination processing to reduce manual effort by about 60%; led a 5-member team delivering "
        "POS, HRM, Product and Quotation modules from requirements to deployment.",
    ]),
    ("TECHNICAL SKILLS", [
        *[group["category"] + ": " + ", ".join(group["items"]) + "." for group in PROFILE["skills"]],
    ]),
    ("PROFESSIONAL EXPERIENCE", [
        "Full Stack Developer | RankYouHigher | 2025 - Present",
        "Owned Angular/React frontends, Laravel and Node.js/Express APIs, database design and deployment. "
        "Built a PhD/research application portal, student event management, subscription delivery and B2B/B2C commerce applications.",
        "Developed the Student Event Management System with Angular, Python, Django and Django REST Framework, "
        "including Django ORM data models and migrations, Cashfree payments and GitHub Actions CI/CD.",
        "SAARC Masts Tech Pvt Ltd | Sep 2023 - 2025",
        "Associate Developer - Examination Management System (COE) | Jan 2025",
        "Built exam fees, timetabling, hall tickets, hall planning, marks processing and results in Laravel/MySQL. "
        "Automated mark conversion, normalization and transcripts, cutting manual processing effort by about 60%. "
        "Secured result access with MFA, OAuth and JWT; handled reporting, code reviews, debugging, "
        "production support and continuous enhancement.",
        "Associate Developer - Inventory Management System | Aug 2024 - Jan 2025",
        "Led a 5-member team delivering POS, HRM, Product and Quotation modules. Built Docker environments, "
        "optimized SQL queries; implemented MFA with JWT/OAuth and strengthened RBAC.",
        "Associate Developer - College ERP / LMS | Sep 2023 - Aug 2024",
        "Developed Laravel LMS modules for admission/enquiry, events, library barcode and QR gate-pass modules, token-authenticated mobile "
        "APIs and a custom jQuery photo-capture feature without third-party libraries.",
        "eSales Technologies Pvt Ltd | Apr 2022 - Aug 2023",
        "Trainee Software Engineer - SchoolSoft ERP | Nov 2022 - Aug 2023",
        "Developed payroll, salary calculation, payslips, staff attendance and fee configuration using PHP, "
        "jQuery and PostgreSQL; supported UAT and releases.",
        "Trainee Software Engineer - Payment CRM | Apr 2022 - Oct 2022",
        "Performed UAT and Postman API testing for Vtiger CRM; prepared documentation, release notes and "
        "code-review reports.",
    ]),
    ("SELECTED PROJECTS - ORDERED FOR BACKEND ENGINEERING", [
        line
        for index, project in enumerate(PROFILE["projects"], 1)
        for line in [
            f"{index}. {project['name']} | {', '.join(project['stack'])}",
            "What I did: " + project["did"],
            "Result: " + project["result"],
        ]
    ]),
    ("EDUCATION", [
        "Full-Stack Software Engineering Program | Mailam Engineering College, Mailam | 2021 - 2022",
        "B.Sc. Physics | Jawaharlal Nehru College for Women, Ulundurpet | 2019 - 2021",
    ]),
]


def escape(value):
    return value.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def generate():
    pages = [[]]
    resume_pages = {}
    section_ids = {
        "SHAILAJA S": ["profiles"],
        "PROFESSIONAL SUMMARY": ["summary", "systems", "leadership", "automation"],
        "EDUCATION": ["education"],
    }
    paragraph_ids = {
        "Languages:": ["languages"],
        "Backend:": ["backend"],
        "Frontend:": ["frontend"],
        "Engineering practices:": ["practices"],
        "Databases & performance:": ["databases"],
        "Delivery & cloud:": ["devops"],
        "Security:": ["security"],
        "Tools & integrations:": ["tools", "integrations"],
        "Full Stack Developer | RankYouHigher": ["rankyouhigher"],
        "SAARC Masts": ["saarc"],
        "Associate Developer - College ERP": ["erp"],
        "eSales Technologies": ["esales"],
        "Trainee Software Engineer - SchoolSoft": ["schoolsoft"],
        "Trainee Software Engineer - Payment CRM": ["crm"],
        **{f"{i}. {p['name']} |": [p["id"]] for i, p in enumerate(PROFILE["projects"], 1)},
    }
    y = 790
    for heading, paragraphs in SECTIONS:
        if y < 100:
            pages.append([])
            y = 790
        pages[-1].append((heading, True, y))
        for fact_id in section_ids.get(heading, []):
            resume_pages[fact_id] = len(pages)
        y -= 20
        for paragraph in paragraphs:
            project_heading = any(paragraph.startswith(f"{i}. ") for i in range(1, len(PROFILE["projects"]) + 1))
            if (project_heading and y < 130) or y < 70:
                pages.append([])
                y = 790
            for prefix, ids in paragraph_ids.items():
                if paragraph.startswith(prefix):
                    for fact_id in ids:
                        resume_pages[fact_id] = len(pages)
            lines = textwrap.wrap(
                paragraph, width=89 if project_heading else 109,
                break_long_words=False, break_on_hyphens=False,
            )
            for line in lines:
                if y < 55:
                    pages.append([])
                    y = 790
                pages[-1].append((line, "project" if project_heading else False, y))
                y -= 12
            y -= 5
        y -= 8

    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    ]
    page_ids = []
    for number, page in enumerate(pages, 1):
        page_id = len(objects) + 1
        page_ids.append(page_id)
        stream_id = page_id + 1
        objects.append(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] "
            f"/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents {stream_id} 0 R >>".encode()
        )
        content = ["0.13 0.18 0.16 rg"]
        for line, bold, line_y in page:
            font, size = ("F2", 9.5) if bold == "project" else (("F2", 11) if bold else ("F1", 9))
            content.append(f"BT /{font} {size} Tf 1 0 0 1 40 {line_y} Tm ({escape(line)}) Tj ET")
        content.append(
            f"BT /F1 8 Tf 1 0 0 1 40 28 Tm "
            f"(Shailaja S | Backend Engineering Portfolio - Page {number} of {len(pages)}) Tj ET"
        )
        stream = "\n".join(content).encode("ascii")
        objects.append(f"<< /Length {len(stream)} >>\nstream\n".encode() + stream + b"\nendstream")

    kids = " ".join(f"{page_id} 0 R" for page_id in page_ids)
    objects[1] = f"<< /Type /Pages /Kids [{kids}] /Count {len(pages)} >>".encode()
    output = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for index, obj in enumerate(objects, 1):
        offsets.append(len(output))
        output.extend(f"{index} 0 obj\n".encode() + obj + b"\nendobj\n")
    xref = len(output)
    output.extend(f"xref\n0 {len(offsets)}\n0000000000 65535 f \n".encode())
    for offset in offsets[1:]:
        output.extend(f"{offset:010d} 00000 n \n".encode())
    output.extend(
        f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
    )
    target = Path("artifacts/shailaja-portfolio/public/Shailaja-S-Resume.pdf")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(output)
    reviewed = Path("artifacts/api-server/src/lib/reviewed-profile.ts")
    reviewed.write_text(
        "// Generated by scripts/generate-public-resume.py from reviewed, privacy-safe content.\n"
        "// Edit content/portfolio.json, then regenerate; never copy private resume headers here.\n"
        "export const reviewedProfile = " + json.dumps(PROFILE, indent=2) + " as const;\n"
        "export const resumePages: Record<string, number> = " + json.dumps(resume_pages, indent=2) + ";\n"
    )
    print(f"Generated public resume: {len(pages)} pages, {len(output)} bytes; no source metadata copied.")


if __name__ == "__main__":
    generate()
