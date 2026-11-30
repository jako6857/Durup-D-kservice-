from pathlib import Path

from PIL import Image, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "private" / "images" / "projects" / "originals"
OUTPUT_DIR = ROOT / "public" / "images" / "projects" / "redacted"

PROJECT_PHOTOS = {
    "IMG_3640.jpeg": [(0.25, 0.51, 0.34, 0.57)],
    "IMG_5433.jpeg": [],
    "IMG_5702.jpeg": [],
    "IMG_4124.jpeg": [],
    "IMG_6027.jpeg": [],
}


def blur_regions(image: Image.Image, regions: list[tuple[float, float, float, float]]) -> Image.Image:
    for left_ratio, top_ratio, right_ratio, bottom_ratio in regions:
        left = round(left_ratio * image.width)
        top = round(top_ratio * image.height)
        right = round(right_ratio * image.width)
        bottom = round(bottom_ratio * image.height)
        plate_area = image.crop((left, top, right, bottom))
        image.paste(plate_area.filter(ImageFilter.GaussianBlur(radius=18)), (left, top))
    return image


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for filename, regions in PROJECT_PHOTOS.items():
        source = SOURCE_DIR / filename
        if not source.is_file():
            raise FileNotFoundError(f"Missing original photo: {source}")

        with Image.open(source) as source_image:
            image = ImageOps.exif_transpose(source_image).convert("RGB")
        image = blur_regions(image, regions)
        output = OUTPUT_DIR / f"{source.stem}.webp"
        image.save(output, "WEBP", quality=82, method=6)
        print(f"Created {output.relative_to(ROOT)} ({output.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()