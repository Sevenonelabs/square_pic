"""Render WebP preview pages for the social media image sizes PDF cheat sheet.

Uses PyMuPDF (pymupdf) and Pillow. Outputs crisp A4 WebP images into
public/downloads/previews/ for the inline preview card and page lightbox.
"""
from pathlib import Path
import io

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PDF_PATH = ROOT / "public/downloads/squarepic-social-media-image-sizes-2027-cheat-sheet.pdf"
OUT_DIR = ROOT / "public/downloads/previews"
TARGET_WIDTH = 1000
WEBP_QUALITY = 84


def render_previews(pdf_path: Path = PDF_PATH, out_dir: Path = OUT_DIR, year: int = 2027) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(pdf_path)
    try:
        for index, page in enumerate(doc, start=1):
            zoom = TARGET_WIDTH / page.rect.width
            mat = pymupdf.Matrix(zoom, zoom)
            pix = page.get_pixmap(matrix=mat, alpha=False)
            img = Image.open(io.BytesIO(pix.tobytes("png")))
            out_path = out_dir / f"social-media-image-sizes-{year}-page-{index}.webp"
            img.save(out_path, format="WEBP", quality=WEBP_QUALITY, method=6)
            print(f"{out_path.name}: {img.width}x{img.height}, {out_path.stat().st_size:,} bytes")
    finally:
        doc.close()


if __name__ == "__main__":
    render_previews()
