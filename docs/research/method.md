# The method Smoke School teaches

One method per cook, on a pellet grill, chosen from the sourced research in this folder: where the
professional sources agree, that is the method; where they split, the most-cited mainstream option is
chosen and the alternative is noted. Source tags refer to each cut's research file. **[est]** marks my
estimate, not a source's number. USDA figures: Verified Dec 18, 2026 on the live FSIS chart (last updated Apr 14, 2025): all poultry including wings 165°F; beef, pork, veal and lamb steaks, chops and roasts 145°F plus at least a 3-minute rest.

## Party wings: smoke low, finish hot (`party-wings.md`)

| | Method | Why / source |
|---|---|---|
| Prep | Pat dry; toss with salt + baking powder (1½ Tbsp BP + 1 tsp salt per 5 lb); rack uncovered in the fridge 8–24 h | Dry skin renders and crisps [ThermoWorks/HGH; Smoking-Meat] |
| Stage 1 | **250°F for 30 min**, fruit wood (apple/cherry) | Smoke takes best on raw meat, at low heat [ThermoWorks] |
| Stage 2 | Raise the controller to **425°F** and cook until done; expect a few minutes of climb | Low heat alone leaves rubbery skin [ThermoWorks; Bradley; Smoking-Meat] |
| Done | **175°F** internal in the biggest drumette (fine up to ~190°F); 165°F is the safe minimum | Most technique sources 175–190°F; USDA 165°F |
| Total | A little over an hour | [ThermoWorks] |
| Rest / sauce | ~5 min uncovered; toss in warm sauce after | [Traeger; est for "uncovered"] |

**Contrast the step teaches:** low the whole time (225–250°F) reaches 165°F in about an hour but the
skin stays rubbery. Same safety, worse wing.

## Pork ribs: baby backs at 250°F, short wrap (`ribs.md`)

| | Method | Why / source |
|---|---|---|
| Cut | Baby backs (~2 lb slab) | Faster, the common backyard choice; leaner, so easy to overcook [ATK; AR] |
| Prep | Remove the membrane; salt + rub | [ribs.md §2] |
| Pit | **250°F** the whole cook (225°F is the classic alternative; slower) | Range of sources 225–275°F; ThermoWorks 250°F for baby backs; FSIS 225–300°F |
| Smoke | Unwrapped until the bark is set and the temp stalls, about **165°F** internal | ThermoWorks wraps baby backs ~170°F, spares 160°F |
| Wrap | **Foil, tight, a splash of liquid, about 1 hour** (butcher paper keeps more bark but cooks slower; no wrap works too, it just takes longer) | Wrapping stops the evaporative cooling that causes the stall; >1 h wrapped goes mushy [AR-CRUTCH]. The simulator wraps at 165°F for up to 60 min and unwraps by 195°F (`src/lib/sim/plans.ts`) |
| Finish | Unwrap, sauce in the last 15–30 min | Firms the bark, sets the sauce |
| Done | **~200°F (195–203°F) between the bones AND the bend test cracks / a probe slides in with little resistance** | Temperature alone is unreliable on thin, bony ribs [AR-READY; TW; HGH] |
| Total | About 3.5–4 h at 250°F **[est: sourced 4–5 h at 225°F (3–5 h in one source), about 15–25% shorter at 250°F]** | [ribs.md: AR-READY, AR-LASTMEAL] |
| Rest | ~15 min | [ribs.md §7] |

**What the step teaches:** the stall (flat line ~150–170°F), and that wrapping pushes through it.
Safe (145°F) arrives hours before ready (~200°F).

## Tri-tip: reverse sear (`tri-tip.md`)

| | Method | Why / source |
|---|---|---|
| Cut | ~2 lb tri-tip, silverskin off; note where the grain changes while it's raw | [tri-tip.md §1] |
| Season | Salt, pepper, garlic (Santa Maria style) | |
| Smoke | **225°F** with Super Smoke if the grill has it | Most sources 225°F [BB; SMK; SBS; PAR; RSG; TRAE] |
| Pull | **110–115°F** internal for medium-rare, probe through the end into the thickest centre; about 45–90 min | Most sources pull 15–20°F under the final number |
| Sear | Take it **off**, rest tented while the grill climbs to **450–500°F**, then 1–2 min per side | Searing while the grill heats overcooks the centre [SBS] |
| Final | **130–135°F** medium-rare after sear + rest | Mid-point of tri-tip sources |
| Safety | USDA is **145°F + 3-minute rest** for whole beef; medium-rare is below that, and the app says so | [FSG; FSIS] |
| Rest / slice | 10 min; split where the grain changes, slice each half across its own grain, ~¼ in thick | [tri-tip.md §6] |

**What the step teaches:** carryover. The sear and rest add roughly 10–20°F **[est, from sourced
points]**, so you pull well before the number you want.
