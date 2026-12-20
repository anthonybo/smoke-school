# Smoking Meat on Home Smokers: Fundamentals

Research for a beginner tutorial (party wings, tri-tip, ribs) with a cook simulator.
Compiled 2026-12-18.

## How to read this file

- **[read]**: I fetched the page and read it (through a summarizing fetch tool).
- **[search]**: the page refused automated fetches (HTTP 403). The fact comes from
  search-engine excerpts of that page, not from reading it in full. This applies to
  every **USDA FSIS**, **foodsafety.gov** and **AmazingRibs** page, and to Serious Eats,
  which was also blocked. Check these against the live pages before shipping.
- **[model]**: a modeling assumption for the simulator. Not a sourced fact.
- **DISAGREE**: sources conflict. Both sides are given.

---

## 1. Smoker types and how temperature control differs

| Type | Heat source | How you control temperature | Source |
|---|---|---|---|
| **Pellet** | Hardwood pellets moved by an auger from a hopper to a fire pot, lit by an igniter ("HotRod"); a fan circulates heat and smoke | A digital controller turns the auger on and off. After reaching the set temperature it runs a "pause cycle". On Traeger, the "P-setting" sets the pause length: longer for hot weather, shorter for cold. Closed-loop: it corrects itself | Traeger how-it-works [read]; Traeger support pages on augers and P-settings [search] |
| **Offset** | Wood or charcoal fire in a separate firebox beside the cook chamber; heat and smoke flow through the chamber and out the chimney | Airflow (intake and chimney vents) and fire size. "Open vents mean more oxygen, which produces a hotter fire." Start with both vents fully open, then adjust near the target. If too hot, partly close the vents; if too low, add fuel. Target 225 to 275°F. Wood: 1 to 2 cups per hour. Preheat can take up to an hour. The end nearest the firebox is hottest, so rotate food about every hour | Barbecue Bible offset guide [read] |
| **Kettle / charcoal, two-zone** | Charcoal banked on one side (or two piles at opposite sides) | Vents. More air in makes a hotter fire that needs refuelling more often. Leave bottom vents open and put the lid vent on the side away from the coals so smoke is drawn across the food. If it runs too hot, "close the top vent almost all the way." Water pan for cooks over an hour | Weber Top Ten Tips [read]; Weber Fire Configurations [read]; Weber indirect and charcoal-smoking pages [search] |
| **Electric** | Thermostat-controlled heating element; wood chips sit in a tray above the element | Set a temperature on the panel or app. Example (Masterbuilt 710): range 100 to 275°F, no more than ½ cup of chips at a time, chips only (no chunks or pellets). If chips won't smoke at low settings, raise to 275°F for 8 to 10 minutes, then drop back. A brief spike after adding chips is normal and should not be corrected | Masterbuilt manuals [search] |

Simulator takeaway [model]: pellet and electric are **thermostat (feedback) cookers**: they
recover on their own after a disturbance. Offset and kettle are **manual**: the player
changes vents and fuel, the fire responds with a lag, and charcoal output falls as fuel
burns down. Blonder notes that with coal, "heating power declines over time" (Genuine
Ideas, peeking [read]).

Electric smokers and the smoke ring: Blonder measured "<2 ppm" nitric oxide for an
electric smoker with wood lumps, and says electric elements produce no NO ring even
with wood added (see section 9) [read].

## 2. Two-zone / indirect vs direct heat

- **Direct**: food sits right over the coals. "Direct heat is best for relatively small,
  tender pieces of food that cook quickly." It sears surfaces and cooks thin foods
  through (Weber Fire Configurations [read]).
- **Indirect**: food sits beside the coals, not over them. "Indirect heat is best for
  larger, tougher foods that require longer cooking times" (same page [read]). Weber's
  wider guidance: use indirect for food that takes longer than about 20 minutes, or is
  delicate enough to dry out or scorch over direct heat [search].
- **Two-zone**: both zones at once. A common workflow is to sear on the direct side,
  then finish on the indirect side, or the reverse (Weber [search]).
- Setup: bank coals on one side, covering one-third to one-half of the charcoal grate,
  one or two coals deep, or make two equal piles on opposite sides with the food in the
  middle (Weber [search]). Fire Configurations [read] describes a three-zone fire with
  coals "two or three briquettes deep" on one side, a single layer in the middle and
  none on the far side.
- Smoking is low, indirect heat plus wood smoke ("go low and slow (most of the time)")
  (Weber Top Ten Tips [read]).
- Black smoke from juices burning over the fire: move food "to an indirect area on the
  grill" (Weber Smoke Signals [read]).

Relevance to the three cuts:
- **Tri-tip**: ThermoWorks smokes at 220°F indirect, then sears "a minute or two per
  side" (a reverse sear) [read].
- **Wings**: ThermoWorks smokes at 250°F, then raises the heat to 425°F [search]. See
  section 11.

## 3. Clean smoke vs white billowing smoke

- **Too much wood is the usual cause of bitterness.** Weber: "The biggest mistake
  rookies make is adding too much wood" until the food tastes bitter. Smoke food "for
  no longer than half its cooking time" (Weber Top Ten Tips [read]).
- **Black smoke is bad.** It comes from too little ventilation, or juices burning when
  food sits directly over the fire (Weber Top Ten Tips and Smoke Signals [read]).
- **Thin blue smoke (TBS)** is the common barbecue goal. Greg Blonder (on AmazingRibs,
  relayed by Destination BBQ) explains that pale blue smoke contains sub-micron
  particles, which is why good smoke can be nearly invisible [search]. Thick white
  smoke is put down to larger ash and particles, and to cool, oxygen-starved, damp or
  smothered fuel (forum and secondary sites [search]).
- **Time matters.** Traeger support: brief exposure to thick white smoke is not a big
  concern, but "prolonged exposure (over an hour) can create a bitter taste from ash
  and creosote" [search; the page returned 403].
- **Creosote** (Weber pellet manual): pellets burned slowly give off tar and organic
  vapours that combine with moisture to form creosote, which is also a fire hazard
  [search].

**DISAGREE:**
- **Weber's wording vs barbecue convention.** Weber calls "thin, whitish smoke" or
  "clean streams of whitish smoke" good and black smoke bad [read]. The barbecue
  community, and Blonder as relayed, prize *blue*, nearly invisible smoke over white.
  These may describe the same thing: thin, light smoke. What all sources agree on is
  that thick billowing white or gray smoke, or black smoke, is the fault.
- **Whether TBS gives enough flavor.** On AmazingRibs forums some argue TBS adds little
  flavor and prefer a cooler, smokier fire. Meathead reportedly said white smoke is
  "ok, but not as good as thin blue smoke". That is a secondhand forum report [search].

Simulator takeaway [model]: track "smoke quality" as a state:
- **clean**: fire burning well, little fresh fuel.
- **white**: just added wood or fuel, smouldering, choked air.
- **black**: grease over the coals, or a starved fire.

Bitterness grows with time spent in white or black smoke. Over an hour is the one
sourced threshold (Traeger, above).

## 4. Wood flavor guide

From Traeger's Hardwood Pellet Guide [read], unless noted.

| Wood | Traeger description | Pairings (Traeger) | Strength band |
|---|---|---|---|
| Alder | "mild flavor and aroma"; won't overwhelm delicate foods | Chicken, fish, baked goods | Mild |
| Apple | "lightly fruity smoke" | Poultry, pork | Mild |
| Maple | "Mild, with a hint of sweetness" | Pork, turkey | Mild |
| Cherry | **DISAGREE**, see below | Beef (pellet guide) | Mild to medium |
| Oak | "middle ground" of smoke intensity: stronger than cherry or apple, lighter than hickory | Fish, vegetables | Medium |
| Pecan | Nutty, slightly spicy | Beef, pork, poultry, baked goods | Medium (the page states no intensity; this follows the usual convention) |
| Hickory | Strong; one of the most widely used barbecue woods. Some mix it with milder oak or apple | Most meats | Strong / medium-strong |
| Mesquite | Hearty, very smoky, "a favorite of Texas BBQ" | Dishes that need extra smoke | Strong |

- Traeger's Smoking Meat Guide [read]: "For the strongest smoke flavor, reach for
  hickory or mesquite."
- Traeger's turkey pellet page [search]: mesquite is too powerful for turkey.
- Traeger support [search]: all Traeger flavor pellets are a blend of alder or oak plus
  the named wood. Pellet flavor differences are therefore smaller than with pure chunks.

**DISAGREE: cherry.**
- Traeger's Smoking Meat Guide says "Cherry and apple are the mildest of all" [read].
- Traeger's Pellet Guide calls cherry one of the more flavorful pellets, with a hearty
  smoke, and pairs it with beef [read].
- Oak is described as stronger than cherry.

Safest teaching line: cherry is a fruitwood, milder than hickory or mesquite, and a bit
more robust than apple.

Pairings for this tutorial (suggestions built from the table above, not a single
source):
- **Wings**: apple, cherry, alder or pecan.
- **Tri-tip**: oak (Santa Maria tradition; not sourced here), pecan, hickory or cherry.
- **Ribs**: hickory, apple, cherry, or a hickory and fruitwood mix (Traeger suggests
  mixing hickory with apple).

## 5. The stall

**What it is.** The internal temperature of a large cut stops rising, or nearly stops,
for hours partway through a low-and-slow cook.

**Cause: evaporative cooling.**
- **Greg Blonder (Genuine Ideas) [read].** He tested a wet cellulose sponge in a PID
  oven held within ±2°F:
  - At 235°F the sponge "quickly warms to around 125F", then stalls. At about 70
    minutes the core "takes off".
  - Moisture leaving the surface cools it until the flow of water from the interior
    runs low.
  - Humidity raised the stall temperature "by nearly 20F" (at 15% relative humidity).
  - A convection fan lowered the stall by only a few degrees.
  - He notes meat typically stalls closer to 150°F.
  - In brisket the surface-to-centre difference can reach "sometimes 30F".
- **Blonder's spray article [read].** At 225°F the sponge "stalls around 135F", and real
  meat curves "didn't bend over until about 165F".
- **AmazingRibs, Blonder's experiments [search].**
  - A brisket on a thermostatic smoker stalled after about 2 to 3 hours, at about 150°F
    internal.
  - A lump of pure beef fat did not stall, which "busted" the fat-rendering theory.
  - Bowls of water stalled at higher temperatures as the oven was turned up, approaching
    212°F.
  - More airflow lowered the stall temperature.
  - Foil-wrapped meat showed no stall.
- **Modernist Cuisine [read].**
  - An uncovered brisket stalled 2 to 4 hours in, and the stall ended after about four
    hours.
  - A vacuum-sealed brisket did not stall and reached the oven set point in about three
    hours.
  - Connective tissue and fat changed in both, so neither causes the stall.
  - The stall ended when the surface dried enough to sit "above the wet-bulb
    temperature".
  - Oven humidity peaked at "about 72%" early in the cook and fell "below 50%" by hour
    eight.

**DISAGREE: stall temperature varies by source and setup.** Figures quoted: about 150°F
(AmazingRibs brisket; Blonder "meat typically"), about 160°F (ThermoWorks ribs [search]),
and about 165°F (Blonder spray article, real meat). Sponge stalls were 125 to 135°F. One
SmokingMeatForums poster reports small stalls in foiled brisket. That is anecdotal, and
Blonder disputes calling it non-evaporative [search].

**Which cuts stall.**
- **Brisket and pork butt.** Yes, long and pronounced. These are the cuts in every
  experiment above.
- **Ribs.**
  - Mild stall. Secondary sources say ribs "don't experience this pause quite as
    intensely" and it may be hard to notice [search].
  - ThermoWorks places the rib stall "around 160°F" and wraps at 160 to 165°F [search].
  - One forum report says 60 to 90 minutes. Anecdotal.
- **Tri-tip.**
  - Not addressed by any source found.
  - ThermoWorks smokes it at 220°F and pulls at 110 to 120°F, under an hour [read]. That
    is below every stall temperature measured above, so a stall is not expected.
  - That is an inference from the numbers, not a sourced statement.
- **Wings.**
  - No source addresses wings directly.
  - Small pieces cooked hot and fast (ThermoWorks: 250°F for 30 minutes, then 425°F)
    [search]. A visible stall is not expected.
  - Inference, not sourced.

**Texas crutch: wrapping in foil (or butcher paper).**
- Wrapping blocks evaporation, so the stall goes away. Blonder: because the stall
  temperature in a wrap sits above the final target, "the meat never exits the stall".
  The phrasing is odd, but the result is faster cooking (humid-cooking article [read]).
- **Cost: bark.** Weber: make sure the bark is "dark mahogany" before wrapping [read].
  Softer bark after foil is widely reported (AmazingRibs [search]).
- Spraying or mopping does little or makes it longer:
  - Blonder: little cook-time difference between glazed, sprayed and rubbed small
    brisket at 260°F.
  - Spraying pork tenderloin at 225°F added roughly an hour in ten (about 10 to 20%)
    [read].
  - Modernist Cuisine: keeping the surface wet would "prolong the stall" [read].
- **3-2-1 ribs.** 3 hours unwrapped, 2 hours in foil, 1 hour unwrapped. ThermoWorks
  calls it "only a guideline" [search].

## 6. Carryover cooking and resting

Carryover: the outside of the meat is hotter than the centre, so heat keeps flowing
inward after the meat comes off the heat.

| Situation | Typical rise | Source |
|---|---|---|
| Small steak, chicken piece, burger | "at least 3-4°F" | ThermoWorks resting blog [read] |
| Large roast or turkey | "as much as 10-15°F depending upon conditions" | ThermoWorks resting blog [read] |
| Large cuts (turkey, roasts) | as much as 15°F | ThermoWorks turkey guide [search] |
| Prime rib (smoked) | about 5°F | ThermoWorks prime rib guide [search] |
| Roast cooked at about 350°F | up to 20°F | AmazingRibs [search] |
| Roast cooked at about 225°F | might be only 5°F | AmazingRibs [search] |
| 1½" steak, hard sear | 130 → 145°F in about 10 minutes (example) | AmazingRibs [search] |
| Very thin cuts (skirt) | little; no heat reservoir | AmazingRibs [search] |
| General range | 5 to 25°F | Wikipedia "Carryover cooking" [search] |

- **Rule of thumb.** America's Test Kitchen [read]: "When the center of a roast comes
  within 10 degrees of the target, it's time to take it off the heat." Carryover is
  larger for big cuts and hot ovens. ATK says it usually does not pull poultry early,
  for food-safety reasons.
- **Holding conditions change carryover** (ThermoWorks [read]). Holding warm (a low
  oven, a heat lamp) gives "a larger heat rise". Resting uncovered or on a cold surface
  reduces it.
- **Tri-tip** (ThermoWorks [read]):
  - Smoke at 220°F.
  - Set the alarm at 110°F for medium-rare or 115°F for medium.
  - Sear, then rest 10 minutes.
  - Target 130 to 135°F for medium-rare.
  - The author pulled theirs "a little above 120°F".
- **Key point for low-and-slow** (AmazingRibs [search]): at smoker temperatures the
  gradient between surface and centre is small, so carryover is small (about 5°F). A hot
  sear at the end, as with tri-tip, makes it larger again.
- **Why rest** (ThermoWorks [read]): fibres relax and hold back some juice; cutting
  immediately loses it. No percentages are given, so the simulator should not invent
  one.

**DISAGREE: size of the rise.** It ranges from 3 to 4°F up to 20 to 25°F depending on
the source. The sources reconcile once you account for cut size **and** cooking
temperature: bigger and hotter means more carryover.

## 7. Thermometers

**Two thermometers.**
- USDA FSIS: one for the air in the smoker, one for the food. Keep the smoker air
  between 225 and 300°F. Use an instant-read thermometer after the meat comes out
  [search].
- Leave-in oven-safe probes can stay in during smoking [search].

**Leave-in probe vs instant-read** (ThermoWorks [search]):
- **Leave-in probe with an alarm**: tracks the cook and tells you when the pull
  temperature is reached. Suited to low-and-slow. Many probe cables are not meant for
  direct high heat or flare-ups.
- **Instant-read**: after the alarm, spot-check several places so you know the
  **coolest** part is done.
- Rib meat is narrow, so it is hard to probe with a thick probe.

**Where to put the meat probe:**
- In the thermal centre, the thickest part, as far from every surface as possible, and
  past the probe's minimum-immersion line (ThermoWorks [search]).
- For the tri-tip, the tip goes "as close to the thickest part of the meat as you can
  get it". A probe can miss the centre, so verify with an instant-read (ThermoWorks
  [read]).
- Avoid bone. This is common guidance, but no source fetched here states it.
- For big cuts, use more than one probe (ThermoWorks [search]).

**Ambient (air) probe and hot spots:**
- Clip it to the grate about 1" from the food, near the centre of the cooker. Keep it
  at least 2" from the edge of the grate and away from walls (ThermoWorks [search]).
- Dome thermometers can read "35°F to 50°F too high (or too low)" compared with the
  grate. Zones within one cooker can differ by "as much as 50°F" (ThermoWorks
  dome-vs-grate [read]).
- Offsets run hottest near the firebox (Barbecue Bible [read]).

**Lid opening: "If you're lookin', you ain't cookin'."**
- **Weber**: "your lid must stay closed while cooking". Opening it loses heat and smoke,
  so open only to tend fire, water pan or food, all at once and quickly (Smoke Signals,
  Top Ten Tips [read]).
- **Blonder** measured it (Genuine Ideas, peeking [read]):
  - **Pellet smoker**: after a 5-minute peek, air recovered in "around two minutes". The
    pork butt surface fell only 3°F; the interior kept rising.
  - **Weber kettle (coal)**: recovery about 2 minutes after a 1-minute peek, and 5 to 10
    minutes after a 5-minute peek.
  - **Summer gas grill**: 1 to 2 minutes after a 1-minute peek; almost 10 minutes after
    a 5-minute peek.
  - **Winter gas grill**: 2 to 3 minutes after a 1-minute peek; 15 to 20 minutes after a
    5-minute peek. A 5-minute peek in wind cut the surface temperature by 20°F.
  - **Pellet vs gas**: pellet recovery is about five times faster than gas, because of
    feedback control.
  - His footnote estimates about 2 extra minutes of cook time for every hour with a
    5-minute peek. Feedback cookers largely make this up.
- **AmazingRibs** summary of Blonder [search]: "myth busted" for short peeks in warm
  weather. Still true for long or frequent openings, especially in cold weather. A
  1-minute peek each hour adds roughly 12 minutes to a 10-hour pork shoulder; 5 minutes
  an hour adds about 48 minutes.

**DISAGREE: lid opening.**
- Weber treats it as a rule.
- Blonder's measurements show short peeks cost little, especially on feedback
  (pellet/electric) cookers. Long, frequent or cold-weather peeks do cost time.
- Even Blonder's figures vary: about 2 minutes per hour in his footnote, against 12 to
  48 minutes per 10 hours on AmazingRibs.

Simulator takeaway [model]: when the lid opens, drop air temperature sharply. Recover
fast on pellet/electric, slower on charcoal, and slower again in cold weather. Barely
move the meat core.

## 8. Food safety (USDA FSIS)

**Safe minimum internal temperatures** (FSIS Safe Minimum Internal Temperature Chart;
foodsafety.gov [search]):

| Food | Temperature |
|---|---|
| Beef, pork, veal, lamb: steaks, chops, roasts | **145°F (62.8°C)**, then rest at least **3 minutes** |
| Ground meats | 160°F |
| All poultry, including ground poultry, giblets, stuffing | **165°F (74°C)** |
| Leftovers | 165°F |

**Danger zone** (FSIS [search]):
- 40 to 140°F, where bacteria grow fastest, some doubling in as little as 20 minutes.
- Don't leave perishable food in that range more than **2 hours**, or **1 hour** above
  90°F.
- Refrigerate leftovers within 2 hours, in shallow containers.

**Smoking-specific** (FSIS "Smoking Meat and Poultry" [search]):
- Keep smoker air at 225 to 300°F throughout.
- Smoking can take 4 to 8 hours.
- Thaw meat completely before smoking.

**DISAGREE: smoker air temperature.** FSIS "Grilling Food Safely" gives 250 to 300°F;
the FSIS smoking page and the Kitchen Companion give 225 to 300°F [search]. An older FSIS
fact sheet listed different doneness temperatures, including 180°F for whole poultry
[search]; it has been superseded by the current chart.

**Why smoked meat is pink.**
- FSIS: meat and poultry grilled or smoked outdoors can stay pink "even when cooked to
  165 F" [search].
- "Only by using a food thermometer can one accurately determine" that poultry has
  reached 165°F [search].
- FSIS attributes pinkness to gases from the fire reacting with the meat's pigment.
  Search excerpts also describe a pink rim about half an inch wide as typical [search].
- **Teach it as: the smoke ring is chemistry, not undercooking. Trust the thermometer,
  not the colour.**

Tutorial note: the three cuts finish well above the minimums, for texture:
- Wings at 175°F (ThermoWorks) against the 165°F minimum.
- Ribs at about 190 to 203°F against the 145°F minimum.
- Tri-tip finishes **at or near** the minimum. ThermoWorks' medium-rare target of 130 to
  135°F is **below** the FSIS 145°F for beef roasts.

The tutorial should say this plainly: medium-rare tri-tip is common practice, but it is
below the USDA recommendation.

## 9. Smoke ring chemistry (brief)

Source: Greg Blonder, Genuine Ideas smoke-ring atlas [read].

**The mechanism:**
- **Nitric oxide (NO)** from the fire binds to **myoglobin**, the iron-containing pigment
  responsible for about 90% of meat's red colour, and keeps it pink through cooking.
- NO comes from nitrogen in the wood (and the air) during combustion.

**Carbon monoxide (CO) contributes far less:**
- CO is typically about 100 times more abundant than NO in wood smoke, but its ring is
  weak and fades.
- At 25 ppm, CO gave only "a light brown stain"; the same level of NO would make a
  "near permanent" ring.
- CO above 1% is needed for a deep CO ring.

**When ring growth stops:**
- When surface myoglobin denatures. Blonder puts this around 160°F (graying at 160 to
  170°F) and calls the popular "140F cutoff" a myth.
- DISAGREE, minor: another atlas page, as summarised by search, gives a 145 to 175°F
  window.

**Other factors:**
- Surface moisture helps; a dry surface takes up less gas.
- Higher pH (alkaline rubs) widens the ring.
- NO can penetrate "half an inch or more" in a few hours.

**Fuel matters** (NO in exhaust):

| Fuel / cooker | NO in exhaust |
|---|---|
| Roaring briquettes | 100 to 200 ppm |
| Wood fire | 50 to 200 ppm |
| Pellet smoker | 25 to 50 ppm |
| Lump charcoal | 10 to 70 ppm |
| Long slow briquettes | under 20 ppm |
| Electric smoker with wood | under 2 ppm |
| Propane grill | under 2 ppm |

Electric and gas give little or no ring.

## 10. Heat-transfer behavior for a toy simulator

**Sourced physics:**
- **Newton's law / lumped capacitance** (Wikipedia [read]):
  `T(t) = T_env + (T0 − T_env)·e^(−t/τ)`, with `τ = m·c / (h·A)`. The temperature
  approaches the surroundings exponentially: fast at first, slowing as the gap closes.
  It is strictly valid only when the Biot number `Bi = h·Lc/k < 0.1`, meaning the inside
  is nearly uniform in temperature.
- **Diffusion time scales with thickness squared** (Wikipedia, Fourier number [read]):
  `t_d = L²/α`. "Doubling the characteristic length L quadruples the time."
- **Cooking literature agrees.** Alan Davidson: time varies "in proportion to the square
  of the thickness". AmazingRibs credits Nathan Myhrvold with the rule that doubling
  thickness roughly quadruples cooking time [search]. A 1999 Physics Today article says
  penetration through the meat to the centre "is often the rate-determining step"
  [search].
- **Blonder's caveat** (via AmazingRibs [search]): real meat departs from the simple
  model because of muscle type and water content, surface evaporation and airflow,
  radiant heat, the grate and other effects.
- **The surface leads the core.** Brisket surface-to-centre can reach about 30°F
  (Blonder [read]). This gradient is what drives carryover (section 6).
- **Evaporation pins the surface** at roughly wet-bulb temperature until the surface
  dries (Modernist Cuisine [read]). Humidity raises the stall temperature; airflow
  lowers it slightly but shortens it (Blonder [read]).

**Modeling assumptions [model], not sourced.** Suggested simple model:
1. **Core temperature.** Use a first-order exponential approach to the effective
   smoker temperature, `dT/dt = (T_smoker − T_core)/τ`. Big cuts are outside the Biot
   limit, so this is a teaching simplification. For more realism, use two nodes (surface
   and core) coupled by a conduction term; this produces carryover naturally.
2. **Scale τ with thickness squared**, not weight: `τ ∝ L²`, where L is the thickness to
   the centre. Thickness, not weight, is the main driver; doubling the weight of a cut
   of the same thickness (a longer rack of ribs) barely changes the time. The square law
   is sourced. Tuning the constants for each cut is the designer's job; calibrate
   against the sourced data points below.
3. **Stall.** Subtract an evaporative cooling term from the surface. It is large while
   the surface is wet and shrinks as the cut's "surface water" store is used up. Wrapping
   sets evaporation to about 0. Spraying refills the store, so the stall lasts longer.
   Higher humidity means a higher stall temperature.
4. **Carryover.** After removal from the heat, the core keeps rising by an amount that
   grows with cut size and the surface-to-core gap. Keep it inside the sourced ranges:
   about 3 to 5°F for small or low-and-slow cuts, 10 to 15°F (up to 20°F) for large or
   hot-cooked ones.
5. **Lid opening.** Drop the air temperature, then recover with a time constant set by
   cooker type (section 7).

**Sourced calibration points:**

| Cook | Data |
|---|---|
| Tri-tip | 220°F smoker; reaches about 110 to 120°F in "almost always less than an hour" (ThermoWorks [read]) |
| Wings | 250°F for 30 minutes, then 425°F to 175°F internal (ThermoWorks [search]) |
| Ribs | 275°F to 160°F, wrap, then to 203°F (ThermoWorks [search]); 3-2-1 = about 6 hours (guideline) |
| Brisket | Stall after about 2 to 3 hours at about 150°F (AmazingRibs [search]); stall at 2 to 4 hours, over by about 4 hours (Modernist Cuisine [read]) |
| General | Smoking takes 4 to 8 hours (FSIS [search]) |

## 11. Cut notes (for the three tutorial cooks)

**Wings** (ThermoWorks [search]):
- Low smoking temperatures give rubbery skin; high heat is needed to render the fat
  and dry the skin.
- Dark-meat collagen breaks down from about 175°F, so take wings to 175°F, above the
  165°F safety minimum.
- DISAGREE on method: one ThermoWorks post says 250°F then 425°F; another says run the
  whole cook at about 300 to 325°F.

**Tri-tip** (ThermoWorks [read]):
- Smoke at 220°F; pull at 110 to 120°F.
- Sear a minute or two per side; rest 10 minutes.
- Target 130 to 135°F for medium-rare. See the USDA note in section 8.

**Ribs** (ThermoWorks [search]):
- Mild stall around 160°F.
- Wrap at 160 to 165°F if wrapping.
- Finish at 190 to 195°F (softer baby backs) or 203°F.
- ThermoWorks prefers the thermometer to the bend test alone; probing narrow rib meat
  is tricky.
- 3-2-1 is a guideline.

---

## Sources

### Read (fetched)

- Traeger, Hardwood Pellet Guide: https://www.traeger.com/en/learn/wood-pellet-guide
- Traeger, Ultimate Guide to Smoking Meat: https://www.traeger.com/learn/smoking-meat-guide
- Traeger, How It Works: https://www.traeger.com/learn/how-it-works
- Weber, Top Ten Tips for Smoking: https://amer.weber.com/en-us/blogs/tips-techniques/top-ten-tips-for-smoking
- Weber, Smoke Signals: https://amer.weber.com/en-us/blogs/tips-techniques/smoke-signals
- Weber, Fire Configurations: https://amer.weber.com/en-us/blogs/grill-skills/fire-configurations
- Greg Blonder, Genuine Ideas, humid cooking and the stall: https://genuineideas.com/ArticlesIndex/humidcooking.html
- Greg Blonder, Genuine Ideas, spraying / glazing: https://genuineideas.com/ArticlesIndex/spray.html
- Greg Blonder, Genuine Ideas, peeking: https://genuineideas.com/ArticlesIndex/peeking.html
- Greg Blonder, Genuine Ideas, nitric oxide smoke ring: https://genuineideas.com/ArticlesIndex/sranoxring.html
- Greg Blonder, Genuine Ideas, carbon monoxide smoke ring: https://genuineideas.com/ArticlesIndex/sracoring.html
- Modernist Cuisine, The Barbecue Stall: https://modernistcuisine.com/mc/barbecue-stall/
- ThermoWorks, Resting: https://blog.thermoworks.com/give-your-meat-a-rest/
- ThermoWorks, Dome vs Grill Temperature: https://blog.thermoworks.com/dome-temperature-grill-temperature/
- ThermoWorks, Smoked Tri-Tip: https://blog.thermoworks.com/smoked-tri-tip/
- America's Test Kitchen, All About Carryover Cooking: https://www.americastestkitchen.com/how-tos/6369-all-about-carryover-cooking
- Barbecue Bible, Guide to Offset Barrel Smokers: https://barbecuebible.com/2014/07/25/guide-offset-barrel-smokers/
- Wikipedia, Newton's law of cooling: https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling
- Wikipedia, Fourier number: https://en.wikipedia.org/wiki/Fourier_number

### Search excerpts only

These pages returned HTTP 403 to fetches, or their body was truncated.

- USDA FSIS, Safe Minimum Internal Temperature Chart: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart
- USDA FSIS, Smoking Meat and Poultry: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/smoking-meat-and-poultry
- USDA FSIS, Grilling Food Safely: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/grilling-food-safely
- USDA FSIS, "Danger Zone" (40°F - 140°F): https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/danger-zone-40f-140f
- USDA FSIS, The Color of Meat and Poultry: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/color-meat-and-poultry
- USDA FSIS, Is Pink Turkey Meat Safe?: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/pink-turkey-meat-safe
- USDA FSIS, Kitchen Companion: https://www.fsis.usda.gov/sites/default/files/media_file/2020-12/Kitchen-Companion.pdf
- FoodSafety.gov, Safe Minimum Internal Temperatures: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures
- AmazingRibs, Understanding and Beating the Barbecue Stall: https://amazingribs.com/more-technique-and-science/more-cooking-science/understanding-and-beating-barbecue-stall/
- AmazingRibs, Carryover Cooking: https://amazingribs.com/more-technique-and-science/more-cooking-science/carryover-cooking/
- AmazingRibs, What Influences Cooking Time: https://amazingribs.com/more-technique-and-science/more-cooking-science/what-influences-cooking-time/
- AmazingRibs, Myth: If You're Lookin' You Ain't Cookin': https://amazingribs.com/more-technique-and-science/more-cooking-science/myth-if-youre-lookin-you-aint-cookin
- Traeger support, Smoke Science: https://support.traeger.com/hc/en-us/articles/4407213151515
- Traeger support, P-Settings: https://support.traeger.com/hc/en-us/articles/4407219721883-P-Settings
- Weber, How to Smoke on a Charcoal Grill: https://www.weber.com/US/en/blog/tips-techniques/how-to-smoke-on-a-charcoal-grill/weber-29697.html
- Masterbuilt 710 manual: https://manuals-cdn.masterbuilt.com/buymasterbuilt.myshopify.com/MB20070924_9807230001_ConnectedElectric_English_Optimized.pdf
- ThermoWorks, Smoked Chicken Wings: https://www.thermoworks.com/blogs/thermoblog/smoked-chicken-wings
- ThermoWorks, Smoked Ribs Guide: https://www.thermoworks.com/blogs/thermoblog/ribs
- ThermoWorks, All About Pork Ribs: https://blog.thermoworks.com/all-about-pork-ribs/
- ThermoWorks, Why Professionals Don't Use Wireless Ambient Sensors: https://blog.thermoworks.com/why-professionals-dont-use-wireless-ambient-sensors/
- ThermoWorks, Grilling vs BBQ: https://blog.thermoworks.com/grilling-bbqwhats-difference/
- Destination BBQ, Blue Smoke (relays Blonder): https://destination-bbq.com/glossary/blue-smoke/

### Could not read

Serious Eats was blocked to the fetch tool, so nothing here is sourced to it.
