"""Generate placeholder/demo multi-page PDF e-magazines for the page-flip viewer.

These are temporary sample PDFs used until the real CHARUSAT CSPIT-IT
e-magazine PDFs are supplied. Replace the files in
public/Files/e-magazine/ with the real PDFs when available (keep the
same file names, or update the paths in src/components/Navbar.js).
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfgen import canvas
import os

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "Files", "e-magazine")
os.makedirs(OUT_DIR, exist_ok=True)

MAGAZINES = [
    ("2k25", "2025", colors.HexColor("#0056b3")),
    ("2k24", "2024", colors.HexColor("#1b7a3d")),
    ("2k23", "2023", colors.HexColor("#8e24aa")),
    ("2k22", "2022", colors.HexColor("#c0392b")),
]

PAGE_TITLES = [
    "Cover Page",
    "Editorial Note",
    "Department Highlights",
    "Student Achievements",
    "Faculty Corner",
    "Events & Workshops",
    "Alumni Speak",
    "Back Cover",
]


def generate(slug, year, color):
    path = os.path.join(OUT_DIR, f"e-magazine-{slug}.pdf")
    c = canvas.Canvas(path, pagesize=A4)
    width, height = A4

    for i, title in enumerate(PAGE_TITLES):
        c.setFillColor(color)
        c.rect(0, 0, width, height, fill=1, stroke=0)

        c.setFillColor(colors.white)
        c.setFont("Helvetica-Bold", 34)
        c.drawCentredString(width / 2, height / 2 + 40, f"CSPIT-IT E-Magazine {year}")

        c.setFont("Helvetica", 22)
        c.drawCentredString(width / 2, height / 2 - 10, title)

        c.setFont("Helvetica", 12)
        c.drawCentredString(width / 2, 40, f"Page {i + 1} of {len(PAGE_TITLES)} (Sample/Demo Content)")

        c.showPage()

    c.save()
    print(f"Wrote {path}")


if __name__ == "__main__":
    for slug, year, color in MAGAZINES:
        generate(slug, year, color)
