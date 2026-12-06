# Asset manifest (production tree)

Every scene `X` has `videos/X.mp4` and `images/X.jpg` (poster and fallback), unless noted.

| Group | Files |
|---|---|
| Intro | p10_biodiversity_collapse, p5_protected_agriculture, p9_nutra_factory (clips); images p2_bill, p3_charter, p4_neighbour (stills, no clip) |
| Decision beats | b00_charter, b01_ration_drop, b02_line4, b03_short_rations, b04_meera_package, b05_unit4b_vikram, b06_sprout, b07_torn_label, b08_meera_panics, b09_sweep, b10_archive, b11_badge, b12_truck3, b13_ledger, b14_broadcast, b15_stairwell |
| Branch scenes | x_tallyman, x_obedience |
| Interludes | p7_monthly_rationing, b01a_water_allocation, p8_end_of_month, b03a_underground_market, p6_middle_class, p11_licensed_fresh_food_store |
| Endings | e0_unsigned_soil, e1_wild_bloom, e2_one_root, e3_ledger_continues, e4_gilded_cage, e5_certified_yield, e6_second_harvest, e7_unarmed_procession |
| Other | intake.mp4, audio/menu.mp3, fonts/ |
| Present but unplayed | p12_counterfeit_nutrition (mp4 + jpg), images/p1_field.jpg |

Preload: every beat/interlude names its `next` clip in story.js; intro preloads the next clip. 
Clip lengths: 4 s for most new clips, 10 s for p6 and the older beat/ending clips. Interludes are capped at 5.5 s.
Media: no load errors in any scripted run (see QA_REPORT).
