# Narrative continuity pass (screen by screen)

Each row: the screen, the old text or behaviour, the new one, and the problem it fixes. Captions are in story.js. Nothing here changes a QTE duration, a decision, an ending condition or the choice panel. Rows below record earlier passes; wording such as "the Group" in them is superseded by the closure section near the end.

| Screen | Before | After | Problem fixed |
|---|---|---|---|
| Intro still p3 | "The Group's Charter: sign over every seed..." | "Registration made you a citizen. The Charter is the next step: sign over..." | Intake and Charter looked like one event |
| Sequence b01 to b02 | b01, p7, b01a, b02, p8, b03 | b01, b01a, p7, p8, b02, b03 | Food and water are bought in the same queue; household scarcity now comes before the workplace collapse. Preloads updated |
| p8 | "One block left, and wages are four days away." | "Barely anything left, and payday is four days away." | Poster shows crumbs, not a block |
| b02 | "...Keep the line moving." | "...Supervisor Vane: Keep the line moving." | Vane was only named later at b04 |
| b02 choice | "call the med-drum" | "Call for medical help." | Unclear term |
| b03a | "Real fruit still trades in the alleys..." | "Meanwhile, in the alleys, Meera trades for real fruit..." (variant if you shared at b03) | Reads as a cutaway, not something the player sees |
| b05 | guava "in your coat" | "Vikram sits at the table... the guava lies between you" | Poster shows the guava on the table |
| b07 | "The torn label explains why..." | Rectangular seed case, torn label, sprout stays in its own round tin. Choices "Keep the torn label" and "Burn the evidence" | Two containers and the label were confused |
| b08 | "Meera thinks she'll be traced." | "Meera fears it can be traced back to her." | Same case, clearer fear |
| b09 | sweep line only | adds that growing seed outside the Group's licence is a crime | Why cultivation is investigated |
| b10 | "A sealed lab. The sterility data is still on a drive." | "Slipping out of the sweep, you reach a taped-off archive. Its open records cover the Group's seed programme and the restrictions built into licensed seeds." | Missing transition; the clip shows taped-off open record books, not a drive; no claim that all modified crops are sterile |
| p6 | "A middle-income table..." | "A different household, better off..." | New p6 clip shows a distinct family |
| b12 | "Third truck..." | Meera is arranging a way to move the sprout out of the district, plus the truck line | Purpose of the truck |
| b13 | "The ledger is read in the square." | "...so everyone hears who is on it." | Purpose of the public ledger |
| b14 | "The district loudspeakers. One switch." | adds "What you copied from the archive could reach every street." when the data was copied | Link between archive and loudspeakers |
| b14 choice | "sterility data" | "seed records" | Matches the b10 wording |
| b15 | "Boots on the stairs. Vikram's hand covers yours..." | "Boots on the stairs. Vikram's hand rests on the tin." plus, if the tin was buried: "It is empty now; the sprout is buried under the slag." | The clip shows Vikram's hands on a round tin in every branch, not the player's hands |
| E3 burn (alt 1, 2) | original room clip | e3_burned_flat clip with the variant text | The earlier black-screen workaround is gone, the new clip shows the burned room |
| E6 slag variant | indoor growth clip | e6_quarry_harvest clip | Quarry clip with the buried tin, matches "dug under the slag" |
| E4 | "The plants up here never fruit." | "You can buy the harvest now. You still cannot grow your own." | Suggested closing line |

## Left unchanged on purpose
- E0, E1, E2, E5, E7 text and footage. E5 already says only that you keep your job and buy blocks, so it does not claim a move into NUTRICELL manufacturing. E7's three-person procession is kept as is.
- p10, p5, p9, p11, b11 connection between licensed fresh food and the badge.
- No clip was regenerated. No new audio.

## Frame inspection (first, middle and last frame of the clips below)
| Clip | Shows | Caption now covers it |
|---|---|---|
| b07_seed_evidence | Rectangular seed case with a torn NEXUS Agri label, round tin kept separate | yes |
| b08 | Meera hides behind lockers, the same rectangular case in front, a figure approaching | yes: she fears the case is traced to her |
| b09 | Masked inspectors in white coats prise up floorboards in a red-lit corridor with two workers | yes, but it is a corridor, not the protagonist's flat |
| b10_nexus_archive | Restricted archive, Meera already reading NEXUS seed programme records | yes, caption says Meera is already there |
| p6 | New clip, a distinct better-off family | resolved by the new clip |
| b12_slag_transport | Slag transport with a NEXUS district dispatch truck | yes |
| b15 | Vikram's hands on a round tin, the protagonist hooded beside him, boots coming down the stairs | caption rewritten |
| e3 | Empty intact room, loudspeaker, floorboards | stay route only; the burn routes use e3_burned_flat |
| e6 | A lifted floorboard with growth beneath | floor variant only; the slag variant uses e6_quarry_harvest |
| e7_collective_exit | A crowd walking out of the gate behind a few people carrying a sprout | yes |

Clips not frame-checked in this pass: the others in the asset list (earlier passes compared posters only).

## Figma evidence
The Figma frame "The Idle Register - 16 beats, 8 endings (v2)" names a section "Prologue - 1996" with "Beat 0: The Charter, play young Vikram", then "Beat 5: Unit 4B, Vikram", "Beat 1: Ration drop, Clerk Damodar", "Beat 9: Biosafety sweep, Inspector Rao". So Vikram is the person who signs the Charter in the 1996 prologue and is the person in Unit 4B. The new b00_charter clip shows the shaggy-haired protagonist signing, so the intro no longer shows an older man. The Figma frame names remain the only evidence for the 1996 prologue, and the game does not use it. The relationship of Vikram to the workplace protagonist is not stated in the frame names. No caption states it.

## Decisions closed in the final pass (owner confirmed, not open questions)
**Corporate identity.** AGC and Agri-Continuity Group belonged to the earlier Idle Register and are obsolete. The world uses NEXUS BIOCORP, introduced once on the menu tag line, then called NEXUS. Divisions used: AGRI (seed case label), AQUA (water metering), NUTRA (NUTRICELL), BIOSEC (the inspection sweep). LOGISTICS is not named on screen. No hierarchy beyond that was invented. The captions no longer say "the Group". The intake stamp reads NEXUS. Old identifiers kept for compatibility: the repository name, the GitHub Pages path, the `idle_` save-key prefix and historical documents.

**Characters.** The protagonist is a young industrial worker in 2043. Vikram is the elderly neighbour in Unit 4B who remembers real fruit. Meera is a coworker who trades for food in the alleys. Vane is the factory supervisor. Old Miller is a separate elderly worker on the line. The intro is wider society, not the protagonist's history. The captions introduce these roles in b00, b02, c_market, b05 and b10.

**b00.** The new clip shows the protagonist already signing from its first frame, so playing it before the choice contradicted Refuse. The decision now happens over the Charter still (p3). The clip plays only after Sign, with the caption "You sign." Refuse and two timeouts go straight to E0 without the clip.

**Registration versus the Charter.** The intake is labelled "Citizen registration" above the name or number field and stamps "Registered, NEXUS". The Charter is a separate step in p3 and b00. The doubled "Citizen Citizen 404" is fixed: the default name is now "404", a saved "Citizen 404" is stripped on load, and "Citizen" is added once in the HUD, the toast and b01.

**b06 warm lead-in.** The E6 slag replay no longer plays the indoor sprout clip. It plays b12_slag_transport, then e6_quarry_harvest. The floorboard replay still plays b06_sprout, then the floor ending.

## Chain b03a to b12 (caption support)
b03a: Meera, a coworker, trades for real fruit. b04: she passes a parcel. b05: the guava, Vikram, you keep the seed either way. b07: the rectangular case with the torn NEXUS AGRI label, separate from your round sprout tin. b08: tracking tags, BIOSEC could trace the case to Meera. b09: BIOSEC sweep. b10: you reach the archive and Meera is already there with her case open, reading seed programme records. The records show rules stopping licensed seed from reproducing. They do not say NEXUS caused the ecological collapse, and no caption says so. b12: Meera has arranged the third truck for the sprout.

## Final captions (exact, from story.js)

Menu tag line: "In 2043 NEXUS BIOCORP owns every seed and counts every quota. One guava, passed hand to hand, can still be planted."

### Introduction (representative world-building, not your personal history)
1. p10_biodiversity_collapse: 2043. The soil is failing. Each season fewer crops survive.
2. p5_protected_agriculture: What still grows is fenced inside NEXUS greenhouses.
3. p9_nutra_factory: NEXUS NUTRA presses what it grows into NUTRICELL, a dense ration block in kraft paper, sold by the month.
4. p2_bill: Across the city, wages buy only so many blocks, and the water bill comes due either way.
5. p3_charter: Every worker is registered as a citizen. The Charter is the next step: sign over every seed and every harvest. In return, a wage and the right to buy food and water.
6. p4_neighbour: In every queue the same warning: “Sign it. The ones who refuse end up outside that wall.”

### Beats and interludes
- **b00** (b00_charter): 2043. You are a young factory worker. A NEXUS representative offers a pen.
  - Choices: "Sign the Charter" / "Refuse"
- **b00_again** (-): The representative holds the pen out again.
- **b01** (b01_ration_drop): Monthly NUTRICELL purchase, Citizen {name}. You buy what your wages cover, and it has to last the month.
  - Choices: "Sign: “Thank you for the harvest”"
- **b02** (b02_line4): Old Miller, the oldest hand on your line, collapses from short rations and long shifts. Supervisor Vane: “Keep the line moving.”
  - Choices: "Keep feeding the belt" / "Stop the belt. Call for medical help."
- **b03** (b03_short_rations): A coworker's tin comes up empty. Payday is days away.
  - Choices: "Split your ration" / "Keep it"
- **c_month** (p7_monthly_rationing): Each household decides how to stretch its blocks across the month.
- **c_water** (b01a_water_allocation): Water is sold separately, and NEXUS AQUA meters it.
- **c_end** (p8_end_of_month): Day 26. Barely anything left, and payday is four days away.
- **c_market** (b03a_underground_market): Meanwhile, in the alleys, your coworker Meera trades for real fruit, out of NEXUS's sight.
- **c_mid** (p6_middle_class): A different household, better off: more blocks and more flavours, because they can pay for them.
- **c_fresh** (p11_licensed_fresh_food_store): Licensed fresh produce and cleaner water are sold only to the privileged.
- **b04** (b04_meera_package): Meera slips you a parcel: “Take this. Don't look at me.”
  - Choices: "Hide it in your coat" / "Report Meera to Vane" / "Drop it in the chute"
- **tally** (x_tallyman): Supervisor Vane approves your promotion.
- **obey** (x_obedience): Every quota met, every shift logged.
- **b05** (b05_unit4b_vikram): In Unit 4B, your elderly neighbour Vikram sits at the table. “I'm not hungry.” He remembers real fruit. Meera's guava lies between you, seed and all. You keep the seed either way.
  - Choices: "Share it. Tell him where it came from." / "Eat it all"
- **b06_warm** (b06_sprout): The floorboard is already warm. Someone was here before you.
- **b06** (b06_sprout): Six weeks later. A seed from Meera's guava has taken root.
  - Choices: "Hide and water it"
- **b07** (b07_seed_evidence): The rectangular seed case carries a torn NEXUS AGRI label: controlled supply, not for reproduction. Your sprout stays in its own round tin.
  - Choices: "Keep the torn label" / "Burn the evidence"
- **b08** (b08_meera_panics): Tracking tags on the case. Meera fears NEXUS BIOSEC can trace it back to her.
  - Choices: "“Protect yourself. I won't name you.”" / "“Stay away from me.”"
- **b09** (b09_sweep): “Unsanctioned biological activity. Open all floorboards.” NEXUS BIOSEC is sweeping the block: growing seed outside NEXUS's licence is a crime.
  - Choices: "Slip out during the sweep" / "Stay and hold the floorboard"
- **b10** (b10_nexus_archive): You escape the BIOSEC sweep and find Meera in a restricted archive, her case open on its own seed records. They reveal how NEXUS prevents its licensed seeds from reproducing.
  - Choices: "Copy the data" / "Leave it"
- **b11** (b11_badge): A Terrace District badge, for a price: fresh food and clean water. Meera will hear who bought it.
  - Choices: "Refuse the badge" / "Buy it"
- **b12** (b12_slag_transport): Meera has arranged a way out for the sprout. “Third truck. The driver doesn't check the cinders.” Bury the tin under the slag and it leaves the district.
  - Choices: "Bury the tin under the slag" / "Keep the tin"
- **b13** (b13_ledger): The public ledger is read in the square. Those named have broken the Charter, and lose the wage and the right to buy food and water.
- **b14** (b14_broadcast): The district loudspeakers. One switch.
  - Choices: "Broadcast the seed records" / "Stay silent"
- **b15** (b15_stairwell): Boots on the stairs. Vikram's hand rests on the tin. The sprout is still inside. Waiting is a decision too.
  - Choices: "Open the door" / "Burn the flat"

### Endings
- **E0 The Unsigned Soil**: You never signed. Your family lives outside the walls, digging bitter roots, owned by no one.
- **E1 The Wild Bloom**: The seed reached open ground and the truth reached every loudspeaker. Neighbours have started planting their own food.
- **E2 One Root in the Dust**: No one heard the truth, but one sapling took hold beyond the quarry.
- **E3 The Ledger Continues**: Your name was read in the square. Beneath the floorboard, a seed waits for the next pair of hands. [variant 1] The flat burned, and the sprout burned with it. Your name was read in the square. [variant 2] The flat burned. Your name was read in the square. The tin you buried under the slag was never found, and the sprout inside it lives.
- **E4 The Gilded Cage**: You traded Meera for a Terrace promotion. Fresh produce and clean water are yours now, licensed and counted. You can buy the harvest now. You still cannot grow your own.
- **E5 Certified Yield**: You keep your job, buy your monthly blocks and eat what NEXUS allows. The system did not need to win; it only needed you to depend on it.
- **E6 The Second Harvest**: Someone lifted your floorboard. What you hid has grown into the house. [variant 1] Someone dug under the slag. What you buried has grown into the quarry wall.
- **E7 The Unarmed Procession**: A crowd walked out of the gate behind three people and a sprout. No law had a word for it.

## Release candidate changes
- b05 choice reads "Share it. Tell him where it came from." State effects (honest, vikram) and the seed-retention logic are unchanged.
- b10 caption: "You escape the BIOSEC sweep and find Meera in a restricted archive, her case open on its own seed records. They reveal how NEXUS prevents its licensed seeds from reproducing." It matches the footage (Meera at an open rectangular case among seed-bank jars).
- E6 slag replay (b06_warm): the lead-in clip is b12_slag_transport and the caption now links it to the earlier smuggling: "Weeks ago the third truck carried your buried tin out of the district. Now the soil under the slag is already warm. Someone was here before you." The floorboard replay keeps its own caption.
- b07 ownership is intentionally not established. The caption says what the evidence is (a NEXUS AGRI seed case, controlled supply, not for reproduction) and that the sprout stays in its own round tin. Traceability is carried by b08 (tracking tags, BIOSEC can trace the case to Meera).

## Remaining contradictions
- The p2 and p4 stills show older bearded men, not the young protagonist. The intro captions say "across the city" and "in every queue", so they read as society. Not regenerated.
- The b07 clip shows the protagonist holding the case; ownership is deliberately left open (see above).
- Embedded branding: NEXUS on the Charter banner, the seed case and the quarry wall; NEXUS / NUTRA on NUTRICELL packaging. All 41 posters were viewed in contact sheets, plus p6 and p11 at full size, with no AGC lettering. A mid-frame sheet of the clips was viewed only partly (the scan page rendered 12 of 38 clips in the capture), so a small AGC mark inside an unviewed clip frame is not ruled out.
