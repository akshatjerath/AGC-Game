# Media decisions (corrected pass)

Source of truth now: NUTRICELL is a compressed solid ration block in kraft paper, bought monthly with wages. The earlier strips/cartridges rule is superseded. The generated block assets are approved.

Archive (outside the deployable folder): `E:\Github\AGC-Game_archive\2026-12-06_final-revision\`
- `superseded_originals\` the 12 + 12 replaced originals
- `incoming_media\` all 48 incoming files (originals untouched; copies were taken from here)
- `evidence\` E0/E1/E2 comparison frames

## Used held clips (matched to their stills by content and name)

| Stem | Source clip | Use |
|---|---|---|
| p10_biodiversity_collapse | Wind_moves_dry_grass | intro 1 |
| p5_protected_agriculture | Officer_watching_greenhouse_crops | intro 2 |
| p9_nutra_factory | Worker_packing_boxes_on_line | intro 3 |
| p7_monthly_rationing | p7_monthly_rationing.mp4 | interlude after b01 |
| b01a_water_allocation | Water_flowing_into_metal_container | interlude after p7 |
| p8_end_of_month | Adult_looking_at_empty_wrapper | interlude after b02 |
| b03a_underground_market | Trader_wraps_guava_with_paper | interlude after b03 |
| p6_middle_class | p6_middle_class.mp4 | interlude before b11 |
| p11_licensed_fresh_food_store | Attendant_gesturing_toward_fruit | interlude before b11 |

9 of the 10 are now played. Posters are the approved PNG stills converted to 1280×720 JPEG (re-encoded, not renamed).

## Optional / not wired
- **p12_counterfeit_nutrition** (clip and still are in `videos/` and `images/`): not played. It would repeat the underground-market point and interrupt Meera's parcel. Kept as an optional file; delete from production if you want a leaner deploy.
- `p1_field` still: replaced in the intro by the p10 clip (same message); file kept.
- b11_badge.png, p3_charter.png new stills, character reference sheet, ration progression sheet: archive only. The progression sheet is reference, not game media.

## Earlier 12 replacements
Unchanged (b00, b01, b02, b03, b05, b07, b08, b10, e4, e5, x_obedience, x_tallyman).

## Product check
All NUTRICELL visuals now show the solid kraft-paper block, as approved. No strips/cartridges are used. Captions say "blocks" and "monthly purchase"; no subscription wording anywhere (grep of story.js/game.js: 0 hits).

## E1 (Wild Bloom): does it need regeneration?
Frames saved in `evidence\`. Findings:
- E1 shows four people kneeling to plant seedlings on a dug terrace below the walled city, with small green shoots at lower left. Warm sunset, same wall skyline as E0.
- It does not show a green hillside or any sign of the broadcast. E0 is the same layout (family on dry ground at the wall), so the two read as related rather than opposed.
- Success of cultivation is implied (planting in progress), not shown (nothing grown).
Decision: **no regeneration required.** The mismatch was in the text, so the caption now says "Neighbours are planting the hillside." If you still want a stronger E1: keep the quarry terrace and the four planters, end on a wide shot with rows of green seedlings covering the lower terrace and a distant loudspeaker pole, avoid the dry-wall framing used by E0.
