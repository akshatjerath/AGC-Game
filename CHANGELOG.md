# Changelog

## Live QA follow-up
- Fixed: the black fade overlay stayed on after E0 (refuse, double timeout). ending() now clears it. On desktop the overlay (z-index 7) sat above the end card (z-index 5), so the card was hidden.
- Fixed: the keyboard hint now lists the real enabled keys (B10 without evidence, B12 without trust and B14 without copied records say "2", not "1").
- Captions: b10 says the case is open on the archive's own seed records (separate from the b07 label); the E6 slag replay reads as a recollection; b13 says what being named costs. Timers, endings, media and mechanics unchanged.

## Release candidate
b05 choice now reads "Share it. Tell him where it came from." (effects unchanged). b10 caption names the BIOSEC sweep, the restricted archive and the seed-reproduction records. The E6 slag replay caption links the third truck to the earlier buried tin. b07 ownership left unestablished on purpose. No mechanics, media or timings changed.

## Final narrative closure
NEXUS BIOCORP replaces AGC and the Group everywhere on screen (menu, intake stamp, captions, endings). Character roles introduced in b00, b02, c_market, b05, b10. b00 decided over the Charter still, clip only after Sign. 'Citizen Citizen 404' fixed. b06_warm uses the slag transport clip in the slag replay. Captions for b05, b07, b08, b09, b10, b12, b14, b15 and the E3 slag ending rewritten. Dead black-screen code removed. QTE timings and ending conditions unchanged. Harness gains a guard that flags a route starting while a previous run is active.

## Final media integration
Eight new image and video pairs installed (b00_charter, p6_middle_class, b07_seed_evidence, b10_nexus_archive, b12_slag_transport, e3_burned_flat, e6_quarry_harvest, e7_collective_exit). References updated in story.js, the two ending variants use their own clips, the black-screen code is removed, and the retired files are archived outside the repo. Captions for b07, b10 and b12 rewritten to match the clips. No QTE timing or ending condition changed. Details: ASSET_MANIFEST.md.

## Continuity pass
Reordered the early interludes (b01, water, p7, p8, then b02), rewrote captions and two b07 choice labels, added conditional b15, b12 and b14 captions, black-screen E3 burn endings and an existing quarry clip for the E6 slag variant, and changed the last E4 line. Table and open questions: NARRATIVE_CONTINUITY.md. No QTE, decision, ending condition or media file changed.

## Polish pass
- Stale choices: the choice panel and the intro Next/Skip block are now `inert` and emptied whenever they are not in use, so interludes hold no focusable or clickable old buttons.
- Keyboard hint is contextual: Space and Next during the intro, the number keys during a choice, only Pause elsewhere.
- Timer bar is 4 px (was 2 px) with a stronger track. Position and durations are unchanged.
- Timers: a QTE no longer loses time when the tab returns from hidden (a long frame gap is ignored), and `sleep` ignores gaps over 1 s. A hidden tab pauses the clip and the menu music and resumes them when it is visible and the game is not paused. A clip that finishes loading while paused or hidden no longer starts playing.
- Mobile: the sound, pause and fullscreen controls sit above the full-screen menu overlay.
- Captions: b01 (you buy what your wages cover and it must last the month), b02 choice ("Stop the belt. Call for medical help."), b05 (real fruit, you can keep the seed either way), b07 (the label explains why licensed seeds cannot reproduce), b10 (seed programme records), b11 (Meera will hear who bought it), b14 choice ("seed records"). Two small memory lines: sharing your ration at b03 changes the market interlude, and protecting Meera at b08 changes the b12 caption. New state flag `shared`.
- b09_sweep audio muted because the source clips and cannot be repaired here.
- Not done: the optional "Your decisions" ending summary, new audio layers (no assets), a master volume control.

## Final release QA (2026-12-06)
- `.github/workflows/static.yml` now copies only runtime files into `_site` and uploads that folder. Dev reports are no longer published.
- p1_field and p12 counterfeit nutrition archived and removed from production. New p3 charter image installed.
- Landscape layout: below 520 px height the caption moves into a column beside the frame so a second line is no longer cut off. Portrait and tablet layouts are unchanged.
- Menu tag line and footer hint rewritten; boardImg gets a data-URI placeholder src.
- Reports and README updated to the actual state. Checked layouts at 1440x900, 1024x768, 768x1024, 390x844 and 844x390, and re-ran the 20-route harness.
- No QTE timing, choice panel or ending logic changed. No new media. No commit, push or deploy.

## Corrective pass
NUTRICELL is a solid compressed block bought monthly with wages. Households divide it across the month. It is not a subscription, and water is bought separately.

- Intro is three clips (p10, p5, p9) and three stills (p2, p3, p4), advanced with Next or Skip intro.
- Six interludes with no choice and no timer (p7, b01a, p8, b03a, p6, p11), each capped at 5.5 s.
- Captions rewritten for b01 to b06, b11, the storyboard and the endings. Old Miller collapses from short rations and long shifts.
- E4 promotion buys fresh produce and clean water. E5 is continued employment and dependence. E1 caption matches the clip.
- E3 burn text depends on whether the tin was buried. Only a surviving seed is saved for E6, and E6 has a slag variant.
- Audio: gain reduced on four loud clips, outgoing clip fades during crossfades, menu music lowered with a faded loop tail.
- Code: `ctx()` for interludes, the storyboard accepts clips, `ending(i, alt)` takes a variant.

## Earlier pass
Title and 2043 alignment, E0 in second person, b15 caption variant, E7 requires the tin not buried, 12 scene replacements, mobile and landscape fixes, storyboard Skip fix.
