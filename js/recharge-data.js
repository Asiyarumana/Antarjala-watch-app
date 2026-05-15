/** Recharge guide methods — loaded after app.js */
angular.module("antharJalaWatchApp").constant("RECHARGE_METHODS", [
  {
    id: "rwh-rooftop",
    title: "Rooftop Rainwater Harvesting",
    category: "Rainwater Harvesting",
    image: "https://images.unsplash.com/photo-1546886749-0d800bdd3b8d?w=1200&q=85",
    shortDesc:
      "Filter rooftop runoff into storage or recharge so clean rain replenishes your aquifer instead of draining away.",
    fullDesc:
      "Rooftop rainwater harvesting collects rainfall from a sealed catchment (roof), passes it through mesh screens, first-flush diverters, and fine filters, then routes it either to a storage tank for domestic use or to a recharge pit or existing percolation structure. When designed for recharge, overflow is staged so peak flows do not erode filter media. Systems are sized from catchment area, local rainfall depth, and intended end use.",
    benefits: [
      "Reduces stormwater flooding near foundations",
      "Improves shallow aquifer levels near the structure",
      "Low recurring cost after capital install"
    ],
    steps: [
      "Measure roof area and calculate design storm volume for your region.",
      "Install gutters, downpipes, and a first-flush device to discard initial dirty wash.",
      "Add filtration (mesh + sand or cartridge) sized to peak flow.",
      "Connect to storage tank and/or recharge pit with overflow to storm drain.",
      "Flush and inspect filters each season; test water if used for potable use."
    ],
    cost: "₹35k – ₹1.2L",
    difficulty: "Moderate",
    soilType: "Best with sandy loam or gravelly subsoil for recharge; high clay needs slower infiltration pits and wider spread.",
    conservationAdvantages:
      "Offsets borewell pumping during monsoon, stretches drinking and irrigation supply into dry months, and lowers energy for pumping when paired with gravity-fed storage."
  },
  {
    id: "rwh-surface",
    title: "Surface Runoff Diversion",
    category: "Rainwater Harvesting",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200&q=85",
    shortDesc:
      "Slow and spread paved and open-field runoff into swales, bunds, and recharge trenches before it leaves your site.",
    fullDesc:
      "Surface runoff diversion reshapes land flow paths with swales, earthen bunds, and stone checks so high-energy sheet flow becomes distributed infiltration. In urban contexts, road and plot runoff can be directed into vegetated swales or trench-and-drain systems that pre-treat silt before water enters coarse recharge media. Community-scale designs align with watershed contours to maximize retention time.",
    benefits: [
      "Captures large monsoon peaks safely",
      "Reduces gully erosion and sediment loss",
      "Scales from single plots to micro-watersheds"
    ],
    steps: [
      "Map flow paths during rain and mark concentration points.",
      "Design swale depth/width for local slope and soil infiltration rate.",
      "Build bunds or stone checks perpendicular to flow with stable spillways.",
      "Line critical sections with geotextile and coarse aggregate where needed.",
      "Vegetate banks; desilt and repair after each heavy season."
    ],
    cost: "₹50k – ₹3L",
    difficulty: "Moderate",
    soilType: "Works across types; rocky areas need more structural checks; clay needs wider spread and longer retention.",
    conservationAdvantages:
      "Raises soil moisture for crops and trees, recharges shallow groundwater, and reduces downstream flood peaks and turbidity in tanks and streams."
  },
  {
    id: "pit-shallow",
    title: "Shallow Recharge Pit",
    category: "Recharge Pit",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=85",
    shortDesc:
      "A compact pit filled with graded filter media speeds vertical percolation where subsoil is permeable.",
    fullDesc:
      "Shallow recharge pits are typically 1–3 m wide excavations through topsoil into more permeable strata, backfilled with brick jelly, gravel, and coarse sand in layers. They accept filtered rooftop or yard runoff via a connecting pipe or surface inlet. The pit acts as a sediment trap and flow spreader; periodic desilting maintains intake capacity. Depth stops above hard pan or rock unless engineered.",
    benefits: ["Rapid to build", "Easy visual inspection", "High impact in sandy soils"],
    steps: [
      "Percolation test to confirm infiltration suitability.",
      "Excavate to design depth with stable side slopes.",
      "Lay geotextile and progressive gravel/sand layers.",
      "Install inlet with silt trap and secure overflow.",
      "Backfill, landscape surface, and schedule annual desilting."
    ],
    cost: "₹8k – ₹45k",
    difficulty: "Easy",
    soilType: "Ideal for sand and sandy loam; avoid low-lying clay bowls without engineered slow-release design.",
    conservationAdvantages:
      "Returns clean rain to the vadose zone quickly, reduces standing water on plots, and supports nearby root zones and shallow wells."
  },
  {
    id: "pit-trench",
    title: "Recharge Trench & Bund",
    category: "Recharge Pit",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=85",
    shortDesc:
      "Linear trenches along contours capture sheet flow and lengthen infiltration path on gentle slopes.",
    fullDesc:
      "Recharge trenches follow contours or property lines to intercept uphill sheet flow. They are backfilled with permeable media or left as open vegetated channels with check dams at intervals. Companion bunds on the lower side pond water briefly, encouraging vertical and lateral movement into soil. This pattern is common on farmland and peri-urban slopes where concentrated gullies would otherwise form.",
    benefits: ["Spreads flow across slope length", "Boosts field soil moisture", "Mitigates flash floods"],
    steps: [
      "Survey contour lines and mark trench alignment.",
      "Excavate trench to width/depth for expected runoff volume.",
      "Place filter media or grass the floor depending on soil erodibility.",
      "Add mini bunds or stone checks at intervals.",
      "Monitor after storms; repair breaches and remove deposited silt."
    ],
    cost: "₹15k – ₹90k",
    difficulty: "Moderate",
    soilType: "Loamy to gravelly slopes; clay slopes need wider trenches and grass cover to prevent side-wall slip.",
    conservationAdvantages:
      "Increases effective rainfall for crops, reduces topsoil loss, and feeds shallow groundwater along the trench alignment."
  },
  {
    id: "tank-community",
    title: "Community Percolation Tank",
    category: "Percolation Tank",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=85",
    shortDesc:
      "A shared surface tank holds monsoon water briefly, then releases it through a silt bed into native soil.",
    fullDesc:
      "Community percolation tanks are excavated or masonry structures that impound runoff from a defined catchment. A designed sill or weir maintains a working depth while a silted filter bed or percolation array at the base or flank allows staged leakage into groundwater. They combine flood buffering with ecology—seasonal wetlands can support birds and pollinators when managed for drawdown timing.",
    benefits: ["Buffers drought for many users", "Strong community governance fit", "Multi-year life with maintenance"],
    steps: [
      "Hydrology study for catchment yield and design storm.",
      "Finalize tank geometry, spillway, and silt escape route.",
      "Construct shell and percolation bed with graded stone.",
      "Form user committee and maintenance fund.",
      "Desilt annually; inspect masonry and spillway before monsoon."
    ],
    cost: "₹2L – ₹15L",
    difficulty: "Hard",
    soilType: "Requires moderately permeable floor strata; clay sites need larger bed area or auxiliary bore recharge.",
    conservationAdvantages:
      "Raises water tables across a wider radius than household pits, supports livestock and horticulture, and cuts peak flood risk downstream."
  },
  {
    id: "tank-farm",
    title: "Farm Pond Recharge",
    category: "Percolation Tank",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85",
    shortDesc:
      "Farm ponds store irrigation water while a designed base layer leaks surplus into deeper formations.",
    fullDesc:
      "Farm pond recharge integrates agronomy with groundwater. The pond stores water for critical irrigation windows while a controlled leak through a coarse base or side gallery recharges aquifers during surplus periods. Overflow routes protect embankments. Combining pond management with crop planning avoids excessive evaporation losses in arid winds.",
    benefits: ["Dual irrigation and recharge", "Improves micro-climate", "Optional aquaculture"],
    steps: [
      "Select site with stable embankment soils and safe catchment.",
      "Engineer depth, freeboard, and emergency spillway.",
      "Install basal drainage/recharge layer if geology permits.",
      "Line or compact sides where seepage threatens adjacent land.",
      "Monitor water balance; desilt and repair bunds yearly."
    ],
    cost: "₹1L – ₹8L",
    difficulty: "Moderate",
    soilType: "Clayey sites hold water better; sandy sites need lining or thicker cutoffs to avoid excessive loss.",
    conservationAdvantages:
      "Reduces dependence on borewells during crop peak, captures runoff that would otherwise leave the farm, and stabilizes income through diversified water use."
  },
  {
    id: "bw-shaft",
    title: "Borewell Recharge Shaft",
    category: "Borewell Recharge",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
    shortDesc:
      "A vertical shaft around the bore casing brings filtered rainwater to deep zones without opening the well to contamination.",
    fullDesc:
      "Recharge shafts are built annularly around an existing borewell casing (or beside it) filled with clean gravel and sand, topped with a splash pad and filter chamber. Only water meeting turbidity and contamination standards should enter. The design prevents direct dumping into the bore while still connecting vadose storage to deeper fractures. Hydrogeological clearance is advised in sensitive aquifers.",
    benefits: ["Revives stressed tubewells", "Uses known drilling depth", "Compact footprint"],
    steps: [
      "Assess casing integrity and aquifer chemistry.",
      "Build annular filter pack with sealed top to block debris.",
      "Install inlet with dual filtration and first-flush bypass.",
      "Splash pad to dissipate energy before media entry.",
      "Sample water seasonally; stop recharge if quality fails."
    ],
    cost: "₹25k – ₹1L",
    difficulty: "Moderate",
    soilType: "Suited where vadose zone is permeable; highly clayey profiles need wider diameter or horizontal galleries.",
    conservationAdvantages:
      "Directly offsets extraction from the same bore, extends pump life by reducing dry-running, and lowers energy per kiloliter when water levels recover."
  },
  {
    id: "bw-injection",
    title: "Injection Well (Filtered)",
    category: "Borewell Recharge",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=85",
    shortDesc:
      "A dedicated small well injects surplus treated surface water at controlled rates during safe monsoon windows.",
    fullDesc:
      "Injection wells are engineered bores with screens at target aquifers, receiving water only after settling, screening, and sometimes disinfection. Flow is throttled to formation acceptance rates to avoid fracturing fines into the aquifer. Monitoring piezometers track mounding and quality. These are appropriate where land for large spreading structures is scarce but surplus canal or pond water exists seasonally.",
    benefits: ["Precise recharge targeting", "Rate-controlled", "Pairs with water treatment"],
    steps: [
      "Drill and develop well with geophysical logging where possible.",
      "Install silt basin, auto screens, and flow meter on feed line.",
      "Pilot short injection tests; adjust rate to acceptance.",
      "Operate only when feed turbidity and chemistry meet limits.",
      "Quarterly sampling of adjacent sources for quality trends."
    ],
    cost: "₹80k – ₹4L",
    difficulty: "Hard",
    soilType: "Depends on aquifer—not soil surface; requires competent formation and clearance from specialists.",
    conservationAdvantages:
      "Stores surplus surface water underground instead of evaporating, reduces canal spills, and can stabilize regional cones of depression when scaled responsibly."
  },
  {
    id: "conserve-drip",
    title: "Drip & Micro-Irrigation",
    category: "Water Conservation",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85",
    shortDesc:
      "Deliver water at the root zone with drippers or micro-sprinklers to cut waste and pumping hours.",
    fullDesc:
      "Drip and micro-irrigation replace flood methods with pressure-managed emitters that match crop evapotranspiration curves. Filtration, pressure regulation, and flushing valves keep laterals clog-free. Scheduling integrates soil moisture sensors or crop growth stages. On groundwater, lower draft immediately extends safe yields.",
    benefits: ["30–60% irrigation water savings", "Better uniformity on undulating land", "Lower pumping energy"],
    steps: [
      "Design zones by crop, slope, and available pressure.",
      "Size mainline and laterals; install air and flush valves.",
      "Choose emitter flow to soil intake rate.",
      "Adopt scheduling (timer, soil sensor, or ET-based).",
      "Flush lines monthly; replace filters per manufacturer."
    ],
    cost: "₹40k – ₹2.5L / ha",
    difficulty: "Moderate",
    soilType: "All soils benefit; sandy soils may need higher frequency, lower volume pulses; clay needs lower emitter flow.",
    conservationAdvantages:
      "Directly reduces groundwater abstraction per ton of produce, delays need for new bores, and cuts diesel or electricity bills."
  },
  {
    id: "conserve-grey",
    title: "Greywater Recycling Loop",
    category: "Water Conservation",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85",
    shortDesc:
      "Treat light greywater for garden and flush reuse so freshwater demand on your borewell drops every day.",
    fullDesc:
      "Greywater systems intercept bath and laundry flows (not kitchen grease or toilet blackwater in simple setups), pass them through settling, biofilm, or wetland stages, then store or distribute subsurface to landscaping or dual plumbing for flushing. Odor control, mosquito proofing, and periodic sludge removal keep systems healthy. Codes vary—always separate potable lines.",
    benefits: ["Cuts daily freshwater demand", "Keeps nutrients on-site for plants", "Modular household scale"],
    steps: [
      "Separate greywater plumbing at source.",
      "Install surge tank and primary filter basket.",
      "Add biological treatment stage sized to peak daily flow.",
      "Route to subsurface irrigation or labelled flush tanks—never mix with drinking.",
      "Inspect quarterly; pump or desludge as designed."
    ],
    cost: "₹25k – ₹1.5L",
    difficulty: "Moderate",
    soilType: "Landscape absorption works in permeable garden soils; tight clay needs leach field or raised beds.",
    conservationAdvantages:
      "Stretches limited groundwater among more users, reduces sewage load to failing soak pits, and builds drought resilience for households."
  }
]);
