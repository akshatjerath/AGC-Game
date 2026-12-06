# Changelog

## Corrective pass (2026-12-06)
Corrected source of truth: NUTRICELL is a compressed solid ration block bought monthly with wages; households divide it themselves; not a subscription; water is separate.

### Media
- 9 held clips and their stills installed from the archive (stills converted PNG→JPEG 1280×720). p12 present, unwired.

### Flow
- Intro is now 3 clips (p10, p5, p9) + 3 stills (p2, p3, p4), player-paced with Next / Skip intro. The p1 still is no longer shown (the p10 clip carries it).
- 6 no-choice interludes added between existing beats (p7, b01a, p8, b03a, p6, p11), each capped at 5.5 s. No new QTEs, no new choices, no timer changes.

### Captions
- b01 "Monthly NUTRICELL purchase… Your wages decide the weight."
- b02 Old Miller now collapses from short rations and long shifts (not from NUTRICELL itself).
- b03 "Payday is days away." b04 "Meera slips you a parcel". b05 "Real fruit, in a house that has only blocks." b06 says a guava seed sprouted and keeping seeds is a crime. b11 says the badge buys fresh food and clean water.
- Storyboard captions rewritten to explain wages, blocks and the Charter.

### Endings
- E4: promotion buys fresh produce and clean water. E5: continued job, monthly purchases, dependence. E1 caption matches what the clip shows.
- E3 burn route: text depends on whether the tin was buried (alt 2: survives) or kept (alt 1: destroyed). Only a surviving seed is saved for E6; E6 has a "slag" variant. Old saves read as the floorboard seed.
- E0, E2, E7 unchanged. E7 still needs the tin kept.

### Audio
- Per-clip attenuation for the four loud clips; outgoing clip fades during crossfades; menu music lowered and its loop tail faded.

### Code
- `ctx()` for interludes; storyboard supports clips; `ending(i, alt)` takes a variant index.

### Not changed
QTE timings, choice panel, mobile fix, skip fix, character identities, architecture, save key prefix.
No commit, push or deploy; no new assets generated.

## Earlier pass (2026-12-06)
Title and 2043 alignment; E0 second person; b15 caption variant; E7 requires tin not buried; 12 scene replacements; mobile/landscape layout fixes; storyboard Skip fix.
