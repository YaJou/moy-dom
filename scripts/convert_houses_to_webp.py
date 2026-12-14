#!/usr/bin/env python3
"""Convert public/images/houses/**/*.webp to WebP and remove JPEG originals."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1] / "public" / "images" / "houses"
MAX_EDGE = 1400
WEBP_QUALITY = 68


def convert(path: Path) -> tuple[int, int, Path]:
    before = path.stat().st_size
    out = path.with_suffix(".webp")
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "L"):
            im = im.convert("RGB")
        elif im.mode == "L":
            im = im.convert("RGB")
        w, h = im.size
        scale = min(1.0, MAX_EDGE / max(w, h))
        if scale < 1.0:
            im = im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
        im.save(out, "WEBP", quality=WEBP_QUALITY, method=6)
    after = out.stat().st_size
    path.unlink(missing_ok=True)
    return before, after, out


def main() -> None:
    files = sorted(
        p
        for p in ROOT.rglob("*")
        if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg"}
    )
    if not files:
        print("No JPEG files under", ROOT)
        return

    saved = 0
    for path in files:
        try:
            before, after, out = convert(path)
            saved += max(0, before - after)
            rel = path.relative_to(ROOT)
            print(f"{rel}: {before/1024:.0f}->{after/1024:.0f} KB -> {out.name}")
        except Exception as exc:
            print(f"FAIL {path}: {exc}")

    print(f"\nConverted {len(files)} files, saved ~{saved/1024/1024:.1f} MB")


if __name__ == "__main__":
    main()
