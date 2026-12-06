# Story branch map

Checked against `run`, `storyboard`, `act0`, `act1` and `act2` in game.js.

## Actual gameplay sequence
```
Name stamp
INTRO (Next / Skip intro, player-paced)
  1 clip  p10 biodiversity collapse   2043. The soil is failing.
  2 clip  p5  protected agriculture   fenced inside NEXUS greenhouses
  3 clip  p9  NUTRICELL factory       dense blocks in kraft paper, sold by the month
  4 still p2  household bill          wages buy only so many blocks
  5 still p3  Charter                 sign over every seed and harvest
  6 still p4  neighbour               "Sign it..."
b00 Charter, decided over the p3 still (the clip shows the signing, so it plays only after Sign): sign | refuse ─ refuse, or 2 timeouts ──────────────► E0
b01 monthly NUTRICELL purchase (sign only)
  ctx b01a water is sold separately                (no choice)
  ctx p7  household splits the month's blocks      (no choice, ~4-6 s)
  ctx p8  day 26, barely anything left             (no choice)
b02 Old Miller collapses (short rations, long shifts), Supervisor Vane: feed | stop
b03 coworker's tin empty: share (sets `shared`) | keep
  ctx b03a underground market, real fruit          (no choice; line changes if you shared at b03)
b04 Meera's parcel: hide | report | dump
      report ─► tally ─► E4        dump ─► obey ─► E5
      hide: trust +25
b05 Vikram, the guava: share, "Share it. Tell him where it came from." (honest, vikram +20) | eat (vikram −40)
── act 2 (also the "jump" entry) ──
 if a replayable seed is saved: b06_warm ─► E6 (floor: b06_sprout clip; slag: b12_slag_transport clip, then e6_quarry_harvest)
b06 sprout (ready +25)
b07 torn label in Meera's rectangular case: keep the label (hide, awake +2) | burn the evidence (locks "copy" at b10)
b08 Meera: grace (trust +15, solidarity +1) | away (trust −30)
b09 sweep: slip | stay            stay ─► E3
b10 restricted NEXUS archive, Meera inside: copy (needs awake ≥ 2; data, ready +25) | leave
  ctx p6  middle-income table                      (no choice)
  ctx p11 licensed fresh produce and clean water   (no choice)
b11 badge: refuse (noTools) | buy (trust −20)
b12 truck (caption notes Meera's word if you gave grace at b08): bury (needs trust > 20; smuggled, ready +20) | keep
b13 ledger (ready += solidarity × 10, cap 100)
b14 broadcast: cast (needs data) | silent
b15 stairwell: surrender | burn | timeout = wait
```
16 decision beats and all QTEs are unchanged. The 6 interludes have no timer and no choice. p12 (counterfeit nutrition) was removed from the game.

## Final ending conditions

| End | Title | Condition (from game.js) |
|---|---|---|
| E0 | The Unsigned Soil | refuse at b00, or two timeouts at b00 |
| E1 | The Wild Bloom | b15 not E7/burn, ready ≥ 75, smuggled (buried at b12), broadcast |
| E2 | One Root in the Dust | b15 not E7/burn, ready ≥ 40, smuggled (no broadcast or ready < 75) |
| E3 | The Ledger Continues | stay at b09 (text: seed waits under the floorboard); or burn the flat at b15: alt 1 if the tin was kept (sprout burned), alt 2 if the tin was buried at b12 |
| E4 | The Gilded Cage | report Meera at b04 |
| E5 | Certified Yield | dump at b04; or b15 fall-through (not buried, or ready too low) |
| E6 | The Second Harvest | start a new run while a replayable seed is saved |
| E7 | The Unarmed Procession | b15 timeout (wait) + honest + grace + noTools + tin NOT buried |

## Ending footage per variant
E3 stay at b09 plays the original e3 clip (intact room, floorboard). E3 burn variants 1 and 2 play e3_burned_flat (the burned room). E6 floor variant plays the e6 clip; the E6 slag variant plays e6_quarry_harvest. E7 plays e7_collective_exit. Unlock conditions are unchanged. The mapping is `ENDVID` in story.js.

## b15 caption
If the tin was buried at b12 the caption says the tin in your hands is empty and the sprout is under the slag, because the b15 clip shows a round tin in every branch.

## E3 / E6 continuity
- Stay at b09: seed stays under the floorboard, so a saved `floor` seed enables E6 ("Someone lifted your floorboard…").
- Burn flat with the tin buried (alt 2): the buried tin survives, so a saved `slag` seed enables E6 variant ("Someone dug under the slag…", caption "The soil under the slag is already warm").
- Burn flat with the tin kept (alt 1): the sprout is destroyed, text says so, nothing is saved, and the next run is a normal run (tested: it does not become E6).
- Old saves holding `true` are read as `floor`.

## E7 with and without the retained sprout
With the tin kept and the b15 wait left to run out: E7. After burying the tin at b12 the same route reaches E1 (or E2) instead; tested both.

## Variables
- `compliance`: incremented, saved in the jump checkpoint, never read by an ending. Kept as legacy state; see OPEN_QUESTIONS.
- `vikram`: changes the b15 caption; also saved in the checkpoint.
- Others gate choices or endings as listed above. Thresholds live in `RULES` in story.js.
