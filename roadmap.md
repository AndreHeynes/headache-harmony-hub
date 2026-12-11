# Public website improvements

## Monitoring fixes
- [x] Verify and repair incoming tester access links on the public homepage; real approved link reaches the dashboard and survives reload.
- [x] Verify and align Phase 2 weekday labels and local start dates; signed-in Thursday/Friday selections and next-week dates checked.

## Public website

- [x] Non-blocking cookie notice and hide the published Lovable badge.
- [x] Clear free-beta offer, plain-language journey, visible commitments and take-home benefits.
- [x] Standalone application, goals-first steps, diagnosis support, privacy and email-for-later option.
- [x] Verify desktop/mobile layout and application flow; real test submission saved, checked and removed.
- [x] Clinician attribution — no name displayed; approved credential: MPhsyio.
- [x] Clinician photo — omitted at the user's request; section remains text-only.
- [x] Testimonial or pilot evidence — omitted; no approved evidence is available.
- [x] Cohort start date — confirmed open on a continuous basis; no fixed start date.
- [x] Cohort capacity — limit of 70 participants; no waitlist (none exists).
- [x] Enforce the 70-participant cap in the database and show places filled on the public pages.
- [ ] Undiagnosed visitor waitlist — awaiting destination.
## Advertising measurement
- [x] Meta Pixel on public pages only, with the EEA/UK consent rule and cookie settings.
- [x] Save incoming UTM parameters with each application.
- [x] `SubmitApplication` event — held at the owner's decision (health-condition signal); applications are counted in our own records.
- [ ] Journal `CompleteRegistration` and main-site `content_name` changes — belong to the Journal and HeadacheRecovery projects; make them from those projects' chats.
- [ ] Meta currently blocks pixel 1602278094825338 from sending any website events (its settings report "lockWebpage", reason "source_category") — the owner needs to review the data source category in Meta Events Manager; nothing reaches Meta from any of the three sites until then.
