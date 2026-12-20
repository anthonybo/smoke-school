# Smoking Pork Ribs at Home: Research Notes

Research for a beginner tutorial and cook simulator. Each number has its source in brackets (keys are listed under **Sources** at the end). **[EST]** marks my own estimate or synthesis, which is not taken from any source. **DISAGREE** marks places where the sources conflict.

Research date: 2026-12-18. I read USDA FSIS and AmazingRibs pages in a real browser because both sites block automated fetchers. I could not reach Serious Eats with any tool, so it is **not** used anywhere in this file.

---

## 1. The cuts

| | Baby back (loin back) | Spare ribs (whole) | St. Louis cut |
|---|---|---|---|
| Where it comes from | Upper rib cage, next to the spine and loin. Left over when the loin is cut off for boneless chops [TR-TYPES, ATK-SPARE, AR-LASTMEAL] | Belly side, the same area as bacon. Runs down to the breastbone [TR-TYPES, ATK-SPARE, AR-LASTMEAL] | Spare ribs with the rib tips (brisket bone and cartilage) trimmed off, leaving an even rectangle [TR-TYPES, ATK-SPARE, AR-LASTMEAL] |
| Weight per slab | 1¼–2¼ lb "or more" [VWB]. Some in the industry say "baby back" should mean under 1¾ lb [VWB] | 2–4 lb "or more" [VWB]; 2–3 lb [TR-TYPES]; "upward of 5 pounds" [ATK-SPARE] | about 3 lb [ATK-SPARE] |
| Bones | A whole slab should have 10–13 bones; fewer than 10 is a "cheater" rack [VWB] | 13 bones [TR-TYPES]; 10–13 [VWB] | not stated in the sources I read |
| Fat / meat | Leaner, smaller, and they dry out more easily [ATK-SPARE, AR-LASTMEAL] | Fattier, with more connective tissue [TR-TYPES, TW-ALL] | Meathead calls them "the meatiest and most flavorful ribs" [AR-LASTMEAL] |
| Servings | 1–2 per slab [VWB] | 2–4 per slab [VWB] | (spare rib figure applies) |
| Time at about 225°F | **3–5 h** [AR-LASTMEAL]; **4–5 h** [AR-READY] | **5–7 h** [AR-LASTMEAL]; **6–7 h** [AR-READY] | Same as spares, maybe "a bit quicker" [TR-TYPES] |

- Thickness controls cooking time more than anything else [AR-CRUTCH]. Racks packed close together in a rib holder need about one extra hour [AR-LASTMEAL].
- St. Louis cut ribs usually do best in KCBS competitions. Baby backs are the usual choice at Memphis in May [AR-COMP].
- "Enhanced" or "self-basting" ribs have been injected with brine at the packer, so use a salt-free rub on them [AR-LASTMEAL].
- Weights in the sources vary a lot. A simulator could use baby back ≈ 2 lb and St. Louis ≈ 3 lb as typical values **[EST, from the ranges above]**.

## 2. Prep

### Membrane (silverskin) on the bone side
- **Why remove it:** "It gets leathery and hard to chew, it keeps fat in, and it keeps sauce out" [AR-LASTMEAL].
- **How:** Work a butter knife under it (Traeger suggests over a middle bone, using a knife or a screwdriver tip), lift a corner, grip it with a paper towel, and peel it off [AR-LASTMEAL, TR-321, WEB-COMP, HGH-BB].
- **If it won't come off:** Score it with a sharp knife every inch so some fat can render out [AR-LASTMEAL].
- **Trim:** Remove excess fat and loose flaps [AR-LASTMEAL, AR-COMP]. Hey Grill Hey says there's no need to "go crazy" trimming baby backs [HGH-BB].

### Salt and dry brine
- Use about ¼ tsp kosher salt per pound of ribs. The usual rule is ½ tsp per pound of meat, but ribs are about 50% bone. Apply it 1–2 h before cooking if you can [AR-LASTMEAL, AR-COMP].
- Skip this salt if the rub already contains salt ("double salt jeopardy") [AR-LASTMEAL].

### Binder
- **Yellow mustard** is the common binder. Traeger uses mustard with apple juice and Worcestershire [TR-321]. Weber uses about 1 tbsp mustard per side [WEB-COMP].
- **Mayonnaise** works too: Clint Cantwell (AmazingRibs competition recipe) uses it for the added fat [AR-COMP].
- **DISAGREE:** Meathead says a mustard slather "makes little or no difference in the final outcome." He wets the meat with a thin layer of water so the rub dissolves [AR-LASTMEAL].

### Rub
- About 2 tbsp per side. Cover every surface "but not so much that the meat doesn't show through" [AR-LASTMEAL].
- Weber seasons the bone side first, then the meat side, and shakes off any excess [WEB-COMP].
- **Timing:** Rubbing the night before isn't necessary because spice molecules penetrate only a tiny fraction of an inch. Salt is the part that benefits from lead time [AR-LASTMEAL]. Weber seasons during the roughly 20 minutes the smoker takes to heat [WEB-COMP].

### Food safety in prep
- Thaw ribs completely before smoking. Smoking is low-temperature cooking, so frozen meat would sit too long in the 40–140°F "Danger Zone." Thaw in the refrigerator, never at room temperature [FSIS-SMOKE].

## 3. Smoker temperature and setup

| Source | Pit temperature |
|---|---|
| USDA FSIS | Keep the smoker **between 225 and 300°F** for the whole cook. Smoking meat generally takes 4–8 h [FSIS-SMOKE] |
| Meathead | About **225°F**. "Don't go under 200°F … try not to go over 250°F" [AR-LASTMEAL] |
| Hey Grill Hey | **225°F** for baby backs; 250°F is fine if you want a shorter cook [HGH-BB] |
| Barbecue Bible | Steady **225–250°F**. Consistency matters more than the exact number [BB-321] |
| ThermoWorks | **250°F** for baby backs [TW-BB]; **275°F** for spares [TW-ALL] |
| Weber (WSM, competition style) | **250–275°F**, about 2 h total, no wrap [WEB-COMP] |
| Traeger recipes | Start at **180°F**, then raise to **225°F** for the wrap [TR-321, TR-SLC]. Traeger's FAQ says 225–250°F [TR-321] |

- At higher pit temperatures the cook gets shorter. At **325°F, baby backs can finish in about 90 min**, but they shrink more and come out tougher [AR-READY]. At high altitude, add **20% or more** to the cook time [AR-READY].
- **Thermometers:** Use two, one for the pit and one for the meat [FSIS-SMOKE]. Don't trust the bimetal dial thermometer on the lid [AR-LASTMEAL].
- **Multiple racks:** The slab nearest the heat reaches temperature first [TW-ALL]. Halfway through, swap the racks nearest the fire with the ones farthest away, keeping them meat side up. There's no need to flip them [AR-LASTMEAL].

### By cooker type
- **Pellet grill:** Set the temperature on the controller. Traeger recipes use hickory pellets, or apple or Signature Blend [TR-321, TR-SLC]. Meathead's wood-weight guidance ("8 ounces of chunks, chips, or pellets") also covers pellets [AR-LASTMEAL].
- **Kettle / charcoal grill:** Set up 2-zone (indirect) heat, with a chimney of lit briquettes on one side and the ribs on the other side, as far from the coals as possible [AR-COMP, AR-LASTMEAL]. FSIS gives these steps for a covered grill:
  - Light about 50 briquettes. When they are covered in gray ash, split them into two piles.
  - Put a water pan between the piles with the food above it.
  - Keep the vents open and add about **10 briquettes per hour** [FSIS-SMOKE].
  - For a charcoal smoker, FSIS says to add about **15 briquettes per hour** [FSIS-SMOKE].
  - Weber's summary suggests 8–10 coals per hour and mentions the "snake" method. I saw that only in a search-result summary, not on a page I read, so it is unverified.
- **Offset (stick burner):** Start with a bed of lit charcoal at the back of the firebox [ATBBQ].
  - Use splits about **3 in. thick × 12 in. long** for that smoker, and add one **every 45–60 min** [ATBBQ].
  - Pre-warm the next log beside the fire so it ignites cleanly [ATBBQ].
  - Set the intake about ⅓ open and the chimney about ½ open. **Don't close the chimney past halfway** or the fire chokes and gives white smoke [ATBBQ].
  - Aim for "light blue or clear" smoke [ATBBQ].
  - Make small vent changes, because opening too far sends the temperature "sky-high" [ATBBQ].
  - Thin steel holds heat poorly, so temperature swings more on cheap offsets [ATBBQ].

## 4. Wood

- **Hickory** is the classic pork wood and the Traeger default [TR-321, TR-SLC]. FSIS lists hickory, apple, or maple as giving "the most satisfactory smoke flavor" [FSIS-SMOKE]. Meathead prefers apple, oak, or hickory chunks for pork [AR-LASTMEAL].
- **Fruit woods:** Apple and cherry were "big hits in every application" in America's Test Kitchen's taste test, while hickory was acceptable but "generic" [ATK-WOOD]. Cantwell prefers cherry for pork in competition [AR-COMP]. Weber's competition recipe uses hickory or cherry chunks with the bark removed [WEB-COMP]. Hey Grill Hey suggests apple, cherry, maple, or pecan [HGH-BB].
- **Mesquite:** In ATK's test, its "barbecue potato chip" flavor was "universally disliked" [ATK-WOOD]. Treat it as a beginner trap for ribs.
- **Never use** pine, or construction lumber, which may be chemically treated [AR-LASTMEAL].
- **How much (charcoal or offset):** Meathead adds about **4 oz** of dry wood at the start and another **4 oz** when the smoke dwindles after 20–30 min, then **no more**. About **8 oz total** is enough however many slabs you cook. "You can always add more the next time … you cannot take it away if you over-smoke" [AR-LASTMEAL]. Cantwell uses 2–4 chunks [AR-COMP].
- **Soaking: DISAGREE.** Meathead says don't soak, because wood barely absorbs water [AR-LASTMEAL]. FSIS says to soak chips to prevent flare-ups and add about ½ cup at a time [FSIS-SMOKE].

## 5. Cooking methods

### What each phase does (the logic behind 3-2-1)
1. **Unwrapped smoke:** Smoke flavor and bark form, rub sets, color develops. Weber says that after about 2.5–3 h the bark is set and the meat starts pulling from the bone ends. I saw that in a Weber search-result summary only, so it is unverified.
2. **Wrapped (Texas crutch):** The ribs sit sealed in foil, usually with a little liquid (apple juice, butter, sugar or honey).
   - This **stops evaporative cooling**, which is what causes the stall. It also braises the meat, since liquid transfers heat better than air. The cook speeds up and the meat gets more tender [AR-CRUTCH].
   - The trade-offs: it softens the bark, washes off rub, and if it goes on too long the meat turns "mush" [AR-CRUTCH].
3. **Unwrapped finish:** Dries the surface and firms the bark back up. Sauce goes on here and sets [BB-321, TR-321, AR-CRUTCH].

### 3-2-1 (spares / St. Louis)
- 3 h smoke, 2 h wrapped, 1 h unwrapped and sauced, about **6 h at about 225°F** [BB-321, HGH-BB, TW-BB].
- Barbecue Bible presents it as a spare rib / St. Louis baseline [BB-321].

### 2-2-1 and other variants (baby backs)
- **Why 3-2-1 often overcooks baby backs:** they are smaller and leaner. "The full 3-2-1 is usually too long for baby backs, which can turn overly soft." Barbecue Bible suggests 2-2-1 or even 2-1-1, judged by tenderness [BB-321].
- ThermoWorks lists 2-2-1 (5 h) as the "fall-off-the-bone" schedule and 3-1-1 (5 h) as competition style [TW-BB].
- **DISAGREE:** Hey Grill Hey runs full 3-2-1 on baby backs at 225°F, about 6 h. It allows ending the wrap early, "even if it's only been 90 minutes," once the ribs read 195–200°F between the bones with about ½ in. of pullback. The last hour can be cut to 30 min [HGH-BB]. Traeger also runs 3-2-1 baby backs, but the first 3 h are at 180°F, not 225°F [TR-321].

### Meathead's position (strongly against 3-2-1)
- "Two hours in foil is waaaay too long for pork ribs, especially if there is liquid in the foil … anything more than 1 hour softens the meat too much and makes it mushy" [AR-LASTMEAL, AR-CRUTCH]. He quotes pitmaster Sterling Ball, who also condemns 3-2-1.
- If you crutch, wrap with about **1 oz of water**, or ¼ cup of juice in the competition-style version, for **no more than 1 h**. Meathead now crutches backyard ribs himself "for 30-60 minutes or so" [AR-CRUTCH].

### Unwrapped / no-wrap
- Meathead's default backyard method is to cook at 225°F the whole way with no wrap and test for doneness [AR-LASTMEAL].
- Weber's competition-style WSM method runs 250–275°F with no wrap. It spritzes and judges doneness by flexibility and about ½ in. of exposed bone. Total time is "about 2 hours," a figure for that specific setup that seems short to me [WEB-COMP].
- If the ribs aren't wrapped, more moisture evaporates and the flavor concentrates, but the cook takes longer because the stall isn't broken [AR-CRUTCH].

### Texas crutch: foil vs butcher paper
- **Foil** seals tightly, so it is faster and makes the meat more tender, but it softens the bark more [AR-CRUTCH].
- **Butcher paper** is "more forgiving on bark." It still holds in moisture, but it can soak through with fat and liquid on the bottom and cooks "a bit more slowly" [AR-CRUTCH].
- Use only plain, food-grade, unwaxed paper [AR-CRUTCH]. Meathead uses foil [AR-CRUTCH].
- **Seal it tight.** Prof. Greg Blonder's tests showed a loose or leaky wrap lets evaporation continue and "drastically" slows the cook [AR-CRUTCH].
- Use double heavy-duty foil (18 in. wide) so the bones don't puncture it [AR-COMP, AR-CRUTCH].
- **When to wrap:** at the stall, or once the color is right. ThermoWorks wraps spares at **160°F** internal [TW-ALL] and baby backs at **about 170°F** [TW-BB]. Some AmazingRibs moderators wait until **180°F** to protect the bark [AR-CRUTCH]. Cantwell wraps after about 3.5 h, once the meat "just begins to shrink back from the ends of the bones" [AR-COMP].

### Spritzing
- Weber (competition style, no wrap) sprays liberally with clear apple juice at 30 min, again at 60 min, then every 20 min [WEB-COMP].
- ThermoWorks suggests spritzing about **every 30 min after the bark sets**, and only on unwrapped cooks [TW-ALL].
- Spritzing is optional. Meathead's main recipe doesn't use it, and he advises not leaving the lid open for long [AR-LASTMEAL].

## 6. Doneness: why tests beat one number

### Safe vs ready
- **USDA FSIS safe minimum for pork** (steaks, chops, roasts) is **145°F (62.8°C), then rest at least 3 minutes** [FSIS-CHART]. Ground pork is 160°F [FSIS-CHART]. FSIS adopted 145°F plus a 3-minute rest in May 2011, judging it as safe as 160°F with no rest. During the rest the temperature holds or keeps rising, which kills pathogens [CIDRAP].
- **Ribs pass the safety number hours before they're edible.** At 145°F they're "done" but still tough. They become "ready" at **190–203°F**, where collagen and fat melt [AR-READY]. Collagen melts mostly **above 170°F** [TW-ALL, TW-BB].

### Commonly cited finish temperatures (DISAGREE on the exact window)
| Source | Target |
|---|---|
| AmazingRibs | 190–203°F [AR-READY]; "about 200°F" if a thin probe can avoid bone [AR-LASTMEAL] |
| ThermoWorks | 190–205°F for baby backs [TW-BB]; **203°F** for spares, 204–205°F for fall-off-the-bone [TW-ALL] |
| Hey Grill Hey | 195–205°F, checked between the bones [HGH-BB] |
| Barbecue Bible | often 195–205°F, but tenderness matters more [BB-321] |
| Traeger | 190–203°F [TR-TYPES]; 200–205°F [TR-SLC]; 205°F [TR-321] |
| Virtual Weber Bullet | 180–195°F, hard to measure, so use the tear or bend test [VWB] |

### Why one temperature isn't enough
- Rib meat is thin and uneven, so a probe often reads the bone or the surface instead of the meat. Meat next to the bone can run hotter than meat between bones [AR-READY, AR-LASTMEAL].
- Thickness varies "from end to end and side to side" [AR-READY].
- Probe between the bones, with the tip centered between the top and bottom surfaces [TW-ALL, HGH-BB].

### The tests
- **Bend (bounce) test:** Lift the slab with tongs near the center and bounce it gently. When ready, it bows until the surface "starts to crack," "close to breaking." A small crack means it needs more time [AR-READY, AR-COMP]. Meathead's favorite [AR-READY].
- **Toothpick / probe test:** Push a toothpick between the bones. It should slide in with "little or no resistance" (Jack Waiboer). Test several spots [AR-READY]. Barbecue Bible: "light resistance, neither mushy nor tight" [BB-321].
- **Twist test:** Twist a bone near the middle. It should start to break free of the meat [AR-READY].
- **Pullback (popup) test:** The meat shrinks back to expose about **¼ in.** of bone [AR-READY, AR-COMP]; Hey Grill Hey and Weber use about ½ in. [HGH-BB, WEB-COMP]. **DISAGREE on reliability:** Meathead says pullback alone is unreliable. High heat causes shrinkage before the ribs are done, and at a pit under 250°F, "by the time the meat pulls back, it is overcooked" [AR-READY]. Other sources still use it as a signal [AR-COMP, BB-321, WEB-COMP].
- **Peek test:** Cut in. The center meat should be white or tan with no pink juices. A pink layer under the surface is the **smoke ring**, which doesn't mean undercooked [AR-READY, AR-LASTMEAL].

### "Fall off the bone" vs "clean bite"
- **Competition target:** The meat comes off cleanly where you bite, leaving a clean bite mark, but the rest stays on the bone. "Fall-off-the-bone" is "actually a sign that they are overcooked." The window is "extremely small" [AR-COMP, TW-BB, TW-ALL].
- Meathead: properly cooked ribs "will pull cleanly off the bone with your teeth" with "some resilience and chew, like a properly cooked steak" [AR-READY].
- **DISAGREE (it's a style choice):** Hey Grill Hey openly aims for "classic fall-off-the-bone" [HGH-BB]. ThermoWorks treats fall-off-the-bone as a separate, looser target, reached by going a degree or two higher [TW-ALL, TW-BB]. A forum reply in a search summary put it as 203°F for fall-off-the-bone and 195°F for some tug. That comes from the forum, not an article, so treat it as anecdotal.

## 7. Saucing and resting

- **Sauce goes on last** because of its sugar. Apply it in the **last 15–30 min** [BB-321] or about **15 min** [AR-LASTMEAL]. Traeger allows **30–60 min** at 225°F until the sauce "tightens" [TR-321, TR-SLC]. Cantwell uses just **3–4 min**, covered, until it's tacky [AR-COMP].
- **Sizzle finish (Meathead):** Move the sauced ribs directly over the hottest part of the grill with the lid open and sizzle each side. Sweet sauce "can go from caramelized to carbonized in less than a minute," so stay by the grill [AR-LASTMEAL]. Meathead also takes the ribs off slightly early and sizzles about 5 min per side to finish them. If you skip the sizzle, add about 30 min at 225°F [AR-READY].
- Use a thin coat so the pork still shows; serve extra at the table [AR-LASTMEAL].
- Sauce is optional. Memphis "dry" ribs skip it [AR-LASTMEAL, HGH-BB].
- **Resting:** 15 min loosely tented [WEB-COMP, HGH-BB], or "a few minutes" [TR-321, TR-SLC]. Ribs can be held for hours in an insulated cooler [TW-ALL]. Meathead calls long holding important for brisket and "less so" for other meats [AR-CRUTCH]. Open foil carefully because the steam is very hot [AR-CRUTCH, TR-SLC].

## 8. Common beginner mistakes (with the source for each)

1. **Leaving the membrane on:** it turns leathery, holds fat in, and keeps sauce out [AR-LASTMEAL].
2. **Over-smoking:** adding wood all cook long, or choking the fire so it makes thick white smoke. The result is bitter meat you can't fix [AR-LASTMEAL, ATBBQ].
3. **Using mesquite** (or pine or treated lumber) [ATK-WOOD, AR-LASTMEAL].
4. **Wrapping too long, or with too much liquid,** which gives mushy ribs. Fix: cut the wrap by 30–60 min and use less liquid [BB-321, AR-CRUTCH].
5. **Running full 3-2-1 on thin baby backs,** which overcooks them [BB-321, AR-LASTMEAL].
6. **Saucing too early,** so the sugar burns [AR-LASTMEAL, BB-321, TR-321].
7. **Boiling ribs first,** which pulls flavor out into the water and can make the meat mushy [AR-LASTMEAL].
8. **Trusting the lid's dial thermometer** or the clock instead of tests [AR-LASTMEAL, HGH-BB].
9. **Pulling ribs at 145°F because "it's safe":** they're safe but tough [AR-READY].
10. **Double salting** with salted rub plus a dry brine, or rubbing "enhanced" ribs with a salty rub [AR-LASTMEAL].
11. **Leaving the lid open** too long or too often [AR-LASTMEAL].
12. **Dry ribs from running the pit too hot for too long.** Fix: hold steady, wrap earlier [BB-321].
13. **Stacking several slabs in one foil pack.** It acts like one thick piece and cooks slower [AR-CRUTCH].

## 9. Internal temperature over time (for the simulated chart)

### What the sources actually say
- **Ribs do stall, but less than big cuts.** Pork butt and brisket stall for hours. For ribs the usual figure is **150–170°F**, and a rack may stall so briefly "you might not even notice it." That is because a rack is far lighter than a brisket or butt [BBQHOST]. The stall is caused by evaporative cooling, and wrapping stops it [AR-CRUTCH].
- **ThermoWorks, baby backs at 250°F:** the stall starts around **160°F**. They wrapped near **170°F**. The temperature dipped when the probe was pulled to wrap, climbed faster while wrapped, then dipped on unwrapping before recovering. The finish was 190–205°F [TW-BB]. **This is described from their graph image. The source gives no numeric time series.**
- **ThermoWorks, spares at 275°F:** the stall starts past about **155°F**. They wrapped at **160°F**, then finished at **203°F**, with a 20-min unwrapped dry-out [TW-ALL].
- **Traeger checkpoints** (pit at 180°F for the first stage, then 225°F):
  - St. Louis: **140°F after about 3 h** at 180°F, then **160°F after about 2 h wrapped** at 225°F, then 200–205°F after another 30–60 min [TR-SLC]. That 160°F figure after a 2-h wrap looks inconsistent with the rest of the schedule. It may be a typo, so don't model on it.
  - Baby backs: **160°F after about 3 h** at 180°F, then **205°F after about 2 h wrapped** at 225°F [TR-321].
- **Hey Grill Hey, baby backs at 225°F:** **195–200°F at the end of the 2-h wrap**, about 5 h in [HGH-BB].
- **Totals at 225°F:** baby backs **3–5 h** [AR-LASTMEAL] or **4–5 h** [AR-READY]; spares and St. Louis **5–7 h** [AR-LASTMEAL] or **6–7 h** [AR-READY]. FSIS gives 4–8 h for smoked meat in general [FSIS-SMOKE].

### Modeled curve [EST: my synthesis, not sourced]
Assumptions: 225°F pit, ribs straight from the fridge at about 38–40°F, probe between the bones. The milestone temperatures come from the sources above. The times between milestones are interpolated by me.

**Baby backs (about 2 lb), unwrapped then wrapped:**
| Elapsed | Internal °F [EST] | Note |
|---|---|---|
| 0:00 | 40 | |
| 0:30 | 85–100 | fast early rise (thin cut) |
| 1:00 | 120–135 | |
| 1:30 | 140–150 | passes the 145°F safe mark, but still tough |
| 2:00 | 150–160 | stall zone begins (sourced range 150–170) |
| 2:00–3:00 | 158–170 | mild stall: slow creep, not flat for hours |
| wrap at ~160–170 | | if unwrapped, the creep continues slowly |
| +0:45–1:15 wrapped | 190–200 | fast climb once evaporation stops |
| finish (unwrapped 15–30 min + sauce) | 195–203 | small dip of a few degrees on unwrapping, then it recovers |
| **total** | **about 4–5 h** | matches 3–5 / 4–5 h sourced |

**St. Louis / spares (about 3 lb):** same shape, stretched out. About 150°F at 2.5–3 h, a stall at 155–170°F lasting roughly 1–1.5 h unwrapped, then 190–203°F after 1–1.5 h wrapped. Total **5.5–7 h** [EST, consistent with the sourced 5–7 / 6–7 h].

**No-wrap version:** The stall isn't broken, so it lasts longer. Add about 30–60+ min compared with a wrapped cook [EST; direction sourced from AR-CRUTCH, size of the effect is mine].

**Effects of pit temperature [EST]:**
- At 250°F the whole curve is about 15–25% shorter.
- At 275°F it's about 30–40% shorter. Sourced anchor: baby backs in about 90 min at 325°F, with more shrinkage [AR-READY].

**Chart guidance:**
- Show a mild, short stall for ribs, not a brisket-style flat line [BBQHOST].
- Show a visible dip when the probe is removed or the wrap is opened [TW-BB].
- Mark 145°F as "safe," the 190–203°F band as "ready," and show that the bend or toothpick test decides when the cook is finished.
- Holding inside the wrap past the window leads to mush. Model that as a texture penalty, not a temperature, because the temperature plateaus near 200–205°F [EST].

## 10. Decision points for the simulator (summary)

1. **Cut:** baby back (faster, leaner, easy to overcook) or St. Louis (longer, more forgiving, the competition favorite).
2. **Membrane:** remove it, or score it if it won't come off.
3. **Salt and binder:** dry brine 1–2 h (skip if the rub is salted). Binder is optional (mustard, mayo, water). Rub so the meat still shows.
4. **Pit temperature:** 225°F (classic), 250°F, or 275°F. FSIS says stay within 225–300°F.
5. **Wood:** hickory, apple, cherry, or oak. Avoid mesquite. About 8 oz total, added early.
6. **Wrap decision:** none, foil (fastest, softest bark), or paper (keeps more bark). When: at 160–170°F, at the stall, or when the color is right. How long: ≤1 h (Meathead) vs 2 h (3-2-1).
7. **Spritz:** optional, every 20–30 min after the bark sets, unwrapped only.
8. **Doneness:** bend test, toothpick test, twist test, probe at 190–203°F. Pullback is a hint only.
9. **Sauce:** last 15–30 min, or a quick sizzle over direct heat. Watch for burning.
10. **Rest:** about 15 min.
11. **Target texture:** clean bite (competition) or fall-off-the-bone (style choice). Going past the clean-bite window turns into mush.

---

## Sources

Every URL below was read directly. AR, FSIS and HGH pages were read in a browser; the rest were fetched.

- **[FSIS-CHART]** USDA FSIS, Safe Minimum Internal Temperature Chart (last updated Apr 14, 2025): https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart
- **[FSIS-SMOKE]** USDA FSIS, Smoking Meat and Poultry (last updated Aug 13, 2024): https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/smoking-meat-and-poultry
- **[CIDRAP]** CIDRAP (Univ. of Minnesota), "USDA: 145 degrees is safe temp for pork," May 24, 2011: https://www.cidrap.umn.edu/foodborne-disease/usda-145-degrees-safe-temp-pork
- **[AR-LASTMEAL]** Meathead, AmazingRibs, "Last Meal Ribs": https://amazingribs.com/best-barbecue-ribs-recipe/
- **[AR-READY]** Meathead, AmazingRibs, "How To Know When Ribs Are Done": https://amazingribs.com/tested-recipes/pork-ribs-recipes/are-my-ribs-ready-yet/
- **[AR-CRUTCH]** Meathead, AmazingRibs, "The Texas Crutch": https://amazingribs.com/more-technique-and-science/more-cooking-science/texas-crutch/
- **[AR-COMP]** Clint Cantwell, AmazingRibs, "Competition Ribs Recipe and Award Winning Tricks": https://amazingribs.com/tested-recipes/pork-ribs-recipes/competition-ribs-recipe-and-award-winning-tricks/
- **[HGH-BB]** Susie Bulloch, Hey Grill Hey, "Whiskey Peach Smoked Baby Back Ribs": https://heygrillhey.com/smoked-baby-back-ribs/
- **[TR-TYPES]** Traeger, "Types of Pork Ribs": https://www.traeger.com/learn/types-pork-ribs
- **[TR-321]** Traeger, "3-2-1 Smoked Ribs Method" (Diva Q baby back recipe): https://www.traeger.com/learn/3-2-1-smoked-ribs-method
- **[TR-SLC]** Traeger, "BBQ 3-2-1 St. Louis Ribs": https://www.traeger.com/recipes/3-2-1-bbq-ribs
- **[WEB-COMP]** Weber, "Competition-Style Ribs In Your Backyard": https://amer.weber.com/en-us/blogs/grilling-inspiration/competition-style-ribs-in-your-backyard
- **[TW-ALL]** ThermoWorks, "All About Pork Ribs, and the Thermal Path to Juicy Tenderness": https://blog.thermoworks.com/pork/all-about-pork-ribs/
- **[TW-BB]** ThermoWorks, "How to Smoke Perfect Baby Back Ribs": https://blog.thermoworks.com/perfect-temp-smoked-baby-back-ribs-a-thermal-exploration/
- **[BB-321]** Barbecue Bible, "3-2-1 Method Ribs" (2025): https://barbecuebible.com/2025/06/30/3-2-1-method-ribs/
- **[ATK-SPARE]** America's Test Kitchen, pork spareribs / St. Louis cut: https://www.americastestkitchen.com/how-tos/5418-pork-spareribs
- **[ATK-WOOD]** America's Test Kitchen, wood smoke taste test: https://www.americastestkitchen.com/how-tos/6518-wood-smoke-taste-test
- **[VWB]** The Virtual Weber Bullet, "Pork Rib Selection": https://www.virtualweberbullet.com/pork-rib-selection
- **[BBQHOST]** BBQ Host, "Ribs Stall During the Smoke": https://bbqhost.com/ribs-stall/
- **[ATBBQ]** All Things Barbecue, "Mastering the Offset Smoker": https://www.atbbq.com/thesauce/mastering-the-offset-smoker

**Tried but not read (blocked or broken):**
- Serious Eats: blocked to all my tools.
- Older AmazingRibs recipe and pork-cuts URLs: they now 404 or redirect.
- Weber "how to smoke ribs" page: "site unavailable."
- Hey Grill Hey: blocked to the fetcher; read in the browser instead.

A few points above are labeled as coming from search-result summaries rather than pages I read (Weber's coals per hour and snake method, Weber's 2.5–3 h bark timing, and the forum's 195°F vs 203°F rule of thumb). Treat them as unverified.
