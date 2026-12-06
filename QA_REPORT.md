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
- Real-speed E0, E3, E4, E5, E6, E7 and E2 playthroughs after this pass: NOT run. Only the accelerated harness, which reached all eight endings, and the earlier real-speed E1 (before this pass).
- Firefox, WebKit: NOT available, not run.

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
| b07_torn_label | 4.0 | -40.7 | -16.3 | KEEP, listen pending |
| b08_meera_panics | 4.0 | -42.9 | -29.7 | KEEP, listen pending |
| b09_sweep | 10.0 | -31.1 | +0.8 | MUTE (source clips) |
| b10_archive | 4.0 | -35 | -10.8 | KEEP, listen pending |
| b11_badge | 10.0 | -34 | -20.2 | KEEP, listen pending |
| b12_truck3 | 10.0 | -42.7 | -27.5 | KEEP, listen pending |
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
| e7_unarmed_procession | 10.0 | -50.1 | -26.1 | KEEP, listen pending |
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
The workflow now copies only the runtime files into `_site`. A local copy built the same way has 85 files and 153,364,578 bytes (146.3 MiB). Every URL in index.html, style.css and game.js is relative, so the /AGC-Game/ base path works. The workflow itself has not run on GitHub.

## Not covered
Firefox, Safari/WebKit, real touch devices, screen readers, a real-speed run of every route, and listening to any audio.
