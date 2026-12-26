#!/usr/bin/env python3
"""Prepare the photos of one trip for the blog.

Put the original photos in assets/trips/<trip-id>/ (git-ignored, so originals
and their GPS data never reach GitHub), then run:

    python3 scripts/trip-photos.py <trip-id>

Each photo becomes two WebP files in public/trips/<trip-id>/ with all metadata
(GPS location, camera, date) removed. The script then prints the `photos` lines
to paste into src/data/trips.js.

Requires Pillow: pip install Pillow
"""

import re
import sys
import unicodedata
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
# Keep in sync with PHOTO_SIZES in src/utils/trips.js.
SIZES = {"sm": 900, "lg": 2000}  # longest side, in px
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}


def slug(name):
    """'Đồi cỏ cháy (1)' -> 'doi-co-chay-1', safe to use in a URL."""
    name = name.replace("đ", "d").replace("Đ", "D")
    name = unicodedata.normalize("NFD", name)
    name = "".join(c for c in name if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def main():
    if len(sys.argv) != 2 or slug(sys.argv[1]) != sys.argv[1]:
        sys.exit("usage: python3 scripts/trip-photos.py <trip-id>   (e.g. ta-nang-phan-dung)")
    trip = sys.argv[1]
    src, out = ROOT / "assets" / "trips" / trip, ROOT / "public" / "trips" / trip
    if not src.is_dir():
        sys.exit(f"missing folder: {src}")

    files = sorted(p for p in src.iterdir() if p.is_file() and not p.name.startswith("."))
    photos = [p for p in files if p.suffix.lower() in EXTENSIONS]
    for p in files:
        if p not in photos:
            print(f"! skipped {p.name}: export it as JPG or PNG first", file=sys.stderr)
    if not photos:
        sys.exit(f"no photos in {src}")

    names = [slug(p.stem) for p in photos]
    for name in names:
        if not name or names.count(name) > 1:
            sys.exit(f"photo names must be unique once simplified, rename: '{name}'")

    out.mkdir(parents=True, exist_ok=True)
    lines = []
    for path, name in zip(photos, names):
        with Image.open(path) as original:
            # Bake in the rotation before the EXIF block that describes it goes.
            im = ImageOps.exif_transpose(original).convert("RGB")
            # Keep only the colour profile, or wide-gamut photos look washed out.
            icc = original.info.get("icc_profile")
        for size, side in SIZES.items():
            small = im.copy()
            small.thumbnail((side, side), Image.LANCZOS)
            small.save(out / f"{name}-{size}.webp", "WEBP", quality=80, method=6,
                       exif=b"", xmp=b"", icc_profile=icc)
        lines.append(f"{{ file: '{name}', w: {small.width}, h: {small.height}, alt: '' }},")

    total = sum(f.stat().st_size for f in out.iterdir()) / 1024 / 1024
    print(f"{len(photos)} photos -> public/trips/{trip}/ ({total:.1f} MB)\n")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
