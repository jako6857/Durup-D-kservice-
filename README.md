# Møller's Salg & Service

Dansk informationsside for Martin Møllers uafhængige værksted i Durup.

## Lokal udvikling

```sh
npm install
npm run dev
```

Kontroller produktionsbuild og lint med `npm run build` og `npm run lint`.

## Projektbilleder og privatliv

Originale projektfotos opbevares lokalt i `private/images/projects/originals/`.
Denne mappe er ignoreret af Git. Kun visuelt kontrollerede, nummerplade-slørede
WebP-kopier må ligge i `public/images/projects/redacted/`.

Installer Pillow til lokal billedbehandling med `python -m pip install -r requirements-image-processing.txt`, og kør derefter `npm run prepare:photos`. Sløringsområder er billedspecifikke; føj nye områder til scriptet, og kontrollér hvert output manuelt, før det publiceres.
