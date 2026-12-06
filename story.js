/* THE LAST HARVEST (2043): story data
   Edit captions, choices, timers and ending text here. No code changes needed.

   Each beat:
     video    file name in videos/ (and the poster in images/)
     line     caption shown while the picture is revealed ({name} = player's name);
              may be a function returning the caption (reads the live state S)
     c_* entries are context interludes (clip + caption, no choice); BOARD entries use vid (clip) or img (still)
     secs     choice timer in seconds
     timeout  value chosen if the timer runs out
     next     video to preload while the player decides
     choices  [label, value, requirement?, reason shown when locked?]
              requirement is a flag name or test checked in game.js (see REQ)
*/

const STORY = {
  b00: { video: "b00_charter", line: "The Group's representative offers a pen.", secs: 15, timeout: "wait", next: "b01_ration_drop",
         choices: [["Sign the Charter", "sign"], ["Refuse", "refuse"]] },
  b00_again: { line: "The representative holds the pen out again." },

  b01: { video: "b01_ration_drop", line: "Monthly NUTRICELL purchase, Citizen {name}. You buy what your wages cover, and it has to last the month.", secs: 10, timeout: "sign", next: "p7_monthly_rationing",
         choices: [["Sign: “Thank you for the harvest”", "sign"]] },

  b02: { video: "b02_line4", line: "Old Miller collapses, weak from short rations and long shifts. “Keep the line moving.”", secs: 7, timeout: "feed", next: "p8_end_of_month",
         choices: [["Keep feeding the belt", "feed"], ["Stop the belt. Call for medical help.", "stop"]] },

  b03: { video: "b03_short_rations", line: "A coworker's tin comes up empty. Payday is days away.", secs: 10, timeout: "keep", next: "b03a_underground_market",
         choices: [["Split your ration", "share"], ["Keep it", "keep"]] },

  /* Context interludes: no choice, no timer. Short clip + caption, then on to the next beat. */
  c_month: { video: "p7_monthly_rationing", line: "Each household decides how to stretch its blocks across the month.", next: "b01a_water_allocation" },
  c_water: { video: "b01a_water_allocation", line: "Water is sold separately, and the Group meters it.", next: "b02_line4" },
  c_end:   { video: "p8_end_of_month", line: "Day 26. One block left, and wages are four days away.", next: "b03_short_rations" },
  c_market:{ video: "b03a_underground_market", line: () => S.shared ? "Someone you shared with mentions where real fruit still trades, out of the Group's sight." : "Real fruit still trades in the alleys, out of the Group's sight.", next: "b04_meera_package" },
  c_mid:   { video: "p6_middle_class", line: "A middle-income table: more blocks and more flavours, because they can pay for them.", next: "p11_licensed_fresh_food_store" },
  c_fresh: { video: "p11_licensed_fresh_food_store", line: "Licensed fresh produce and cleaner water are sold only to the privileged.", next: "b11_badge" },

  b04: { video: "b04_meera_package", line: "Meera slips you a parcel: “Take this. Don't look at me.”", secs: 8, timeout: "dump", next: "b05_unit4b_vikram",
         choices: [["Hide it in your coat", "hide"], ["Report Meera to Vane", "report"], ["Drop it in the chute", "dump"]] },

  tally: { video: "x_tallyman", line: "Supervisor Vane approves your promotion." },
  obey:  { video: "x_obedience", line: "Every quota met, every shift logged." },

  b05: { video: "b05_unit4b_vikram", line: "Vikram: “I'm not hungry.” Meera's guava is in your coat: real fruit, seed and all. Share it or eat it, you can keep the seed either way.", secs: 10, timeout: "eat", next: "b06_sprout",
         choices: [["Share a sliver, tell him where it came from", "share"], ["Eat it all", "eat"]] },

  b06_warm: { video: "b06_sprout", line: () => e3seen === "slag" ? "The soil under the slag is already warm. Someone was here before you." : "The floorboard is already warm. Someone was here before you." },
  b06: { video: "b06_sprout", line: "Six weeks later. A seed from Meera's guava has taken root.", secs: 10, timeout: "hide", next: "b07_torn_label",
         choices: [["Hide and water it", "hide"]] },

  b07: { video: "b07_torn_label", line: "The torn label explains why the Group's licensed seeds cannot reproduce.", secs: 10, timeout: "burn", next: "b08_meera_panics",
         choices: [["Hide it under the floor", "hide"], ["Burn it", "burn"]] },

  b08: { video: "b08_meera_panics", line: "Scent tags on the case. Meera thinks she'll be traced.", secs: 10, timeout: "away", next: "b09_sweep",
         choices: [["“Protect yourself. I won't name you.”", "grace"], ["“Stay away from me.”", "away"]] },

  b09: { video: "b09_sweep", line: "“Unsanctioned biological activity. Open all floorboards.”", secs: 7, timeout: "stay", next: "b10_archive",
         choices: [["Slip out during the sweep", "slip"], ["Stay and hold the floorboard", "stay"]] },

  b10: { video: "b10_archive", line: "A sealed lab. The drive holds the Group's seed programme records and the restrictions built into its seeds.", secs: 10, timeout: "leave", next: "p6_middle_class",
         choices: [["Copy the data", "copy", "awake3", "you burned the torn label"], ["Leave it", "leave"]] },

  b11: { video: "b11_badge", line: "A Terrace District badge, for a price: fresh food and clean water. Meera will hear who bought it.", secs: 10, timeout: "refuse", next: "b12_truck3",
         choices: [["Refuse the badge", "refuse"], ["Buy it", "buy"]] },

  b12: { video: "b12_truck3", line: () => S.grace ? "“Third truck. The driver doesn't check the cinders.” Meera passed the word along." : "“Third truck. The driver doesn't check the cinders.”", secs: 10, timeout: "keep", next: "b13_ledger",
         choices: [["Bury the tin under the slag", "bury", "trusted", "Meera no longer trusts you"], ["Keep the tin", "keep"]] },

  b13: { video: "b13_ledger", line: "The ledger is read in the square.", next: "b14_broadcast" },

  b14: { video: "b14_broadcast", line: "The district loudspeakers. One switch.", secs: 10, timeout: "silent", next: "b15_stairwell",
         choices: [["Broadcast the seed records", "cast", "hasData", "you never copied the archive"], ["Stay silent", "silent"]] },

  b15: { video: "b15_stairwell", secs: 60, timeout: "wait",
         line: () => S.vikram < 50 ? "Boots on the stairs. Vikram's hand, thin as paper, covers yours. Waiting is a decision too."   // you ate the guava alone (b05)
                                   : "Boots on the stairs. Vikram's hand covers yours. Waiting is a decision too.",
         choices: [["Open the door", "surrender"], ["Burn the flat", "burn"]] }
};

/* Storyboard shown after the name stamp, before the first choice (images/ + .jpg) */
const BOARD = [
  { vid: "p10_biodiversity_collapse", line: "2043. The soil is failing. Each season fewer crops survive." },
  { vid: "p5_protected_agriculture",  line: "What still grows is fenced inside the Group's greenhouses." },
  { vid: "p9_nutra_factory",          line: "The Group presses what it grows into NUTRICELL, a dense ration block in kraft paper, sold by the month." },
  { img: "p2_bill",      line: "Wages buy only so many blocks, and the water bill comes due either way." },
  { img: "p3_charter",   line: "The Group's Charter: sign over every seed and every harvest. In return you get a wage, and the right to buy food and water." },
  { img: "p4_neighbour", line: "“Sign it. The ones who refuse end up outside that wall.”" }
];

const ENDS = [
  ["e0_unsigned_soil", "The Unsigned Soil", "You never signed. Your family lives outside the walls, digging bitter roots, owned by no one."],
  ["e1_wild_bloom", "The Wild Bloom", "The seed reached open ground and the truth reached every loudspeaker. Neighbours have started planting their own food."],
  ["e2_one_root", "One Root in the Dust", "No one heard the truth, but one sapling took hold beyond the quarry."],
  /* items 3+ are variants picked by ending(i, alt): alt 1, alt 2 ... */
  ["e3_ledger_continues", "The Ledger Continues", "Your name was read in the square. Beneath the floorboard, a seed waits for the next pair of hands.",
     "The flat burned, and the sprout burned with it. Your name was read in the square.",                            // alt 1: burned the flat, tin still inside
     "The flat burned. Your name was read in the square. The tin you buried under the slag was never found."],      // alt 2: burned the flat, tin buried at b12
  ["e4_gilded_cage", "The Gilded Cage", "You traded Meera for a Terrace promotion. Fresh produce and clean water are yours now, licensed and counted. The plants up here never fruit."],
  ["e5_certified_yield", "Certified Yield", "You keep your job, buy your monthly blocks and eat what the Group allows. The system did not need to win; it only needed you to depend on it."],
  ["e6_second_harvest", "The Second Harvest", "Someone lifted your floorboard. What you hid has grown into the house.",
     "Someone dug under the slag. What you buried has grown into the quarry wall."],                                // alt 1: the seed survived because it was buried at b12
  ["e7_unarmed_procession", "The Unarmed Procession", "Three people and a sprout walked out of the gate. No law had a word for it."]
];

/* Thresholds used by the endings */
const RULES = { bloomReadiness: 75, rootReadiness: 40, trustToSmuggle: 20, awarenessForData: 2, revealMs: 4500, revealMsSlow: 6000, slowTimerFactor: 1.8 };
