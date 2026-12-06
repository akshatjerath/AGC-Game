# Media decisions

NUTRICELL is a compressed solid ration block in kraft paper, bought monthly with wages. The earlier strip and cartridge idea is dropped. All block visuals in the game show the solid block. Captions say "blocks" and "monthly purchase", and a grep of story.js and game.js finds no subscription wording.

Archive, outside the deployable folder: `E:\Github\AGC-Game_archive\2026-12-06_final-revision\`
- `superseded_originals`: the replaced originals
- `incoming_media`: all 60 incoming files, untouched
- `superseded_round2`: the replaced b00, p6, b07, b10, b12, e7 files and the character reference sheet, with `ARCHIVED_ROUND2.txt`
- `removed_from_production`: p1_field.jpg, p12 poster and clip
- `evidence`: E0 and E1 comparison frames

## Held clips now played
| Stem | Use |
|---|---|
| p10_biodiversity_collapse | intro 1 |
| p5_protected_agriculture | intro 2 |
| p9_nutra_factory | intro 3 |
| p7_monthly_rationing | interlude after b01 |
| b01a_water_allocation | interlude after p7 |
| p8_end_of_month | interlude after b02 |
| b03a_underground_market | interlude after b03 |
| p6_middle_class | interlude before b11 |
| p11_licensed_fresh_food_store | interlude before b11 |

Each clip was matched to its still by name and image hash. Posters are the approved PNG stills converted to 1280x720 JPEG.

## Removed
- p12 counterfeit nutrition (clip and poster): it repeated the underground-market point and interrupted Meera's parcel.
- p1_field still: the p10 clip carries the same message.
- images/p3_charter.jpg was replaced with the new charter art (lock and seed, ID card with coins, block and water canister).

## Final media round
Eight incoming pairs were compared with the repo versions by name, size, SHA256 and frame inspection, and the incoming versions were kept: b00_charter, p6_middle_class, b07_seed_evidence, b10_nexus_archive, b12_slag_transport, e3_burned_flat, e6_quarry_harvest, e7_collective_exit. The old b07, b10, b12 and e7 files and the character reference sheet were archived and removed from production. e3_burned_flat and e6_quarry_harvest replace the black screen and the e2 clip as ending variants. Full table with hashes: ASSET_MANIFEST.md.

## E1 regeneration
E1 shows four people kneeling to plant seedlings on a dug terrace below the walled city. It does not show grown plants. Growth is implied, so the clip stays and the caption says only what the clip shows: neighbours have started planting their own food. If a stronger version is wanted later, keep the quarry terrace and the four planters, end on a wide shot with rows of seedlings across the lower terrace and a loudspeaker pole in the distance, and avoid the dry-wall framing used by E0.

## Audio
Audio was measured, not heard. b09_sweep is muted because its source clips. No new audio was added. See QA_REPORT.md.
