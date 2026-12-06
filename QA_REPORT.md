# QA report

Everything below ran in the in-app Chromium with emulated viewports. Firefox, Safari/WebKit and physical phones or tablets were not tested.

## Scripted routes (fast clock, real media)
20 routes plus the gallery check, rerun after the polish pass against the current files. Results: PASS on all 21, 0 script errors, 0 unhandled rejections.

| Route | Reached |
|---|---|
| refuse at b00 / two timeouts at b00 | E0 / E0 |
| report Meera / dump the parcel | E4 / E5 |
| stay at b09 | E3 |
| burn the flat, tin kept | E3 variant 1 |
| burn the flat, tin buried | E3 variant 2 |
| replay after E3 floor seed | E6 |
| replay after buried-tin burn | E6 slag variant |
| replay after tin-kept burn | normal run (E0), not E6 |
| full cooperative route with broadcast | E1 |
| buried tin, no broadcast | E2 |
| tin kept, b15 left to time out | E7 |
| tin buried, same b15 timeout | E1 (not E7) |
| surrender without a smuggled tin | E5 |
| eat path (Vikram not honest) | E5 |
| locks: copy without the label burn, bury without trust, buy, cast without data | locked as expected |
| slow mode, two b00 timeouts / b15 timeout | E0 / E7 |

Timer lengths read from the harness log: standard beats 11.7 to 12.8 s (12.5 s plus a short close-out), slow mode 23.5 s, b15 60.5 s, slow b15 108.6 s. The accelerated clock is patched only inside the harness copy of game.js; the shipped game.js is untouched.

## Real-speed runs
Earlier in this work: E0 two timeouts (13.1 to 13.2 s per QTE), E7 full route (b15 wait 60.8 s, 280 s total), E1 full route and E0 refuse. Those ran against the previous captions. E1 was rerun at real speed with the final captions: 15 choices (each picked 2 s after it appeared), 222 s total, ended on E1, no errors. E0 and E7 were not rerun at real speed.

## Polish-pass checks (Chromium, in-app)
- B03 split, then the market interlude, then Meera's parcel: PASS. The old choices were gone and inert during the interlude, Space did nothing there, and the b04 panel showed 3 choices.
- Timer bar measured 4 px high.
- Pause for 3 s mid-choice: bar unchanged, clip paused (PASS). Simulated hidden tab for 3 s: bar unchanged, clip paused (PASS; the hidden state was simulated through the page, not a real tab switch).
- 390x844 menu: sound, pause and fullscreen buttons receive hit-tests (PASS).
- Real-speed playthroughs after this pass (no clock acceleration, 0 script or media errors): E0 refuse 41 s, E4 94 s, E5 94 s, E3 stay 142 s, E6 replay 21 s, E2 222 s, E7 281 s with the b15 wait at 60.5 s: PASS. The E1 real-speed run (222 s) predates the polish edits, and the E3 burn variants (alt 1 and 2) were only run in the accelerated harness.
- Firefox, WebKit: NOT available, not run.

## Continuity-pass checks
- 20 accelerated routes plus gallery rerun after the reorder and the ending-clip changes: PASS, 0 script errors, 0 media load errors. E3 burn endings (variants 1 and 2) and the E6 slag variant were reached.
- Longest new caption (b07) at 844x390: caption and both buttons inside the viewport; the page is 6 px taller than the viewport (396 vs 390), a minor vertical scroll that was not measured before this pass.
- Not rerun after this pass: real-speed playthroughs (they predate the reorder), the black E3 screen and the e2 clip in E6 slag by eye, the other four viewports.

## Second continuity pass
- b09_sweep gain restored to .65, as owner heard no problem. Muting is left as an open listening decision.
- Real-speed runs on the final captions, no errors: E3 burn with tin kept (variant 1) 214 s, E1 221 s, E3 burn with tin buried (variant 2) 214 s: PASS. The black-screen E3 and the e2 clip in E6 were not viewed by eye. The 20-route accelerated harness was last run before the b10 and b15 caption edits.
- Frames inspected: b07, b08, b09, b10, p7, p6, b12, b15, e3, e6 (first, middle, last). Details in NARRATIVE_CONTINUITY.md.

## Final media integration (8 new pairs)
- Routes rerun after the swap: 20 routes plus the gallery, all PASS, 0 script errors, 0 media load errors. E3 variants 1 and 2 played e3_burned_flat, the E6 slag variant played e6_quarry_harvest, E7 played e7_collective_exit. A single all-in-one run desynchronised its pick queue, so the routes were rerun in four groups; the cause was not traced.
- `node refs.js`: no unused and no missing media (38 videos, 41 images).
- No runtime reference to the archive folder.
- Dead black-screen code (`ev === null`, `.frame.dark`) removed.
- Real-speed after the swap, no errors: E3 burn with tin kept (E3 variant 1) 210 s, E7 268 s. Not run at real speed: E1, E3 variant 2, E6 slag. Also not run: the 3-choice layout check at the longer b07 and b10 captions, the endings gallery by eye.

## Layout (width x height, emulated)
| Viewport | Result |
|---|---|
| 1440x900 | PASS: frame 16:9, ledger anchored at the frame's bottom-right, 3 choices visible, no overflow |
| 1024x768 | PASS: same checks |
| 768x1024 | PASS: same checks, caption below the frame |
| 390x844 | PASS: caption, ledger, Pause and both buttons inside the viewport |
| 844x390 | PASS: caption sits in a column beside the frame, 3-choice panel fully visible |

At every size the ledger offset from the frame's bottom-right corner measured 1 px on both axes and the page had no horizontal scroll. Not re-run in this pass: keyboard and touch input on every size, the menu and ending cards at each viewport, a disabled-choice panel at 390x844.

## Audio inventory and QA
Method: FFmpeg is not installed. Each clip was decoded in the browser with Web Audio and measured (mono mix, first channel). Nobody listened to any clip, so for every file the columns "unwanted speech", "unwanted music" and "odd sound effects" are UNVERIFIED. Peak values are sample peaks, not true peaks, so the -1 dBTP target is only checked indirectly: every clip except b09_sweep peaks at -5.9 dBFS or lower.

| Clip | Sec | RMS dBFS | Peak dBFS | Decision |
|---|---|---|---|---|
| b00_charter | 4.0 | -34.8 | -20.5 | KEEP, listen pending |
| b01a_water_allocation | 4.0 | -37.7 | -21 | KEEP, listen pending |
| b01_ration_drop | 4.0 | -31.7 | -9.4 | ADJUST (gain 0.85) |
| b02_line4 | 4.0 | -33.2 | -14.3 | KEEP, listen pending |
| b03a_underground_market | 4.0 | -33.9 | -14.3 | KEEP, listen pending |
| b03_short_rations | 4.0 | -36.6 | -17.9 | KEEP, listen pending |
| b04_meera_package | 10.0 | -44.1 | -12.4 | KEEP, listen pending |
| b05_unit4b_vikram | 4.0 | -43.6 | -30.9 | KEEP, listen pending |
| b06_sprout | 10.0 | -47.1 | -27.3 | KEEP, listen pending |
| b07_seed_evidence | 4.0 | -40.7 | -16.3 | KEEP, listen pending |
| b08_meera_panics | 4.0 | -42.9 | -29.7 | KEEP, listen pending |
| b09_sweep | 10.0 | -31.1 | +0.8 | MUTE (source clips) |
| b10_nexus_archive | 4.0 | -35 | -10.8 | KEEP, listen pending |
| b11_badge | 10.0 | -34 | -20.2 | KEEP, listen pending |
| b12_slag_transport | 10.0 | -42.7 | -27.5 | KEEP, listen pending |
| b13_ledger | 10.0 | -38.5 | -14.6 | KEEP, listen pending |
| b14_broadcast | 10.0 | -32.7 | -5.9 | KEEP, listen pending |
| b15_stairwell | 10.0 | -35.8 | -22.1 | KEEP, listen pending |
| e0_unsigned_soil | 10.0 | -44.5 | -17.9 | KEEP, listen pending |
| e1_wild_bloom | 10.0 | -50.9 | -23.6 | KEEP, listen pending |
| e2_one_root | 10.0 | -36.9 | -22.2 | KEEP, listen pending |
| e3_ledger_continues | 10.0 | -48.3 | -35.8 | KEEP, listen pending |
| e4_gilded_cage | 4.0 | -41.9 | -30.5 | KEEP, listen pending |
| e5_certified_yield | 4.0 | -35.9 | -16.5 | KEEP, listen pending |
| e6_second_harvest | 10.0 | -49.2 | -24.5 | KEEP, listen pending |
| e7_collective_exit | 10.0 | -50.1 | -26.1 | KEEP, listen pending |
| intake | 10.0 | -41.1 | -28.7 | KEEP, listen pending |
| p10_biodiversity_collapse | 4.0 | -39.6 | -11.2 | KEEP, listen pending |
| p11_licensed_fresh_food_store | 4.0 | -36.6 | -16.8 | KEEP, listen pending |
| p5_protected_agriculture | 4.0 | -35.5 | -21.5 | KEEP, listen pending |
| p6_middle_class | 10.0 | -35.3 | -13.7 | KEEP, listen pending |
| p7_monthly_rationing | 4.0 | -40.4 | -22.6 | KEEP, listen pending |
| p8_end_of_month | 4.0 | -42.1 | -21.8 | KEEP, listen pending |
| p9_nutra_factory | 4.0 | -38.2 | -25.6 | KEEP, listen pending |
| x_obedience | 4.0 | -27.5 | -8 | ADJUST (gain 0.55) |
| x_tallyman | 4.0 | -26.9 | -13.1 | ADJUST (gain 0.5) |
| audio/menu.mp3 | 55 | about -14.5 before the volume cut | not measured | ADJUST (volume .35, 1.5 s tail fade) |

Findings:
- b09_sweep peaks at +0.8 dBFS, so its source is clipped. No declipping tool is available here. Lowering gain would not repair it, so the clip is now muted (volume 0) and the sweep plays in silence. The video file itself is unchanged in `videos/`. If the clip sounds fine to a human, set `b09_sweep` back to a gain in `VOL` in game.js.
- Levels run from about -51 dBFS RMS (quiet endings e1, e3, e6, e7) to about -27 dBFS (factory and office). The spread is kept on purpose.
- No clip ends in a hard cut by level.
- During a crossfade the outgoing clip fades its own volume over about 0.7 s. Mute zeroes every clip and the menu music. Pause and a hidden tab pause the clip, and the menu music pauses when the tab is hidden.
- Environment beds, separate effects layers and per-scene music were not added: the project has no such files, and generating or downloading them is out of scope without approval. Missing sounds that would help: a low industrial drone for the menu, water filling a metal container, a stamp on paper, a tin opening, boots and radio noise for the inspection, a crowd fading to silence for E7. Silence stays where nothing suitable exists.
- No master volume slider exists, and none was added.

Needs a human listen: all clips for stray speech or music, b09_sweep (decide mute or keep), the four attenuated clips, the quiet endings, and the menu loop point.

## Console and network
No page errors, unhandled rejections or media load failures in any scripted run.

## Deployment folder
The workflow now copies only the runtime files into `_site`. A local copy built the same way has 89 files and about 154.4 MB (147 MiB). Every URL in index.html, style.css and game.js is relative, so the /AGC-Game/ base path works. The workflow itself has not run on GitHub.

## Not covered
Firefox, Safari/WebKit, real touch devices, screen readers, a real-speed run of every route, and listening to any audio.

## Final closure pass
Run against the exact final files (index.html, style.css, story.js, game.js and the 38 videos and 41 images in the repo).

**Routes.** The all-in-one harness (20 routes plus gallery) PASSED with 0 script errors, 0 media errors and 0 SYNC errors. Endings reached: E0 (refuse, two timeouts, slow), E1, E2, E3 stay, E3 variant 1, E3 variant 2, E4, E5 (three routes), E6 floor, E6 slag, E7 (two routes), plus the three negative checks (E7 blocked by the buried tin, no E6 after a tin-kept burn, locks). Loaded media confirmed per route: e3_burned_flat for both burns, b12_slag_transport then e6_quarry_harvest for the slag replay (no indoor footage before the quarry ending), e7_collective_exit for E7, no b00_charter load on Refuse.

**Real speed, no errors:** E0 refuse 41 s, E1 221 s (15 choices), E3 burn with tin buried 215 s, E6 slag replay 9 s. Earlier in this pass at real speed: E3 burn with tin kept 210 s, E7 268 s. Timer lengths unchanged: 12.5 s (13.1 s measured with the close-out), 23 s slow, 60 s and 108 s for b15.

**Harness desynchronisation.** The first all-in-one run after the media swap sent picks to the wrong beats (a pick for one beat arrived at another, 16 pick-not-live errors) and ran for over ten minutes. It did not reproduce in the next all-in-one run, nor in the grouped runs, nor in a final all-in-one run with a new guard (SYNC check at each route start that no run is still active and no choice panel is open). The server already sends no-store, so a stale file is excluded. run() resets state and hides the end card synchronously, ending() clears the playing flag before showing the end card, and the harness picks per choice call, so no production race was found by reading or by testing. Verdict: harness or test-environment defect, cause not confirmed, no production defect found. Separate confirmed harness defect, fixed: the real-speed intro clicked Next a fixed six times, and a lost click stalled the run on the storyboard. It now clicks until the storyboard navigation closes.

**Responsive (Chromium emulation, b10 caption, the longest).** 1440x900, 1024x768, 768x1024, 390x844: caption, choices and ledger all inside the viewport, no page overflow, ledger 1 px from the frame corner. 844x390: page 7 px taller than the viewport (397 vs 390), as in the earlier pass. Three-choice b04 panel at 844x390: choices 55 to 304, buttons inside the viewport; at 390x844: 283 to 532. The ledger was not moved or resized. Ending gallery with all eight tiles unlocked rendered correctly at 800x600 and all eight posters loaded at 1280 px.

**Audio of the eight new videos (measured, not listened to).** RMS and sample peak in dBFS: b00_charter -47.4 / -33.7, b07_seed_evidence -43.1 / -16.6, b10_nexus_archive -36.6 / -19.1, b12_slag_transport -32.4 / -19.9, e3_burned_flat -30.2 / -11.1 (a transient near -23 dBFS RMS in the first 0.1 s), e6_quarry_harvest -44.8 / -20.1, e7_collective_exit -39.2 / -21.0, p6_middle_class -43.2 / -15.5. None clips. Unwanted generated speech, music and distracting effects are UNVERIFIED because nobody listened. b09_sweep stays at gain .65 pending a listening comparison.

**Deployment.** The workflow's assembly steps reproduced locally: 89 files, 154,420,258 bytes. Served from a /AGC-Game/ subpath, the menu, intake and the first clip loaded with no failed requests. The GitHub workflow itself has not run.

**style.css.** git diff against HEAD is empty. The CSS changes made earlier in the work are already in the committed "update 1.0", and the only rule added this session (.frame.dark) was added and then removed, so the net change is zero.

## Release candidate pass
Run against the exact release candidate files (story.js with the new b05, b10 and b06_warm captions).

**Routes.** The all-in-one harness (20 routes plus gallery) PASSED: 0 script errors, 0 media errors (335 media loads checked). Endings reached as expected: E0 (refuse, two timeouts, slow), E1, E2, E3 stay, E3 burn variant 1 and 2, E4, E5 (three routes), E6 floor, E6 slag (E6 variant 1), E7 (two routes), plus the negative checks (E7 blocked after burying the tin gives E1, locks, E7 needs honest gives E5, no E6 after a tin-kept burn). `node refs.js`: 38 videos, 41 images, none unused, none missing.
**Not re-run at real speed in this pass.** The caption edits do not touch timers or branching, so the earlier real-speed runs (E0, E1, E3 burn, E6 slag replay, E7) were not repeated. The harness does not log caption text, so the three new captions were verified from story.js and the contact sheet, not from a captured in-run caption.

**Posters and frames.** All 41 posters viewed in contact sheets and p6 and p11 at full size: no AGC lettering. Mid-frame sheets of the clips rendered only 12 of 38 clips in the capture; those 12 show none. The remaining clip frames are not ruled out.

**Evidence folder** (outside the runtime): E:/Github/AGC-Game_archive/2026-12-06_final-revision/qa_evidence/ holds 4 contact sheets (44 screens in narrative order, scene ID and exact caption, the three E3 and E6 variants included) and four first-paint layout captures. Per-ending and per-beat in-game screenshots were not saved as separate files.

**Limitations.** Audio was measured, never listened to. Chromium only: no Firefox, Safari or physical device. The GitHub workflow has not run. 844x390 still overflows the page by 7 px.

## Live QA follow-up
**Confirmed runtime failure (desktop):** leaving the fade overlay on and showing the end card gives a black screen (fade z-index 7 above #end z-index 5). On mobile widths #end is z-index 8, so the card showed but the ending video stayed black behind the overlay. Cause: act0 leave() calls fade(true) before ending(0) and nothing cleared it. **Fix:** ending() removes the overlay before the clip. After the fix, in the real game at 1280x720 and in the narrow pane, the e0 clip played, fade opacity was 0, and the "The Unsigned Soil" card was visible.
**Keyboard hint:** now built from enabled options. Checked in the live page: B10 without evidence, B12 without trust and B14 without data show "2"; with all enabled they show "1-2" or "1-3".
**Captions only:** b10 (case open on its own seed records, so the label seen at b07 is a different document), E6 slag replay (recollection), b13 (named means broken the Charter, loses wage and the right to buy food and water). No media, timer, ending or mechanic change.
**Regression:** 20 routes plus gallery, 0 script errors, 0 media errors, same endings as before. Real speed E1: 221 s, E1 reached, 0 errors. E1 card checked in the live page.
**Source-level risk, not confirmed:** the b10 clip shows a label inside Meera's case whatever the player did at b07; the caption now separates it from the b07 label but the footage was not changed.

