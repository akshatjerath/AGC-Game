# QA report (corrective pass)

All testing in the in-app Chromium (emulated viewports). No Safari, Firefox, or real phone/tablet testing was done.

## Scripted routes (fast clock, real media): 20 routes + gallery
All reached the expected ending; 0 script errors; 0 media errors (every load readyState ≥ 2, no muted-retry).
The original 16 pass again, plus 4 new: burn with tin buried → E3 alt 2; replay after it → E6 slag variant; burn with tin kept → E3 alt 1; replay after that → normal run (E0), not E6.
Locks verified again: copy (awake < 2), bury (trust ≤ 20), cast (no data). E7 with the tin kept → E7; with the tin buried → E1.

## Actual-speed runs (no clock acceleration; one pick 1.5 s after each choice appears)
| Route | Result |
|---|---|
| E0 two timeouts | each QTE 13.2 s and 13.1 s (12.5 s + 0.52 s close-out); E0; 67 s total including 3 intro clips and 3 still steps |
| E7 full route (all 16 beats, all interludes) | 280 s total; b15 wait 60.8 s (60 s timer); E7 |
| E1 full route (longest branch, 15 choices) | all 6 interludes and all 3 intro clips played in order; E1; no errors |
| E0 refuse | intro clips p10, p5, p9 played; E0 |
Slow-mode timers (23 s / 108 s) were re-run only in the accelerated harness; the formula (×1.8) is unchanged.
Timer baseline unchanged: 12.5 s normal, 60 s b15.

## Layout
Desktop 1440×900, mobile 390×844 (intro clip + caption, interlude clip + caption) and landscape 844×390 (interlude) render correctly; the choice panel, its position and size are untouched. In landscape the caption sits below the visible frame at that height, as before this pass (pre-existing layout behaviour; not changed).

## Console / network
No page errors or unhandled rejections in any run (`__errs` empty).

## Audio
- Method: no FFmpeg on this machine; clips decoded in the browser (Web Audio) and measured (RMS, peak, head/tail level). I could not listen, so dialogue and music content were NOT verified by ear.
- Levels (RMS dBFS): domestic/quiet scenes −40 to −50 (e1, e7, e6, e3 lowest); factory/office −27 to −36. Spread ~24 dB, intentionally preserved.
- No clip ends in a hard cut (tail within ~6 dB of the preceding 400 ms; fade-ins present on b14, e6).
- Peak: b09_sweep reaches +0.8 dBFS (clipping at source).
- Applied: playback gain only reduces, never boosts (HTML media volume ≤ 1): x_tallyman 0.5, x_obedience 0.55, b09_sweep 0.65, b01_ration_drop 0.85.
- Transitions: the outgoing clip now fades its own volume over ~0.7 s during the crossfade (was full level for 0.95 s).
- Menu loop: menu.mp3 (55 s) ends at about −16 dB and restarts from silence; it was also ~20 dB hotter than the clips (−14.5 dBFS RMS). Volume lowered .55 → .35 and the last 1.5 s fades, so the loop point no longer clicks.
- Pause/mute: mute zeroes clip and music volume; per-clip gain is reapplied on unmute. Pause pauses the current clip; interlude timers are pause-aware.
- Remaining limits: quiet endings (E1/E3/E6/E7) cannot be raised without WebAudio gain; unwanted AI dialogue or music in the clip soundtracks is unchecked by ear.

## Not covered
Real-device touch, Safari/Firefox, screen readers, a full unaccelerated run of every route (only E0, E7, E1 were run at real speed; the rest were accelerated).
Design-hook notes on index.html (decorative `alt=""` img with a runtime src, fonts, panel nesting) are known and left as they were.
