# DIGI Commerce website
Static HTML, CSS and JavaScript. `build.mjs` (Node 18+, no packages needed) generates `dist/`.

## Build and preview (Windows PowerShell)
    Expand-Archive .\digi-commerce-final-refined.zip -DestinationPath .
    cd .\digi-commerce
    node build.mjs
    py -m http.server 8000 -d dist
Open http://localhost:8000 (stop with Ctrl+C). Use `python` if `py` is not found. Do not open the HTML files directly.
The Python preview does not show the custom 404 page for unknown addresses; Cloudflare Pages does.

## Structure
- `src/data/`: company details, pages, services, projects, testimonials, image manifest
- `src/templates/`, `src/home.mjs`: page markup
- `src/partials/layout.html`: header and static footer
- `src/animations/`: effect sources. After editing: `npm install; npm run build:anim`
- `assets/`: styles, scripts, fonts, logos, images (originals kept)
- `dist/`: generated output, do not edit

## Editing
Change text in `src/data/`, replace images under the same filename, then rebuild.
Team photos are served from the `.webp` files in `assets/images/team/`.
See `docs/HANDOVER.md`, `docs/CONTACT.md` and `docs/QA-REPORT.md`.

## Project images
`assets/images/projects/` holds the supplied artwork. Six files link to photos on images.pexels.com; the build inlines those so they load, which means visitors need access to Pexels. To replace one, overwrite the file under the same name and rebuild.
