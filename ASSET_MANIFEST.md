# Asset manifest

Every scene `X` has `videos/X.mp4` and a poster `images/X.jpg`, except where noted. Counts below are the files in the repo now and match the deployment folder.

| Group | Files |
|---|---|
| Intro | clips p10_biodiversity_collapse, p5_protected_agriculture, p9_nutra_factory; stills p2_bill, p3_charter, p4_neighbour (image only) |
| Decision beats | b00_charter, b01_ration_drop, b02_line4, b03_short_rations, b04_meera_package, b05_unit4b_vikram, b06_sprout, b07_torn_label, b08_meera_panics, b09_sweep, b10_archive, b11_badge, b12_truck3, b13_ledger, b14_broadcast, b15_stairwell |
| Branch scenes | x_tallyman, x_obedience |
| Interludes | p7_monthly_rationing, b01a_water_allocation, p8_end_of_month, b03a_underground_market, p6_middle_class, p11_licensed_fresh_food_store |
| Endings | e0_unsigned_soil, e1_wild_bloom, e2_one_root, e3_ledger_continues, e4_gilded_cage, e5_certified_yield, e6_second_harvest, e7_unarmed_procession |
| Other | videos/intake.mp4, audio/menu.mp3, five woff2 fonts |

## Production totals
| Folder | Files | Bytes |
|---|---|---|
| videos | 36 | 144,214,822 |
| images | 39 | 7,726,723 |
| audio | 1 | 1,267,842 |
| fonts | 5 | 104,820 |
| index.html, style.css, story.js, game.js | 4 | 50,371 |
| Total | 85 | 153,364,578 |

Images outnumber videos by three because p2_bill, p3_charter and p4_neighbour are stills with no clip.

## Removed from production
`images/p1_field.jpg`, `images/p12_counterfeit_nutrition.jpg` and `videos/p12_counterfeit_nutrition.mp4` were archived and removed. p1 is replaced by the p10 clip. p12 repeated the underground-market point. Nothing in story.js or game.js references them.

Archive: `E:\Github\AGC-Game_archive\2026-12-06_final-revision\` holds `superseded_originals` (25 files), `incoming_media` (48 files), `removed_from_production` (3 files) and `evidence` (2 files).

Audio note: b09_sweep.mp4 is played with its sound muted (clipped source).

## Preload
Each beat and interlude names its `next` clip in story.js. The intro preloads the next clip while the current one plays.
