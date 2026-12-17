# Project implementation rules

- Keep the public beta offer and completion reward in a shared landing module so the preview and application agree.
- Keep public safety guidance in a shared component so both entry pages preserve medical boundaries without duplicating copy.
- Offer email-for-later through a visitor-controlled mail draft containing public links only; never persist or email application health details as a draft.
- Validate incoming beta tokens on public pages as well as protected pages so emailed homepage links establish tester access without gating ordinary visitors.
- Derive Phase 2 weekday labels and selected-day dates from the same local start date through shared date helpers so program weeks stay aligned on any starting weekday.
- Mount the shared user-progress provider above routed phase pages and guards so their progress hooks always have a context.
- Keep public page titles, descriptions, indexability and blocked paths in src/lib/seoRoutes.json; the head component and the generated sitemap.xml/robots.txt both read it, so never hand-edit those two files.
- Load ad-platform tags only through src/lib/metaPixel.ts, whose allowlist holds form-free information pages only; never send conversion events or server-side ad-platform calls, because application, account and program activity can reveal health data.
- Read and save cookie choices only through src/lib/consent.ts so every tag follows the same per-purpose answer and regional default.
- Capture campaign UTMs through src/lib/attribution.ts and spread them into every signup insert so attribution is stored the same way on each form.
