# Specification

## Summary
**Goal:** Replace the existing AURA LUXE site logo with the user-uploaded logo and update the favicon accordingly.

**Planned changes:**
- Add the user-uploaded logo as a static asset under `frontend/public/assets/generated` and update logo rendering (at minimum `frontend/src/components/layout/SiteHeader.tsx`) to use it instead of `/assets/generated/aura-luxe-logo.dim_512x192.png`.
- Generate/add a favicon derived from the uploaded logo and reference it from `frontend/index.html` via appropriate `<link rel="icon" ...>` tags.

**User-visible outcome:** The site header displays the new company logo and the browser tab shows the new favicon, with no broken image links on desktop or mobile.
