# Project images and privacy

Only sanitized, optimized images should be stored in `public/images/projects/redacted/`.

Keep original photos locally in `private/images/projects/originals/`. The private folder is excluded from Git and must never be copied into a public web root.

After adding new source photos, update the image list and blur regions in `scripts/prepare-project-photos.py`, then run `npm run prepare:photos`. Inspect every output manually for readable license plates and personal details before using it on the website.
