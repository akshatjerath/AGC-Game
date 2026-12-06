# Asset manifest

`E:\Github\AGC-Game` is the only implementation folder. Every scene `X` has `videos/X.mp4` and a poster `images/X.jpg`, except p2_bill, p3_charter and p4_neighbour (poster only). Nothing at runtime points outside the repo.

## The eight media pairs added in the final revision
Each MP4 is byte-identical to the file in `incoming_media` (SHA256 prefix checked). Each poster is the matching incoming PNG converted to 1280x720 JPEG. All clips are 1280 px wide.

| Scene ID | Used where | MP4 bytes | Poster bytes | SHA256 (first 12) | Replaced |
|---|---|---|---|---|---|
| b00_charter | Beat 0, the Charter | 2,911,578 | 171,577 | 853a07bb210f | previous b00_charter |
| p6_middle_class | Interlude before b11 | 6,822,613 | 216,495 | 6ea90cc9f8dd | previous p6_middle_class |
| b07_seed_evidence | Beat 7 (was b07_torn_label) | 3,185,810 | 162,948 | 03f99f8e17b5 | b07_torn_label |
| b10_nexus_archive | Beat 10 (was b10_archive) | 3,095,673 | 191,741 | de1458d9b789 | b10_archive |
| b12_slag_transport | Beat 12 (was b12_truck3) | 2,947,138 | 191,210 | ccfab1650607 | b12_truck3 |
| e3_burned_flat | E3 burn variants 1 and 2 | 3,051,110 | 165,084 | d9daafedb469 | black screen |
| e6_quarry_harvest | E6 slag variant (ENDVID 6.1) | 2,954,788 | 152,422 | e3e3fc64da9c | e2_one_root clip |
| e7_collective_exit | Ending E7 and its gallery tile | 4,616,965 | 224,020 | df9a00ae3cab | e7_unarmed_procession |

b12_slag_transport is also the lead-in clip of the E6 slag replay (`b06_warm`). Conditional ending clips are set in `ENDVID` at the end of story.js: `3.1` and `3.2` play e3_burned_flat, `6.1` plays e6_quarry_harvest. Every other ending plays its own clip.

## All groups
| Group | Files |
|---|---|
| Intro | clips p10_biodiversity_collapse, p5_protected_agriculture, p9_nutra_factory; stills p2_bill, p3_charter, p4_neighbour |
| Decision beats | b00_charter, b01_ration_drop, b02_line4, b03_short_rations, b04_meera_package, b05_unit4b_vikram, b06_sprout, b07_seed_evidence, b08_meera_panics, b09_sweep, b10_nexus_archive, b11_badge, b12_slag_transport, b13_ledger, b14_broadcast, b15_stairwell |
| Branch scenes | x_tallyman, x_obedience |
| Interludes | p7_monthly_rationing, b01a_water_allocation, p8_end_of_month, b03a_underground_market, p6_middle_class, p11_licensed_fresh_food_store |
| Endings | e0_unsigned_soil, e1_wild_bloom, e2_one_root, e3_ledger_continues, e4_gilded_cage, e5_certified_yield, e6_second_harvest, e7_collective_exit, plus e3_burned_flat and e6_quarry_harvest as variants |
| Other | videos/intake.mp4, audio/menu.mp3, five woff2 fonts |

`node refs.js` (cross-check of every media name in story.js and game.js against the folders) reports no unused and no missing media.

## Production totals
| Folder | Files | Bytes |
|---|---|---|
| videos | 38 | 145,113,060 |
| images | 41 | 7,880,643 |
| audio | 1 | 1,267,842 |
| fonts | 5 | 104,820 |
| index.html, style.css, story.js, game.js | 4 | see git |
| Total | 89 | about 154.4 MB |

## Archive (outside the repo)
`E:\Github\AGC-Game_archive\2026-12-06_final-revision\`
- `incoming_media`: the original incoming files, untouched (60 files)
- `superseded_originals`: first-round replaced originals
- `superseded_round2`: the old b00_charter and p6_middle_class, the retired b07_torn_label, b10_archive, b12_truck3 and e7_unarmed_procession (MP4 and JPG each), and `Charater Ref Sheet.jpg`. Index: `ARCHIVED_ROUND2.txt`
- `removed_from_production`: p1_field, p12 counterfeit nutrition
- `evidence`: E0 and E1 comparison frames

Nothing was deleted. Retired scenes are not referenced by any branch.

Audio note: b09_sweep.mp4 is played with its sound muted (clipped source). Listening decision still open.

## Preload
Each beat and interlude names its `next` clip in story.js. The intro preloads the next clip while the current one plays.
