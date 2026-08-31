import { Planet, PlanetWonder, SpaceMission } from "./types";
import sunImage from "./assets/images/sun_solar_sphere_1788069573826.jpg";

export const planets: Planet[] = [
  {
    name: "The Sun",
    slug: "sun",
    id: "SOL-000",
    tagline: "G-type Main-Sequence Star / Thermonuclear Dynamo",
    mass: "1.989 × 10³⁰",
    massMultiplier: "333,000 × Earth Mass (99.86% System Mass)",
    gravity: "274.0",
    orbit: "230M Yrs (Galactic Core)",
    temp: "5,500° to 15,000,000°",
    tempType: "(PHOTOSPHERE / CORE)",
    description: "The radiant powerhouse at the gravitational center of our solar system. A nearly perfect sphere of superheated, ionized plasma powered by thermonuclear hydrogen fusion at its 15,000,000°C core. The Sun accounts for 99.86% of all mass in the solar system and generates the heliosphere—a magnetic shield protecting all planets from interstellar cosmic radiation.",
    image: sunImage,
    altText: "A high-resolution photograph of the Sun with turbulent solar plasma, granules, and prominence loops.",
    color: "#ffaa00",
    classification: "Yellow Dwarf Star (G2V)",
    orbitDistance: 0,
    size: 48,
    speed: 0,
    chips: ["15M °C Core Fusion", "Heliosphere Solar Shield", "11-Yr Magnetic Cycle", "Coronal Mass Ejections"],
    atmosComp: [
      { name: "Hydrogen (H₂)", percentage: 73.46, color: "#ffaa00" },
      { name: "Helium (He)", percentage: 24.85, color: "#ffe07f" },
      { name: "Oxygen (O₂)", percentage: 0.77, color: "#8d9288" },
      { name: "Carbon (C)", percentage: 0.29, color: "#b3cea7" },
      { name: "Iron & Heavy Metals", percentage: 0.63, color: "#eac331" }
    ],
    hotspots: [
      { name: "Thermonuclear Fusion Core", top: "48%", left: "48%", desc: "Under 250 billion atmospheres of pressure, 600M tons of hydrogen fuse into helium every second at 15,000,000°C, unleashing 3.828 × 10²⁶ W of radiant power." },
      { name: "Photosphere Granulation Deck", top: "30%", left: "62%", desc: "Vast convection cells measuring ~1,000 km across, boiling hot plasma up from the interior like a bubbling stellar cauldron." },
      { name: "Sunspot Magnetic Active Region", top: "62%", left: "35%", desc: "Intense localized magnetic field concentrations (thousands of Gauss) that cool surface plasma to ~3,800°C and trigger X-class solar flares." },
      { name: "Coronal Prominence & CME Arches", top: "18%", left: "38%", desc: "Superheated 1,000,000°C–3,000,000°C plasma suspended in giant magnetic flux loops arching hundreds of thousands of kilometers into space." }
    ],
    wonders: [
      {
        id: "sun-w1",
        title: "Thermonuclear Fusion Core (Quantum Tunneling Engine)",
        category: "Anatomy & Core",
        description: "At the Sun's core, gravitational compression produces 250 billion atmospheres of pressure and temperatures exceeding 15,000,000 K. Protons overcome immense electrostatic repulsion via quantum tunneling, fusing ~600 million tons of hydrogen into 596 million tons of helium every single second. The missing 4 million tons of matter is converted directly into pure radiant electromagnetic energy via Einstein's E = mc².",
        scientificSignificance: "Powers all planetary climates, auroras, and biological life across the solar system; photons created in the core take over 100,000 years to diffuse out to the surface.",
        metric: { label: "Mass-to-Energy Conversion", value: "4,000,000 Tons / sec" },
        tag: "FUSION ENGINE"
      },
      {
        id: "sun-w2",
        title: "The Coronal Heating Paradox (Superheated Outer Atmosphere)",
        category: "Atmospheric Dynamic",
        description: "While the Sun's visible surface (photosphere) is roughly 5,500°C, the tenuous outer atmosphere (corona) mysteriously skyrockets to between 1,000,000°C and 3,000,000°C. Defying classical thermodynamics, magnetic reconnection nanoflares and magnetohydrodynamic Alfvén waves transport immense energy from the convective interior directly into the corona.",
        scientificSignificance: "Directly confirmed by NASA's Parker Solar Probe dipping beneath the Alfvén critical surface, sampling in-situ magnetic switchbacks and coronal plasma waves.",
        metric: { label: "Coronal Temperature", value: "1,000,000° – 3,000,000°C" },
        tag: "CORONA PARADOX"
      },
      {
        id: "sun-w3",
        title: "The Heliosphere (The Interstellar Cosmic Shield)",
        category: "Extreme Environment",
        description: "The Sun ejects a continuous supersonic stream of charged particles (the solar wind) traveling at 400 to 800 km/s. This stellar wind inflates a vast magnetic bubble called the heliosphere, extending over 120 Astronomical Units (18 billion km) into deep space. The heliopause marks the boundary where solar pressure halts the interstellar medium.",
        scientificSignificance: "Acts as a protective cocoon deflecting more than 70% of lethal galactic cosmic rays from striking Earth and the inner planetary systems.",
        metric: { label: "Heliosphere Radius", value: "~120 AU (18 Billion km)" },
        tag: "COSMIC SHIELD"
      },
      {
        id: "sun-w4",
        title: "11-Year Solar Magnetic Dynamo & Polar Flips",
        category: "Orbital Oddity",
        description: "Because the Sun is made of plasma, it undergoes differential rotation—spinning once every 25 days at its equator but taking 35 days at its poles. This shearing twists internal magnetic flux ropes into tangled knots, creating sunspots and violent Coronal Mass Ejections. Every 11 years (the Schwabe Cycle), the magnetic field completely snaps and reverses polarity (North becomes South).",
        scientificSignificance: "Drives space weather across the entire solar system, influencing planetary magnetospheres, satellite communications, and high-altitude auroral curtains.",
        metric: { label: "Solar Cycle Period", value: "11.04 Years" },
        tag: "MAGNETIC DYNAMO"
      }
    ],
    missions: [
      {
        id: "sun-m1",
        name: "Parker Solar Probe",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "2018",
        operationalPeriod: "2018 – Present (Active Mission)",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "Parker Solar Probe Spacecraft",
        launcher: "Delta IV Heavy / Star 48BV",
        summary: "Humanity's first mission to 'touch the Sun'. Utilizing Venus gravity assists, Parker is the fastest human-made object in history (reaching 430,000 mph / 692,000 km/h) and descends within 6.1 million km of the solar surface through extreme 1,400°C coronal plasma.",
        keyDiscoveries: [
          "First spacecraft to cross the Alfvén critical surface, directly entering the Sun's magnetic atmosphere.",
          "Discovered 'magnetic switchbacks'—rapid S-shaped zig-zags in solar magnetic field lines that accelerate the solar wind.",
          "Imaged the pristine dust-free zone near the Sun where cosmic dust vaporizes."
        ],
        hardwareHighlight: "4.5-inch thick reinforced carbon-carbon composite Thermal Protection System (TPS) shield reflecting 99% of incident solar thermal flux."
      },
      {
        id: "sun-m2",
        name: "SOHO (Solar & Heliospheric Observatory)",
        agency: "Joint International",
        countryFlag: "🇪🇺 🇺🇸",
        launchYear: "1995",
        operationalPeriod: "1995 – Present (28+ Years Continuous Ops)",
        missionType: "Observation Fleet",
        status: "Active Operation",
        spacecraft: "SOHO Spacecraft",
        launcher: "Atlas IIAS",
        summary: "A joint ESA/NASA mission stationed at the Sun-Earth Lagrangian Point L1. SOHO has revolutionized heliophysics with continuous 24/7 monitoring of the solar core via helioseismology, coronal mass ejections, and extreme ultraviolet imaging.",
        keyDiscoveries: [
          "Mapped subsurface solar plasma rivers and convective flows using acoustic sound waves (helioseismology).",
          "Cataloged over 20,000 coronal mass ejections and pioneered real-time space weather forecasting.",
          "Became the most prolific comet hunter in history, discovering more than 5,000 Sungrazer comets."
        ],
        hardwareHighlight: "LASCO (Large Angle and Spectrometric Coronagraph) with three internal occulting disks simulating artificial solar eclipses."
      },
      {
        id: "sun-m3",
        name: "Solar Orbiter (SolO)",
        agency: "ESA",
        countryFlag: "🇪🇺 🇺🇸",
        launchYear: "2020",
        operationalPeriod: "2020 – Present (Active Mission)",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "Solar Orbiter Spacecraft",
        launcher: "Atlas V 411",
        summary: "ESA-led flagship mission with NASA participation. Uses repeated Venus and Earth gravity assists to tilt its orbital inclination up to 33°, providing humanity's first direct imaging and magnetograms of the Sun's uncharted polar regions.",
        keyDiscoveries: [
          "Discovered ubiquitous miniature flare eruptions nicknamed 'campfires' across the quiet solar surface.",
          "Captured the closest-ever high-resolution pictures of the solar transition region and coronal loops.",
          "Correlated in-situ solar energetic particles directly with specific source regions on the solar photosphere."
        ],
        hardwareHighlight: "Titanium heat shield coated with 'SolarBlack'—a specialized calcium phosphate powder made from burnt animal bone charcoal."
      },
      {
        id: "sun-m4",
        name: "Aditya-L1",
        agency: "ISRO",
        countryFlag: "🇮🇳",
        launchYear: "2023",
        operationalPeriod: "2023 – Present (Active Mission)",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "Aditya-L1 Solar Observatory",
        launcher: "PSLV-XL (C57)",
        summary: "India's first dedicated space mission to study the Sun. Inserted into a halo orbit around the Sun-Earth Lagrange point L1 (~1.5 million km from Earth) to provide continuous, unobstructed observations of the photosphere, chromosphere, and corona.",
        keyDiscoveries: [
          "Captured multi-wavelength coronal spectroscopy revealing dynamic plasma heating and Doppler velocity shifts.",
          "Measured magnetic field topology and directional dynamics of severe Coronal Mass Ejections.",
          "Observed high-energy solar X-ray flares with the HEL1OS spectrometer without atmospheric attenuation."
        ],
        hardwareHighlight: "VELC (Visible Emission Line Coronagraph) capable of capturing 1,440 images of the solar corona per day at high spectral resolution."
      },
      {
        id: "sun-m5",
        name: "Ulysses",
        agency: "Joint International",
        countryFlag: "🇪🇺 🇺🇸",
        launchYear: "1990",
        operationalPeriod: "1990 – 2009 (18.6 Years)",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Ulysses Spacecraft",
        launcher: "Space Shuttle Discovery (STS-41) / IUS / PAM-S",
        summary: "A joint ESA/NASA mission that was the first spacecraft in history to leave the ecliptic plane. Ulysses utilized a massive gravity assist from Jupiter to swing into an 80° polar orbit around the Sun, completing three complete passes over the solar poles.",
        keyDiscoveries: [
          "Proved that the solar wind from the poles travels at twice the speed (~750 km/s) of the equatorial solar wind.",
          "Discovered that the solar magnetic field is unipolar at the poles during solar minimum.",
          "Demonstrated that the Sun's heliospheric magnetic field strength had decreased to a 50-year low."
        ],
        hardwareHighlight: "Hydrazine attitude propulsion and radioisotope thermoelectric generator (RTG) built to withstand the frigid 5.4 AU Jupiter transit."
      },
      {
        id: "sun-m6",
        name: "Genesis",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "2001",
        operationalPeriod: "2001 – 2004",
        missionType: "Sample Return",
        status: "Completed / Historic",
        spacecraft: "Genesis Sample Return Capsule",
        launcher: "Delta II 7326",
        summary: "Stationed at the Sun-Earth Lagrange Point L1 for 850 days, Genesis deployed ultra-pure collectors made of silicon, gold, sapphire, and diamond to capture pristine solar wind ions before returning the capsule to Earth.",
        keyDiscoveries: [
          "Provided the first precise laboratory measurements of oxygen and nitrogen isotope ratios in the original solar nebula.",
          "Confirmed that Earth and inner terrestrial planets are enriched in oxygen-16 compared to the Sun.",
          "Supplied direct physical samples of the primordial matter from which the solar system formed."
        ],
        hardwareHighlight: "Aerogel and ultra-pure semiconductor array tiles designed to implant solar wind ions with zero terrestrial contamination."
      }
    ]
  },
  {
    name: "Mercury",
    slug: "mercury",
    id: "MER-001",
    tagline: "Inner Core Dynamo / Contracted Lithosphere",
    mass: "3.285 × 10²³",
    gravity: "3.70",
    orbit: "88 Days",
    temp: "-173° to 427°",
    tempType: "(EXTREME)",
    description: "The smallest planet in the solar system and closest to the Sun. It boasts a monstrous metallic core occupying 85% of its radius, an exosphere streaming a sodium tail 4 million km into space, and water ice in permanently shadowed polar craters.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS7peH10XVbHz_iAq4Tk1jmgu4lLOXLQ1o90JZGL4DQGPndYeLMB6qveSCtgcm_IZmow4_-gv-wDPUUTgAz3ATDetE7McRxnjaeVP8_jdvuqZmox6c_za6xntaquVjNhXUp_xRByWaUsjWOWKcc7nwF6wwU1eGe7EKBX1TA0q-z8MQhbpSFWm1OJydMf3fhmPQDy070v8g4vKjGgjQ1_98VMYF2-I1TAOUEyTndssgGOh0-gfY7RRxGdKRf3ZyX4iMBl6Qn4k73EYJ",
    altText: "A highly detailed render of planet Mercury in deep space.",
    color: "#8d9288",
    classification: "Terrestrial Planet",
    orbitDistance: 110,
    size: 14,
    speed: 0.008,
    chips: ["Massive Iron Core", "Sodium Comet Tail", "Shrinking Lithosphere", "Polar Water Ice"],
    atmosComp: [
      { name: "Oxygen (O₂)", percentage: 42.0, color: "#8d9288" },
      { name: "Sodium (Na)", percentage: 29.0, color: "#eac331" },
      { name: "Hydrogen (H₂)", percentage: 22.0, color: "#b3cea7" },
      { name: "Helium (He)", percentage: 7.0, color: "#ffe07f" }
    ],
    hotspots: [
      { name: "Caloris Basin Magneto-anomaly", top: "35%", left: "45%", desc: "A massive 1,550 km impact basin surrounded by 2 km high mountains with localized magnetic traps." },
      { name: "Discovery Scarp", top: "60%", left: "30%", desc: "Tectonic thrust fault cliff rising 3 km high, carved as the whole planet contracted and shrank." }
    ],
    wonders: [
      {
        id: "mer-w1",
        title: "Disproportionate Iron Core (The Iron Cannonball)",
        category: "Anatomy & Core",
        description: "Mercury's interior is dominated by a giant iron-nickel core measuring ~4,000 km in diameter, accounting for roughly 85% of the planet's entire radius and over 60% of its total mass. Scientists theorize a massive proto-planetary collision stripped away much of its original silicate crust and mantle in the early solar system.",
        scientificSignificance: "Generates an active global magnetic dipole despite the planet's slow rotation, proving a partially molten outer core layer sustained by light elements like sulfur.",
        metric: { label: "Core Radius Share", value: "85% of Planet" },
        tag: "CORE DYNAMICS"
      },
      {
        id: "mer-w2",
        title: "The Shrinking Planet (Lobate Scarps)",
        category: "Surface Phenomenon",
        description: "As Mercury's colossal iron core slowly cooled over billions of years, the entire planet contracted in volume. This global shrinkage buckled the solid silicate crust, thrusting towering cliff ridges (called lobate scarps) hundreds of kilometers across the surface, up to 3 km in vertical relief.",
        scientificSignificance: "Mercury is one of the few tectonically active bodies in the solar system without plate tectonics; its thrust faults indicate continuous one-plate cooling strain.",
        metric: { label: "Global Radius Loss", value: "~7 km contraction" },
        tag: "GLOBAL SHRINKAGE"
      },
      {
        id: "mer-w3",
        title: "Comet-Like Glowing Sodium Exosphere Tail",
        category: "Atmospheric Dynamic",
        description: "Solar wind photons and micrometeoroids strike Mercury's surface, sputtering sodium atoms into a diffuse exosphere. Radiation pressure from the nearby Sun pushes these neutral sodium particles away from the Sun, creating a glowing yellow tail stretching over 4 million kilometers (2.5 million miles) into space.",
        scientificSignificance: "Demonstrates surface-bounded exosphere interaction with direct solar photon flux, visible with ground-based coronagraph filters.",
        metric: { label: "Tail Length", value: "4,000,000 km" },
        tag: "SODIUM PLUME"
      },
      {
        id: "mer-w4",
        title: "Polar Ice in Permanent Darkness (Shadow Craters)",
        category: "Extreme Environment",
        description: "Because Mercury's axial tilt is virtually zero (only 0.034°), the floors of deep craters near its north and south poles never receive direct sunlight. Despite daytime temperatures exceeding 427°C at the equator, these polar cold traps stay at a permanent -173°C to -223°C and harbor pure water ice blankets.",
        scientificSignificance: "Radar reflectivity from Arecibo Observatory and MESSENGER neutron spectroscopy confirmed billions of tons of water ice insulated beneath dark organic-rich hydrocarbons.",
        metric: { label: "Water Ice Stored", value: "100–1000 Billion Tons" },
        tag: "CRYOGENIC TRAPS"
      }
    ],
    missions: [
      {
        id: "mer-m1",
        name: "MESSENGER",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "2004",
        operationalPeriod: "2004 – 2015 (Orbital Ops 2011–2015)",
        missionType: "Orbiter",
        status: "Completed / Historic",
        spacecraft: "MESSENGER Probe (MErcury Surface, Space ENvironment, GEochemistry, and Ranging)",
        launcher: "Delta II 7925H-9.5",
        summary: "The first spacecraft to ever orbit Mercury. MESSENGER orbited for over 4 years (4,104 orbits), returning 289,000+ high-resolution images and mapping 100% of the planetary topography with laser altimetry.",
        keyDiscoveries: [
          "Confirmed the presence of abundant water ice in permanently shadowed polar craters using neutron spectrometry.",
          "Discovered unexpectedly high concentrations of volatile elements (potassium, sulfur, sodium, chlorine), overturning prior planetary formation theories.",
          "Mapped global magnetic field offsets and confirmed the liquid outer core."
        ],
        hardwareHighlight: "Dual ceramic solar shade woven from Nextel ceramic fabric protecting instruments from 450°C solar glare."
      },
      {
        id: "mer-m2",
        name: "Mariner 10",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1973",
        operationalPeriod: "1973 – 1975",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Mariner 10 Spacecraft",
        launcher: "Atlas-Centaur",
        summary: "Pioneered interplanetary gravitational assists (using Venus's gravity to reach Mercury). Performed three historic close flybys in 1974–1975, capturing the first close-up pictures of Mercury's Moon-like cratered terrain.",
        keyDiscoveries: [
          "Discovered Mercury's surprising intrinsic magnetic field (~1% of Earth's).",
          "Mapped 45% of the planet's surface and imaged the immense Caloris impact basin.",
          "Measured the extreme day-to-night temperature plunge from 187°C down to -183°C."
        ],
        hardwareHighlight: "First spacecraft to use solar radiation pressure on its solar panels as a passive attitude control thruster."
      },
      {
        id: "mer-m3",
        name: "BepiColombo",
        agency: "Joint International",
        countryFlag: "🇪🇺 🇯🇵",
        launchYear: "2018",
        operationalPeriod: "2018 – Present (Orbital insertion 2026)",
        missionType: "Fleet / En Route",
        status: "Active Operation",
        spacecraft: "MPO (ESA Planetary Orbiter) + MMO 'Mio' (JAXA Magnetospheric Orbiter)",
        launcher: "Ariane 5 ECA",
        summary: "A joint flagship mission by ESA and JAXA. The spacecraft stacks two dedicated scientific orbiters and uses high-efficiency ion thrusters with 9 planetary gravity assists (Earth, Venus twice, Mercury 6 times).",
        keyDiscoveries: [
          "Conducted close gravity-assist flybys capturing ultra-high detail images of lobate scarps and craters.",
          "Measured Mercury's ion exosphere composition and magnetic field fluctuations during approach passes.",
          "Set to perform simultaneous dual-orbit spatial mapping of the magnetosphere-surface interaction in 2026."
        ],
        hardwareHighlight: "Solar Electric Propulsion (SEP) module powered by four QinetiQ T5 ion thrusters generating up to 290 mN thrust."
      }
    ]
  },
  {
    name: "Venus",
    slug: "venus",
    id: "VEN-001",
    tagline: "Runaway Greenhouse Crucible / Super-Rotating Atmosphere",
    mass: "4.867 × 10²⁴",
    gravity: "8.87",
    orbit: "225 Days",
    temp: "464°",
    tempType: "(TEMP_MAX)",
    description: "Earth's searing twin shrouded in opaque sulfuric acid clouds. Its dense CO₂ atmosphere generates an extreme greenhouse effect heating the surface to 464°C under 92 atmospheres of crushing pressure, with winds in the cloud tops circling the planet in just 4 days.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWmHw7LRqe_ZUZWFE59RkyNK3Y0x5LO6ZDTTRiOLOuupGv20jyIHqxB1thVRUULfl_XwKRnPpHUY1T1KTNWqVWM0P5mbZXevfNwrJS6wYLzFAjdSD2cq9V2NFVNo-ahK-2nJK4OdUQSSDivA14YI3Ct2QveffOlbWvmlGb9tU6blxB5xs-XisIVpI_tlZxPuIZCKgh_lV_AfkY7iN_t9PyqIEjnc-MZDOGzL_ysrIxPY_0hm7d6daODwTp4ARFZSTYV2RomBkjojpa",
    altText: "A majestic golden visual of planet Venus enveloped in toxic sulfuric cloud bands.",
    color: "#eac331",
    classification: "Atmospheric Hell",
    orbitDistance: 160,
    size: 18,
    speed: 0.006,
    chips: ["92 atm Surface Pressure", "Retrograde Rotation", "Super-Rotating Wind", "Sulfuric Acid Rain"],
    atmosComp: [
      { name: "Carbon Dioxide (CO₂)", percentage: 96.5, color: "#eac331" },
      { name: "Nitrogen (N₂)", percentage: 3.5, color: "#b3cea7" },
      { name: "Sulfur Dioxide (SO₂)", percentage: 0.1, color: "#ffe07f" }
    ],
    hotspots: [
      { name: "Maat Mons Volcano Caldera", top: "55%", left: "62%", desc: "Highest shield volcano on Venus (8 km high), exhibiting radar signatures of recent volcanic eruptions." },
      { name: "Maxwell Montes", top: "25%", left: "42%", desc: "The highest mountain range on Venus (11 km above mean radius), covered in reflective radar-bright metallic frost." }
    ],
    wonders: [
      {
        id: "ven-w1",
        title: "Atmospheric Super-Rotation & 400 km/h Jet Streams",
        category: "Atmospheric Dynamic",
        description: "While Venus spins sluggishly on its axis once every 243 Earth days, its upper cloud deck rotates in just 4 Earth days—moving at supersonic speeds up to 400 km/h (250 mph). This massive atmospheric super-rotation is 60 times faster than the solid planet beneath it.",
        scientificSignificance: "Presents one of the greatest hydrodynamic puzzles in meteorology; thermal tides driven by solar heating pump momentum up through the dense atmosphere.",
        metric: { label: "Upper Wind Velocity", value: "360–400 km/h" },
        tag: "SUPER-ROTATION"
      },
      {
        id: "ven-w2",
        title: "Crushing Runaway Greenhouse & 92 Bar Pressure",
        category: "Extreme Environment",
        description: "The 96.5% CO₂ atmosphere acts as an inescapable thermal blanket, trapping solar heat until the surface reaches 464°C (867°F)—hot enough to melt lead and zinc. The surface pressure is a staggering 92 bar (9.3 MPa), identical to being submerged 900 meters (3,000 ft) beneath Earth's ocean.",
        scientificSignificance: "A primary cautionary model for climate science demonstrating how loss of planetary water oceans triggers catastrophic irreversible greenhouse warming.",
        metric: { label: "Surface Pressure", value: "92 × Earth Atmosphere" },
        tag: "GREENHOUSE APEX"
      },
      {
        id: "ven-w3",
        title: "Backward Retrograde Spin (Sun Rises in the West)",
        category: "Orbital Oddity",
        description: "Venus is one of only two planets in the solar system (along with Uranus) that spins in retrograde—clockwise when viewed from the north pole. Its rotation is so slow (243 Earth days per sidereal rotation) that a single Venusian day lasts longer than its entire orbital year (225 Earth days).",
        scientificSignificance: "Likely caused by a colossal proto-planet impact during the Late Heavy Bombardment or strong atmospheric tidal friction that flipped the planet's rotational momentum.",
        metric: { label: "Day vs Year Length", value: "1 Day = 1.08 Years" },
        tag: "RETROGRADE SPIN"
      },
      {
        id: "ven-w4",
        title: "Active Volcanism & Metallic Bismuth Frost",
        category: "Surface Phenomenon",
        description: "Venus hosts more than 1,600 major volcanoes. High up on the peaks of Maxwell Montes, extreme atmospheric temperatures cause volatile heavy metal sulfides and bismuth to vaporize at lower elevations and condense into a radar-shiny metallic frost coating the mountaintops.",
        scientificSignificance: "Recent Magellan radar re-examinations and Venus Express infrared hot-spot detection prove volcanoes like Maat Mons are actively erupting today.",
        metric: { label: "Total Volcano Count", value: "> 1,600 Formations" },
        tag: "METALLIC SNOW"
      }
    ],
    missions: [
      {
        id: "ven-m1",
        name: "Venera Program (Venera 4 – 16)",
        agency: "Soviet Space Program",
        countryFlag: "🇷🇺",
        launchYear: "1967 – 1983",
        operationalPeriod: "1967 – 1983",
        missionType: "Lander",
        status: "Completed / Historic",
        spacecraft: "Venera 7, 9, 13, 14 Landers & Orbiters",
        launcher: "Proton-K / Molniya-M",
        summary: "The pinnacle of Soviet planetary exploration. Venera 7 (1970) achieved the FIRST human soft-landing on another planet. Venera 9 (1975) beamed back the first surface photographs in history. Venera 13 (1982) survived 127 minutes under 465°C, drilling soil and transmitting the first panoramic color photos of the yellow-orange Venusian basalt plains.",
        keyDiscoveries: [
          "First in-situ measurements of 90+ atmosphere pressures and 460°C+ temperatures.",
          "First surface photos and audio recordings of wind on an alien planet.",
          "First robotic chemical X-ray fluorescence analysis of Venusian basaltic bedrock."
        ],
        hardwareHighlight: "Titanium spherical pressure vessels insulated with aerogel, phase-change lithium nitrate thermal sinks, and refrigerated descent cameras."
      },
      {
        id: "ven-m2",
        name: "Magellan Radar Mapper",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1989",
        operationalPeriod: "1989 – 1994",
        missionType: "Orbiter",
        status: "Completed / Historic",
        spacecraft: "Magellan Spacecraft (Synthetic Aperture Radar)",
        launcher: "Space Shuttle Atlantis (STS-30) / IUS",
        summary: "Equipped with high-resolution synthetic aperture radar (SAR) and altimetry, Magellan orbited Venus for 4 years, penetrating the global cloud shroud to map 98% of the surface at 100-meter resolution.",
        keyDiscoveries: [
          "Revealed that 85% of Venus's surface is covered in volcanic lava flows, vast pancake domes, and arachnoid tectonic fractures.",
          "Discovered that the entire surface is geologically young (~300–600 million years old), suggesting a catastrophic global resurfacing event.",
          "Pioneered operational aerobraking to circularize its orbit using the upper atmosphere."
        ],
        hardwareHighlight: "Dual-mode 3.7-meter high-gain radar antenna recycled from the Voyager backup hardware inventory."
      },
      {
        id: "ven-m3",
        name: "Venus Express",
        agency: "ESA",
        countryFlag: "🇪🇺",
        launchYear: "2005",
        operationalPeriod: "2006 – 2014",
        missionType: "Orbiter",
        status: "Completed / Historic",
        spacecraft: "Venus Express Orbiter",
        launcher: "Soyuz-Fregat",
        summary: "Europe's first Venus mission, dedicated to atmospheric composition, cloud structure dynamics, plasma interactions, and surface temperature anomalies.",
        keyDiscoveries: [
          "Discovered a dynamic, shape-shifting double-eyed vortex swirling over the South Pole.",
          "Detected transient spikes in atmospheric sulfur dioxide and thermal hotspot signatures on volcanic rift zones indicating active eruptions.",
          "Identified an ozone layer in the upper atmosphere and measured atmospheric water loss to the solar wind."
        ],
        hardwareHighlight: "VIRTIS (Visible and Infrared Thermal Imaging Spectrometer) capable of imaging surface infrared thermal glow through atmospheric windows."
      },
      {
        id: "ven-m4",
        name: "Akatsuki (Planet-C)",
        agency: "JAXA",
        countryFlag: "🇯🇵",
        launchYear: "2010",
        operationalPeriod: "2010 – Present (Orbit achieved 2015)",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "Akatsuki Climate Orbiter",
        launcher: "H-IIA 202",
        summary: "After an engine failure in 2010 caused it to miss initial orbital insertion, JAXA engineers executed an extraordinary second orbital insertion maneuver 5 years later in 2015 using attitude control RCS thrusters.",
        keyDiscoveries: [
          "Discovered massive stationary gravity waves stretching 10,000 km across the cloud tops generated by mountain ranges below.",
          "Mapped equatorial high-speed jet streams that periodically reverse direction, similar to Earth's quasi-biennial oscillation.",
          "Captured high-speed 3D lightning discharge tracking in cloud layers."
        ],
        hardwareHighlight: "Array of five specialized cameras spanning infrared, ultraviolet, and lightning search wavelengths."
      }
    ]
  },
  {
    name: "Earth",
    slug: "earth",
    id: "ERT-001",
    tagline: "Dynamic Biosphere / Recycled Lithospheric Plates",
    mass: "5.972 × 10²⁴",
    gravity: "9.81",
    orbit: "365.25 Days",
    temp: "15°",
    tempType: "(AVG)",
    description: "The planetary benchmark for life. Earth possesses dynamic tectonic recycling, vast liquid oceans covering 71% of its surface, a protective nitrogen-oxygen atmosphere, a self-sustaining magnetosphere, and a large stabilizing Moon.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5U6DeZJZ7rzS8LiWi4Wb8UJz302SXmocojuvG79372U399Z21UfaiEphe6_15szKY-KslIqgEeVrMhd1nn-Jq-Jb-pQMxS-MIXDk5-uDHIibYR4LYtOrAId-0F3H7tdD6YYgvQrt-dcm1QJpCE34WYbl65X-5Vny5S_KCjaO6o61GSudgHtzLJHYrICrFMOxdKfThiCVHfUNiovcS5QgGKcZbN92ngRhxG_-rMIJ3m0b0jD8bG1vSeP-AguKqjI6sI5bFJlwnnNbT",
    altText: "A gorgeous blue-green visualization of planet Earth and swirling white cloud cover.",
    color: "#b3cea7",
    classification: "Terrestrial Apex",
    orbitDistance: 220,
    size: 20,
    speed: 0.004,
    chips: ["Liquid Hydrosphere", "Plate Tectonics Active", "Magnetic Dynamo Shield", "Complex Biosphere"],
    atmosComp: [
      { name: "Nitrogen (N₂)", percentage: 78.08, color: "#b3cea7" },
      { name: "Oxygen (O₂)", percentage: 20.95, color: "#eac331" },
      { name: "Argon (Ar)", percentage: 0.93, color: "#ffb4ab" },
      { name: "Carbon Dioxide & Trace", percentage: 0.04, color: "#ffe07f" }
    ],
    hotspots: [
      { name: "Mariana Trench Abyssal Plain", top: "48%", left: "75%", desc: "Deepest oceanic tectonic subduction zone on Earth (11,034 m depth)." },
      { name: "Mid-Atlantic Ridge Hydrothermal Array", top: "42%", left: "28%", desc: "Global divergent tectonic rift system spewing mineral-rich hydrothermal vent plumes." }
    ],
    wonders: [
      {
        id: "ert-w1",
        title: "Active Subduction & Plate Tectonic Carbon Cycle",
        category: "Anatomy & Core",
        description: "Earth is the only known planet in the solar system with active, broken plate tectonics. Rigid lithospheric plates constantly collide, subduct into the hot mantle, and spread at mid-ocean ridges, recycling carbon dioxide and stabilizing the climate over hundreds of millions of years.",
        scientificSignificance: "Essential for long-term planetary habitability by preventing irreversible runaway greenhouse or icehouse states through the carbonate-silicate geochemical cycle.",
        metric: { label: "Plates Active", value: "7 Major / 8 Minor" },
        tag: "TECTONIC ENGINE"
      },
      {
        id: "ert-w2",
        title: "Liquid Water Oceans & Global Hydrosphere (71%)",
        category: "Surface Phenomenon",
        description: "Over 1.386 billion cubic kilometers of liquid water cover 71% of Earth's surface with an average depth of 3,688 meters. This immense thermal reservoir regulates global weather, drives atmospheric circulation, and cradles millions of marine species.",
        scientificSignificance: "Earth sits squarely in the Sun's circumstellar habitable zone (Goldilocks Zone) allowing water to exist simultaneously as gas, liquid, and solid ice.",
        metric: { label: "Ocean Water Volume", value: "1.386 Billion km³" },
        tag: "LIQUID HYDROSPHERE"
      },
      {
        id: "ert-w3",
        title: "Geodynamo Magnetosphere & Van Allen Belts",
        category: "Extreme Environment",
        description: "Convection of liquid molten iron in Earth's outer core powers a geodynamo that generates a strong planetary magnetic dipole. This shield deflects hazardous solar wind particles and cosmic rays into the Van Allen radiation belts, creating vibrant aurorae at polar latitudes.",
        scientificSignificance: "Prevents solar wind from stripping away the atmosphere and water into interplanetary space, which doomed ancient Mars.",
        metric: { label: "Dipole Field Strength", value: "25–65 µT at surface" },
        tag: "GEODYNAMO SHIELD"
      },
      {
        id: "ert-w4",
        title: "Massive Moon Axial Tilt Stabilization",
        category: "Orbital Oddity",
        description: "Earth is paired with an unusually large natural satellite (the Moon, 1/4 the diameter of Earth), formed by a giant impact with the Mars-sized protoplanet Theia 4.5 billion years ago. The Moon's gravitational torque stabilizes Earth's 23.5° axial tilt.",
        scientificSignificance: "Without the Moon, Earth's tilt would chaotically swing between 0° and 85° over millions of years, triggering devastating climate catastrophes.",
        metric: { label: "Axial Tilt Stability", value: "Locked at ~23.5°" },
        tag: "LUNAR STABILIZER"
      }
    ],
    missions: [
      {
        id: "ert-m1",
        name: "Sputnik 1 & Explorer 1",
        agency: "Joint International",
        countryFlag: "🇷🇺 🇺🇸",
        launchYear: "1957 / 1958",
        operationalPeriod: "1957 – 1958",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Sputnik 1 (Soviet Union) & Explorer 1 (NASA / JPL)",
        launcher: "R-7 Semyorka / Juno I",
        summary: "The inaugural missions of the Space Age. Sputnik 1 became the first artificial satellite in orbit, while Explorer 1 carried James Van Allen's Geiger counter and made the first major space science discovery: the Van Allen radiation belts.",
        keyDiscoveries: [
          "Confirmed orbital mechanics and upper atmospheric density variations.",
          "Discovered the Earth's toroidal trapped radiation belts (Van Allen Belts).",
          "Established satellite telecommunications and telemetry transmission standards."
        ],
        hardwareHighlight: "Explorer 1 onboard miniature Geiger-Müller cosmic ray detector designed by Dr. James Van Allen."
      },
      {
        id: "ert-m2",
        name: "Copernicus & Sentinel Earth Observation Constellation",
        agency: "ESA",
        countryFlag: "🇪🇺",
        launchYear: "2014 – Present",
        operationalPeriod: "2014 – Present",
        missionType: "Fleet / En Route",
        status: "Active Operation",
        spacecraft: "Sentinel-1, Sentinel-2, Sentinel-3, Sentinel-5P",
        launcher: "Vega / Soyuz",
        summary: "The world's most comprehensive civilian Earth observation program, capturing real-time synthetic aperture radar, multi-spectral optical imaging, ocean altimetry, and atmospheric air-quality chemistry.",
        keyDiscoveries: [
          "Continuous global monitoring of polar ice sheet melting in Greenland and Antarctica.",
          "Real-time tracking of atmospheric nitrogen dioxide, methane leaks, and aerosol plumes.",
          "Millimeter-level satellite radar interferometry tracking earthquake fault line displacements."
        ],
        hardwareHighlight: "C-band synthetic aperture radar and 13-band multispectral optical imagers delivering open-access public data daily."
      },
      {
        id: "ert-m3",
        name: "International Space Station (ISS)",
        agency: "Joint International",
        countryFlag: "🇺🇸 🇷🇺 🇪🇺 🇯🇵 🇨🇦",
        launchYear: "1998 – Present",
        operationalPeriod: "1998 – Present (Continuously crewed since Nov 2000)",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "ISS Habitation & Microgravity Laboratory Modules",
        launcher: "Proton-K, Space Shuttle, Soyuz, Falcon 9",
        summary: "The largest human-made structure in space (~109 meters across, 450 tons). A permanently crewed orbital laboratory hosting over 3,000 scientific investigations across biology, physics, astronomy, and human physiology.",
        keyDiscoveries: [
          "Alpha Magnetic Spectrometer (AMS-02) logged 200+ billion cosmic ray events searching for dark matter and antimatter.",
          "First 3D bioprinting of human tissue and protein crystal growth in microgravity.",
          "Studied long-duration human spaceflight effects on DNA telomeres and cardiovascular health."
        ],
        hardwareHighlight: "One-acre solar array generating 120 kilowatts of electrical power and the robotic Canadarm2 manipulator."
      }
    ]
  },
  {
    name: "Mars",
    slug: "mars",
    id: "MRS-001",
    tagline: "Iron Oxide Lithosphere / Ancient Fluvial Deltas",
    mass: "6.39 × 10²³",
    gravity: "3.72",
    orbit: "687 Days",
    temp: "-62°",
    tempType: "(AVG)",
    description: "The Red Planet. A frigid desert world colored rust-red by iron oxide dust. It features the largest shield volcano in the solar system (Olympus Mons), a canyon system spanning the width of the United States (Valles Marineris), and billions of years of fossilized river deltas and lakes.",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80",
    altText: "A spectacular photorealistic high-fidelity render of Mars showing ancient canyons and red dust.",
    color: "#ffb4ab",
    classification: "Terrestrial Desert",
    orbitDistance: 280,
    size: 16,
    speed: 0.003,
    chips: ["Olympus Mons Volcano", "Subsurface Ice Glaciers", "Fluvial River Remnants", "Global Dust Storms"],
    atmosComp: [
      { name: "Carbon Dioxide (CO₂)", percentage: 95.32, color: "#ffb4ab" },
      { name: "Nitrogen (N₂)", percentage: 2.6, color: "#b3cea7" },
      { name: "Argon (Ar)", percentage: 1.9, color: "#ffe07f" },
      { name: "Oxygen (O₂)", percentage: 0.13, color: "#eac331" }
    ],
    hotspots: [
      { name: "Olympus Mons Caldera", top: "30%", left: "40%", desc: "The largest shield volcano in the solar system, standing 21.9 km high with a base the size of France." },
      { name: "Valles Marineris Canyon", top: "52%", left: "58%", desc: "A gigantic tectonic rift canyon system stretching over 4,000 km long and 7 km deep." },
      { name: "Jezero Crater Delta", top: "28%", left: "68%", desc: "Ancient lake basin where the Perseverance rover is coring astrobiological rock samples." }
    ],
    wonders: [
      {
        id: "mrs-w1",
        title: "Olympus Mons (Tallest Volcano in the Solar System)",
        category: "Surface Phenomenon",
        description: "Olympus Mons towers 21.9 kilometers (72,000 ft) above the Martian datum—nearly three times the height of Mount Everest. Its massive caldera spans 80 km across, and its base covers an area the size of the entire nation of France (~300,000 km²).",
        scientificSignificance: "Because Mars lacks moving tectonic plates, a stationary mantle magma plume erupted continuously over hundreds of millions of years in the exact same spot, building the gargantuan volcanic shield.",
        metric: { label: "Peak Elevation", value: "21.9 km (72,000 ft)" },
        tag: "MEGA VOLCANO"
      },
      {
        id: "mrs-w2",
        title: "Valles Marineris (The Grand Canyon of Mars)",
        category: "Surface Phenomenon",
        description: "A gigantic canyon network stretching over 4,000 kilometers (2,500 miles) across the Martian equator, up to 200 km wide and 7 kilometers (23,000 ft) deep. If placed on Earth, it would stretch from New York to Los Angeles.",
        scientificSignificance: "Formed as a colossal tectonic crack when the neighboring Tharsis volcanic bulge swelled up and ruptured the crust during Mars's early geologic epoch.",
        metric: { label: "Canyon Length", value: "4,000 km length" },
        tag: "TECTONIC CHASM"
      },
      {
        id: "mrs-w3",
        title: "Planet-Engulfing Global Dust Storms",
        category: "Atmospheric Dynamic",
        description: "During southern Martian summer perihelion, intense solar heating drives thermal updrafts that hoist fine iron-oxide dust particles 50 km high into the stratosphere. These local storms merge into apocalyptic global dust veils that completely shroud the entire planet from space for months at a time.",
        scientificSignificance: "Dramatically alters atmospheric thermal structure, strips water vapor into space via solar UV dissociation, and poses severe operational challenges for solar-powered robotic explorers.",
        metric: { label: "Atmospheric Opacity", value: "Tau > 8.0 (Near Total Darkness)" },
        tag: "GLOBAL DUST VEIL"
      },
      {
        id: "mrs-w4",
        title: "Massive Subsurface Water Ice Sheets & Ancient Oceans",
        category: "Anatomy & Core",
        description: "Radar sounders on Mars Express and Mars Reconnaissance Orbiter have mapped vast underground water-ice glaciers (some over 1 km thick) buried under thin soil layers at mid-latitudes, along with dried-up ancient northern ocean shorelines.",
        scientificSignificance: "Confirms Mars was once a warm, wet world with a thick atmosphere and liquid rivers ~3.8 billion years ago, providing prime targets for future crewed resource utilization (ISRU).",
        metric: { label: "Subsurface Ice Reserve", value: "Over 5 Million km³" },
        tag: "FROZEN HYDROSPhERE"
      }
    ],
    missions: [
      {
        id: "mrs-m1",
        name: "Perseverance Rover & Ingenuity Helicopter",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "2020",
        operationalPeriod: "2021 – Present",
        missionType: "Rover",
        status: "Active Operation",
        spacecraft: "Perseverance Rover + Ingenuity Mars Helicopter",
        launcher: "Atlas V 541",
        summary: "Landed in Jezero Crater using Terrain-Relative Navigation and the sky crane system. Perseverance is collecting and sealing drill cores of ancient river delta sediments for the Mars Sample Return mission. Its companion, the Ingenuity helicopter, achieved the FIRST powered, controlled flight on another planet, completing 72 flights.",
        keyDiscoveries: [
          "Confirmed Jezero Crater was a long-lived ancient lake bed with rich clay and carbonate mineral deposits.",
          "MOXIE instrument extracted high-purity breathable oxygen directly from Martian atmospheric CO₂.",
          "Demonstrated aerial rotorcraft reconnaissance in an atmosphere less than 1% of Earth's density."
        ],
        hardwareHighlight: "SuperCam laser-induced breakdown spectrometer and SHERLOC deep-UV Raman astrobiology sensor."
      },
      {
        id: "mrs-m2",
        name: "Curiosity Rover (Mars Science Laboratory)",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "2011",
        operationalPeriod: "2012 – Present",
        missionType: "Rover",
        status: "Active Operation",
        spacecraft: "Curiosity Rover",
        launcher: "Atlas V 541",
        summary: "A car-sized nuclear-powered robotic laboratory exploring Gale Crater and climbing Mount Sharp (Aeolis Mons). Curiosity has traversed over 32 km, analyzing sedimentary mudstones and ancient lakebeds.",
        keyDiscoveries: [
          "Proved ancient Mars had freshwater lakes with neutral pH, carbon, hydrogen, oxygen, phosphorus, and sulfur—ideal for microbial life.",
          "Detected indigenous organic carbon molecules preserved in 3.5-billion-year-old mudstones.",
          "Measured seasonal background methane spikes and transient plume variations in the atmosphere."
        ],
        hardwareHighlight: "SAM (Sample Analysis at Mars) miniature chemistry suite with gas chromatograph, mass spectrometer, and laser spectrometer."
      },
      {
        id: "mrs-m3",
        name: "Tianwen-1 & Zhurong Rover",
        agency: "CNSA",
        countryFlag: "🇨🇳",
        launchYear: "2020",
        operationalPeriod: "2020 – Present",
        missionType: "Rover",
        status: "Active Operation",
        spacecraft: "Tianwen-1 Orbiter + Deployable Lander + Zhurong Rover",
        launcher: "Long March 5",
        summary: "China's breakthrough first Mars mission achieved orbit insertion, soft landing, and rover deployment all on its very first attempt. Zhurong explored the vast northern plains of Utopia Planitia.",
        keyDiscoveries: [
          "Subsurface ground-penetrating radar discovered buried paleoflood channels and layered sediment structures up to 80 meters deep.",
          "Identified hydrated sulfate minerals indicating liquid water activity during the younger Amazonian epoch.",
          "Mapped global Martian surface composition and ionosphere variations with the high-resolution orbiter."
        ],
        hardwareHighlight: "RoSub Ground-Penetrating Radar dual-frequency sounding system probing subsurface geology."
      },
      {
        id: "mrs-m4",
        name: "Mars Express",
        agency: "ESA",
        countryFlag: "🇪🇺",
        launchYear: "2003",
        operationalPeriod: "2003 – Present",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "Mars Express Orbiter",
        launcher: "Soyuz-FG / Fregat",
        summary: "Europe's veteran Mars orbiter celebrating over two decades in orbit. Carries the High Resolution Stereo Camera (HRSC) producing spectacular 3D full-color maps of volcanoes, river valleys, and polar ice sheets.",
        keyDiscoveries: [
          "MARSIS subsurface radar detected signatures of liquid subglacial water lakes beneath the South Polar layered deposits.",
          "Discovered methane traces in the Martian atmosphere, sparking global astrobiological investigations.",
          "Mapped auroral emissions and the direct stripping of atmospheric oxygen ions by solar wind."
        ],
        hardwareHighlight: "MARSIS 40-meter dipole antenna array transmitting low-frequency radar pulses deep into the crust."
      },
      {
        id: "mrs-m5",
        name: "Mars Orbiter Mission (Mangalyaan)",
        agency: "ISRO",
        countryFlag: "🇮🇳",
        launchYear: "2013",
        operationalPeriod: "2013 – 2022",
        missionType: "Orbiter",
        status: "Completed / Historic",
        spacecraft: "MOM Spacecraft",
        launcher: "PSLV-XL C25",
        summary: "India's landmark interplanetary mission, which made ISRO the fourth space agency to reach Mars and the first in history to succeed on its maiden attempt, achieved at an astonishingly lean budget of $74 million.",
        keyDiscoveries: [
          "Mapped full-disc Martian albedo and dust storm evolution using the Mars Color Camera (MCC).",
          "Studied the escape rate of neutral exospheric gases and hydrogen Lyman-alpha emissions.",
          "Captured spectacular high-altitude images of Mars's moons Phobos and Deimos."
        ],
        hardwareHighlight: "Mars Color Camera and Thermal Infrared Imaging Spectrometer engineered with ultra-lightweight carbon-composite structures."
      },
      {
        id: "mrs-m6",
        name: "Viking 1 & 2",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1975",
        operationalPeriod: "1975 – 1982",
        missionType: "Lander",
        status: "Completed / Historic",
        spacecraft: "Viking 1 & 2 Orbiters and Landers",
        launcher: "Titan IIIE / Centaur",
        summary: "The ambitious dual orbiter-lander missions that delivered the first successful long-duration operational landings on Mars. Operated biological laboratories on the surface to search for alien microbial life.",
        keyDiscoveries: [
          "Conducted the first in-situ biology experiments (Labeled Release, Pyrolytic Release, Gas Exchange).",
          "Returned over 50,000 high-resolution orbiter photographs showing dry riverbeds, outflow channels, and mega-dunes.",
          "Analyzed the atmosphere directly, measuring nitrogen, argon, and krypton isotope ratios that later proved Martian meteorites on Earth originated from Mars."
        ],
        hardwareHighlight: "Radioisotope Thermoelectric Generators (RTGs) and automated GCMS soil robotic sampler arm."
      }
    ]
  },
  {
    name: "Jupiter",
    slug: "jupiter",
    id: "JUP-001",
    tagline: "Monarch of the Gas Giants / Metallic Liquid Dynamo",
    mass: "1.898 × 10²⁷",
    massMultiplier: "317.8 M⊕",
    gravity: "24.79",
    orbit: "11.86 YRS",
    temp: "-110°",
    tempType: "(AVG)",
    description: "The supreme giant of our solar system, containing more mass than all other planets combined. Beneath its mesmerizing ammonia cloud bands lies a 40,000 km deep ocean of liquid metallic hydrogen, an anticyclonic Great Red Spot storm, and a titanic magnetic field.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLKnXXfD4lRaCTtAdsJLkNa3AHhd-LblVaqHGUrd_nGDIcz8Mi_HvRA_YYGL4rsGph-3L1V3GpIIdf8Hbn-oAqjuez3WHEwVsO0sOla6WI67_zCtes2FcNsqYVV8OtIxuoTxoGSIbcO2vS-D0vIYvaM-xBWucav3IMwo2YiegmDf45AVk6yxIOup8X9tnDQQX8Q5OBeZZ0vDCZ9iLLGnmGNh80QWskHFAqy8wLfLb-orrxIdmgVwsOl13qNU89m5kQ2ZBwREIm63Yi",
    altText: "A beautiful render of planet Jupiter with detailed gas bands.",
    color: "#cca70b",
    classification: "Gas Giant",
    orbitDistance: 360,
    size: 32,
    speed: 0.002,
    chips: ["Liquid Metallic Hydrogen", "Great Red Spot", "95 Moons", "20,000x Earth Magnetosphere"],
    atmosComp: [
      { name: "Hydrogen (H₂)", percentage: 89.8, color: "#cca70b" },
      { name: "Helium (He)", percentage: 10.2, color: "#ffe07f" },
      { name: "Methane & Ammonia", percentage: 0.1, color: "#b3cea7" }
    ],
    hotspots: [
      { name: "Great Red Spot Core", top: "65%", left: "55%", desc: "A colossal anticyclonic storm larger than Earth that has raged continuously for over 350 years." },
      { name: "Io Plasma Torus & Auroral Oval", top: "25%", left: "80%", desc: "High-voltage 400,000 V flux tube connecting Io's volcanic plumes directly to Jupiter's poles." }
    ],
    wonders: [
      {
        id: "jup-w1",
        title: "Liquid Metallic Hydrogen Ocean & Super-Dynamo",
        category: "Anatomy & Core",
        description: "At depths beyond 10,000 km, extreme pressures exceeding 2 million atmospheres crush hydrogen molecules until electrons break free from protons. The hydrogen transforms into an electrically conductive liquid metallic ocean tens of thousands of kilometers deep.",
        scientificSignificance: "Rapid rotation of this conductive metallic fluid creates a magnetic field 20,000 times stronger than Earth's, forming the largest contiguous structure in the solar system.",
        metric: { label: "Metallic Layer Depth", value: "~40,000 km deep" },
        tag: "METALLIC OCEAN"
      },
      {
        id: "jup-w2",
        title: "The Great Red Spot (Centuries-Old Megastorm)",
        category: "Atmospheric Dynamic",
        description: "A gigantic crimson anticyclone measuring ~16,000 km across (1.3 times the diameter of Earth), rotating counter-clockwise with peripheral wind speeds exceeding 430–680 km/h (270–420 mph). Roots of the storm penetrate more than 300 km deep into the gas giant's interior.",
        scientificSignificance: "Fueled by internal heat and atmospheric shearing; infrared spectroscopy indicates its iconic brick-red color comes from solar ultraviolet photolysis of ammonium hydrosulfide and acetylene.",
        metric: { label: "Storm Width", value: "~16,000 km (Earth Size)" },
        tag: "GREAT RED SPOT"
      },
      {
        id: "jup-w3",
        title: "The Io Flux Tube & 400,000 Volt Plasma Circuit",
        category: "Extreme Environment",
        description: "Jupiter's innermost Galilean moon, Io, erupts hundreds of tons of volcanic sulfur dioxide per second into space. Jupiter's sweeping magnetic field ionizes this material into a donut-shaped plasma torus, generating a continuous 5-million-ampere electrical current at 400,000 volts.",
        scientificSignificance: "Drives blinding ultraviolet and X-ray polar aurorae hundreds of times more energetic than Earth's most violent auroral substorms.",
        metric: { label: "Current Conduit", value: "5,000,000 Amperes" },
        tag: "PLASMA TORUS"
      },
      {
        id: "jup-w4",
        title: "Miniature Solar System (95 Moons & Ocean Worlds)",
        category: "Orbital Oddity",
        description: "Jupiter acts as a gravitational monarch commanding 95 recognized moons. Its four massive Galilean moons (Io, Europa, Ganymede, Callisto) represent unique worlds: Europa harbors a global subsurface liquid water ocean with more water than all of Earth's oceans combined, while Ganymede is larger than Mercury.",
        scientificSignificance: "Europa and Ganymede are the premier candidates in the outer solar system for astrobiology and extraterrestrial ocean life supported by tidal geothermal heating.",
        metric: { label: "Confirmed Moons", value: "95 Satellites" },
        tag: "GALILEAN SATELLITES"
      }
    ],
    missions: [
      {
        id: "jup-m1",
        name: "Juno",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "2011",
        operationalPeriod: "2016 – Present",
        missionType: "Orbiter",
        status: "Active Operation",
        spacecraft: "Juno Polar Orbiter",
        launcher: "Atlas V 551",
        summary: "The first solar-powered mission to the outer planets. Juno flies in close, highly elliptical polar orbits dipping below Jupiter's deadly radiation belts to probe deep atmospheric composition, core gravity harmonics, and polar cyclonic clusters.",
        keyDiscoveries: [
          "Discovered that Jupiter's core is 'fuzzy' and dilute—a diffuse mixture of heavy rock and metallic hydrogen spanning half the planet's radius.",
          "Imaged geometric polygonal clusters of cyclonic storms at the North Pole (8 storms around 1 central vortex) and South Pole (5 around 1).",
          "Microwave radiometer revealed that atmospheric water and ammonia abundance varies down to hundreds of kilometers."
        ],
        hardwareHighlight: "Radiation vault crafted with 1-cm thick solid titanium walls shielding sensitive computers from gigarads of radiation."
      },
      {
        id: "jup-m2",
        name: "Galileo Mission & Atmospheric Probe",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1989",
        operationalPeriod: "1989 – 2003",
        missionType: "Atmospheric Probe",
        status: "Completed / Historic",
        spacecraft: "Galileo Orbiter + Atmospheric Entry Probe",
        launcher: "Space Shuttle Atlantis (STS-34) / IUS",
        summary: "The first dedicated orbiter of Jupiter (14 years in flight, 8 years orbiting). In December 1995, its atmospheric entry probe slammed into Jupiter's clouds at 170,000 km/h, surviving extreme 228g deceleration to beam back in-situ data for 58 minutes down to 23 bar.",
        keyDiscoveries: [
          "Discovered strong evidence of a global salty liquid water ocean beneath Europa's cracked ice crust.",
          "Discovered that Ganymede has its own self-generated magnetic dipole field—the only moon known to possess one.",
          "Witnessed the historic multi-fragment impact of Comet Shoemaker-Levy 9 into Jupiter's atmosphere in 1994."
        ],
        hardwareHighlight: "Carbon-phenolic thermal heat shield dissipating over 250 Megawatts of radiant heat during atmospheric plunge."
      },
      {
        id: "jup-m3",
        name: "Voyager 1 & 2",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1977",
        operationalPeriod: "1979 Flybys (Voyager 1: Mar 1979, Voyager 2: Jul 1979)",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Voyager 1 & Voyager 2 Probes",
        launcher: "Titan IIIE / Centaur",
        summary: "Transformed our understanding of the Jovian system during historic close flybys, capturing over 33,000 high-resolution images of atmospheric dynamics and Galilean moons.",
        keyDiscoveries: [
          "Discovered active sulfur cryovolcanism on Io—the first active volcanoes discovered beyond Earth.",
          "Discovered Jupiter's faint, dusty planetary ring system.",
          "Revealed intricate swirling shear patterns and lightning storms within the Great Red Spot."
        ],
        hardwareHighlight: "Dual redundant digital tape recorders and 3.7-meter parabolic high-gain dish transmitting back across the outer solar system."
      },
      {
        id: "jup-m4",
        name: "JUICE (Jupiter Icy Moons Explorer)",
        agency: "ESA",
        countryFlag: "🇪🇺",
        launchYear: "2023",
        operationalPeriod: "2023 – Present (Arrival 2031)",
        missionType: "Fleet / En Route",
        status: "Active Operation",
        spacecraft: "JUICE Spacecraft",
        launcher: "Ariane 5 ECA",
        summary: "ESA's flagship mission en route to explore Jupiter and perform detailed investigations of the three ocean-bearing moons: Ganymede, Callisto, and Europa. In 2034, JUICE will enter orbit around Ganymede, becoming the first spacecraft to orbit a moon other than Earth's.",
        keyDiscoveries: [
          "Executed the world's first Lunar-Earth gravity-assist maneuver in August 2024.",
          "Equipped to measure sub-surface ocean thickness and liquid conductivity via radar and ice-penetrating instruments."
        ],
        hardwareHighlight: "RIME (Radar for Icy Moons Exploration) 16-meter deployable ice-penetrating radar antenna."
      }
    ]
  },
  {
    name: "Saturn",
    slug: "saturn",
    id: "SAT-001",
    tagline: "The Ringed Jewel / North Polar Hexagonal Vortex",
    mass: "5.683 × 10²⁶",
    massMultiplier: "95.16 M⊕",
    gravity: "10.44",
    orbit: "29.45 Years",
    temp: "-139°",
    tempType: "(AVG)",
    description: "The jewel of the solar system, surrounded by a breathtaking ring system spanning 282,000 km yet only 10 meters thick on average. Saturn has a density lower than liquid water, a North Polar geometric hexagonal jet stream, and ocean worlds like Titan and Enceladus.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOm73pkf_20R0pPwcUAY65zv90nyG4UG_xQyy-z7K9KMTtiQLvLI0ReCZZTsn7bGd-kN6VD2kclnLJg4g7L6HyvPJa29b0FL2MR9S2Th2kopQUxduxIWz2-YUH8w-FE8xZIGP0SFJnMkGBTS_BuBkNWOrCFjUE_EnSn8ywmDg6q6luRoFseajg1LsKJvzaqTITN_RJcMKIdljJMAj27vj7_1IRSbZVyZXQReX51YAi-yBddwGuTOeH1hQm8UOQvls6MpnWL2qznjzu",
    altText: "Saturn in space with its magnificent icy planetary rings.",
    color: "#ffe07f",
    classification: "Ringed Gas Giant",
    orbitDistance: 440,
    size: 28,
    speed: 0.0012,
    chips: ["99% Water-Ice Rings", "Polar Hexagon Jet Stream", "Floats in Water (0.687 g/cm³)", "146 Moons"],
    atmosComp: [
      { name: "Hydrogen (H₂)", percentage: 96.3, color: "#b3cea7" },
      { name: "Helium (He)", percentage: 3.25, color: "#ffe07f" },
      { name: "Methane (CH₄)", percentage: 0.45, color: "#cca70b" }
    ],
    hotspots: [
      { name: "Hexagon Jet Stream Vortex", top: "15%", left: "48%", desc: "A 30,000 km wide six-sided geometric storm locked at the North Pole with a central vortex eye." },
      { name: "Cassini Division Threshold", top: "48%", left: "20%", desc: "A 4,800 km wide dark gap between Ring A and Ring B cleared out by orbital resonance with moon Mimas." }
    ],
    wonders: [
      {
        id: "sat-w1",
        title: "The Majestic 99% Water-Ice Ring System",
        category: "Surface Phenomenon",
        description: "Saturn's rings span up to 282,000 kilometers (175,000 miles) across—nearly the distance from Earth to the Moon—yet are razor-thin, averaging only 10 to 30 meters in thickness. They consist of billions of individual particles ranging from dust grains to house-sized boulders made of 99% pure water ice.",
        scientificSignificance: "Shepherded by tiny embedded moons like Prometheus and Pandora; 'ring rain' pulled by Saturn's gravity drains an Olympic-sized swimming pool of water into the atmosphere every 30 minutes.",
        metric: { label: "Ring Width vs Thickness", value: "282,000 km wide / ~10 m thick" },
        tag: "ICY RINGS"
      },
      {
        id: "sat-w2",
        title: "The North Polar Hexagon Vortex",
        category: "Atmospheric Dynamic",
        description: "A bizarre, perfectly six-sided geometric jet stream pattern rotating around Saturn's north pole. Spanning 30,000 kilometers across (large enough to fit two Earths inside), its atmospheric winds blow at 320 km/h along straight 120-degree angled corridor walls.",
        scientificSignificance: "A stable fluid-dynamic Rossby wave phenomenon reproduced in lab fluid tanks, maintained by intense horizontal wind shear between zonal currents.",
        metric: { label: "Hexagon Diameter", value: "30,000 km across" },
        tag: "POLAR HEXAGON"
      },
      {
        id: "sat-w3",
        title: "Lowest Density in the Solar System (It Floats!)",
        category: "Anatomy & Core",
        description: "Despite its immense volume (764 times Earth's volume), Saturn's average density is only 0.687 g/cm³—roughly 30% less dense than liquid water (1.0 g/cm³). If one could find a bathtub large enough, Saturn would literally float.",
        scientificSignificance: "Reflects its predominantly light hydrogen-helium composition with lower internal gravitational compression compared to massive Jupiter.",
        metric: { label: "Mean Density", value: "0.687 g/cm³ (< Water)" },
        tag: "BUOYANT MASS"
      },
      {
        id: "sat-w4",
        title: "Enceladus Geysers & Titan Methane Seas",
        category: "Extreme Environment",
        description: "Saturn's moons host extraordinary environments: Enceladus shoots plumes of saltwater, molecular hydrogen, and organics from hydrothermal vents in its subsurface ocean into space. Titan has a thick nitrogen atmosphere, liquid methane-ethane rain, rivers, and deep polar seas.",
        scientificSignificance: "Enceladus satisfies all requirements for life (water, energy source, CHNOPS elements); Titan is a prebiotic analog to early prebiotic Earth.",
        metric: { label: "Enceladus Geyser Speed", value: "1,400 km/h Plumes" },
        tag: "HYDROTHERMAL OCEANS"
      }
    ],
    missions: [
      {
        id: "sat-m1",
        name: "Cassini-Huygens",
        agency: "Joint International",
        countryFlag: "🇺🇸 🇪🇺 🇮🇹",
        launchYear: "1997",
        operationalPeriod: "1997 – 2017 (Saturn Orbit: 2004–2017)",
        missionType: "Lander",
        status: "Completed / Historic",
        spacecraft: "Cassini Orbiter (NASA) + Huygens Titan Lander Probe (ESA)",
        launcher: "Titan IVB / Centaur",
        summary: "One of the most celebrated and successful robotic space exploration missions in history. Cassini orbited Saturn for 13 years (294 orbits), while ESA's Huygens probe detached and landed on the surface of Titan (the first human landing in the outer solar system), transmitting images of icy river drainage channels and hydrocarbon mud.",
        keyDiscoveries: [
          "Discovered active saltwater geysers erupting from the south pole 'tiger stripes' of Enceladus fed by a global subsurface ocean with hydrothermal vents.",
          "Confirmed lakes and seas of liquid methane and ethane (Kraken Mare, Ligeia Mare) on Titan's frigid surface.",
          "Revealed detailed structure of Saturn's Rings, vertical ring ice spires, and imaged the North Polar Hexagon up close.",
          "Heroic 'Grand Finale': 22 daring dives between Saturn and its innermost rings before intentionally vaporizing in the atmosphere to protect pristine moons."
        ],
        hardwareHighlight: "Huygens Descent Imager/Spectral Radiometer (DISR) and Cassini dual-frequency Radar Sounder."
      },
      {
        id: "sat-m2",
        name: "Voyager 1 & 2 Saturn Flybys",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1977",
        operationalPeriod: "1980 (Voyager 1) & 1981 (Voyager 2)",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Voyager 1 & 2 Spacecraft",
        launcher: "Titan IIIE / Centaur",
        summary: "Delivered our first high-resolution views of Saturn's ring structure, discovered new moons, and probed the nitrogen atmosphere of Titan.",
        keyDiscoveries: [
          "Discovered 'spokes' in the B-ring caused by electrostatic levitation of fine dust particles above the ring plane.",
          "Discovered braided ring structures in the F-ring and shepherd moons Prometheus and Pandora.",
          "Measured equatorial wind speeds exceeding 1,800 km/h (1,100 mph)—faster than Jupiter's winds."
        ],
        hardwareHighlight: "Radioisotope Thermoelectric Generators (RTGs) generating steady electrical power for 45+ years."
      },
      {
        id: "sat-m3",
        name: "Pioneer 11",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1973",
        operationalPeriod: "1979 Saturn Encounter",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Pioneer 11 Probe",
        launcher: "Atlas-Centaur",
        summary: "The pioneer spacecraft that made the historic first flyby of Saturn in September 1979, skimming just 21,000 km above the cloud tops and paving the trajectory for the Voyagers.",
        keyDiscoveries: [
          "Discovered the narrow outermost F-ring and the new moon Epimetheus.",
          "Confirmed Saturn has a strong magnetic field aligned almost perfectly with its rotational axis.",
          "Found that Titan was too cold to support liquid water on its surface (-180°C)."
        ],
        hardwareHighlight: "Spin-stabilized spacecraft chassis operating at 5 rpm with high reliability."
      }
    ]
  },
  {
    name: "Uranus",
    slug: "uranus",
    id: "URN-001",
    tagline: "The Tilted Ice Giant / Vertical Rings & Diamond Mantle",
    mass: "8.681 × 10²⁵",
    gravity: "8.69",
    orbit: "84.02 YRS",
    temp: "-224°",
    tempType: "(COLDEST)",
    description: "An enigmatic ice giant tipped on its side with an extreme 97.8° axial tilt, rolling along its orbital plane like a bowling ball. It holds the record for the coldest planetary atmosphere in the solar system (-224°C) and features vertical dark rings and a scrambled moon, Miranda.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYzNZRZSZ6tsD54CQP8EEVHcqFINJrmvL0o-BqVrgNTNqFmG43tTfR_yc5qWch8GWda_y7Rmd0RCAoiCwZy4DUHJoP8tgxD4B53E-cgBh5sCGbSSFgJeP0uuaVG3z2e2cS9jokieHsDw-2GQmlW0q4Mh0ST-e5qvDvUC4OnTPdaXchaFEiUT47810mVisVuyfAlUXo2HARuvEr4plKaLxjW5t4o2NNepEUzeVVngQynno73tGh-qxTZ2Y61EzW31zLXGUsH6ZPg8yd",
    altText: "Uranus pale cyan visual showing vertical rings alignment.",
    color: "#b3cea7",
    classification: "Ice Giant",
    orbitDistance: 510,
    size: 24,
    speed: 0.0007,
    chips: ["97.8° Axial Tilt", "-224°C Coldest Atmosphere", "Vertical Dark Rings", "13 Ring Arcs"],
    atmosComp: [
      { name: "Hydrogen (H₂)", percentage: 82.5, color: "#b3cea7" },
      { name: "Helium (He)", percentage: 15.2, color: "#ffe07f" },
      { name: "Methane (CH₄)", percentage: 2.3, color: "#eac331" }
    ],
    hotspots: [
      { name: "Miranda Fault Scarps (Verona Rupes)", top: "35%", left: "75%", desc: "Tallest known cliff in the solar system (20 km sheer vertical drop) on moon Miranda." },
      { name: "Asymmetrical Magnetosphere Core", top: "55%", left: "28%", desc: "Magnetic dipole tilted 59° from rotation axis and offset from planet center by 1/3 radius." }
    ],
    wonders: [
      {
        id: "urn-w1",
        title: "Extreme 97.8° Axial Tilt (The Sideways Planet)",
        category: "Orbital Oddity",
        description: "Uranus has an extreme axial tilt of 97.8 degrees, meaning its rotational equator is nearly perpendicular to its orbital plane. As it completes its 84-year orbit around the Sun, its poles experience 42 years of continuous direct sunlight followed by 42 years of complete, pitch-black darkness.",
        scientificSignificance: "Caused by one or more massive protoplanet collisions during early planetary accretion that knocked the world onto its side.",
        metric: { label: "Axial Obliquity", value: "97.77° Tilt" },
        tag: "SIDEWAYS AXIS"
      },
      {
        id: "urn-w2",
        title: "Coldest Atmosphere in the Solar System (-224°C)",
        category: "Extreme Environment",
        description: "Despite being closer to the Sun than Neptune, Uranus holds the solar system's planetary record for lowest atmospheric temperature at -224°C (49 Kelvin). Unlike all other giant planets, Uranus emits almost no internal geothermal heat beyond what it receives from the Sun.",
        scientificSignificance: "Suggests a thermal barrier or giant impactor disrupted the planet's internal heat convection, trapping primordial heat deep inside.",
        metric: { label: "Lowest Temperature", value: "-224°C (49 K)" },
        tag: "THERMAL MINIMUM"
      },
      {
        id: "urn-w3",
        title: "Tilted Asymmetrical Off-Center Magnetic Field",
        category: "Anatomy & Core",
        description: "Uranus's magnetic field does not originate from its geometric center; its magnetic dipole is tilted 59 degrees from its rotational axis and shifted 8,000 km (one-third of the planetary radius) off-center toward the south pole.",
        scientificSignificance: "Generated not in a deep iron core, but by circulating electric currents in a shallow, churning slush mantle of water, methane, and ammonia under superionic pressure.",
        metric: { label: "Magnetic Axis Tilt", value: "59° off rotational axis" },
        tag: "ASYMMETRIC DYNAMO"
      },
      {
        id: "urn-w4",
        title: "Miranda's Verona Rupes (20 km Sheer Cliff)",
        category: "Surface Phenomenon",
        description: "Uranus's moon Miranda looks like a jigsaw puzzle assembled in the dark. It features Verona Rupes, a sheer vertical cliff face 20 kilometers (12 miles / 65,000 ft) high—10 times deeper than Earth's Grand Canyon. In Miranda's low gravity, a dropped stone would take over 12 minutes to reach the bottom.",
        scientificSignificance: "Result of intense tidal heating or catastrophic collisional fragmentation and gravitational reassembly during early evolution.",
        metric: { label: "Cliff Vertical Relief", value: "20,000 meters" },
        tag: "VERONA RUPES"
      }
    ],
    missions: [
      {
        id: "urn-m1",
        name: "Voyager 2 Uranus Flyby",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1977",
        operationalPeriod: "January 1986 Flyby",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Voyager 2 Spacecraft",
        launcher: "Titan IIIE / Centaur",
        summary: "The ONLY spacecraft to ever visit Uranus. On January 24, 1986, Voyager 2 came within 81,500 km of the cloud tops, snapping over 7,000 high-resolution images.",
        keyDiscoveries: [
          "Discovered 10 new moons (including Puck, Belinda, and Rosalind) and 2 new narrow dark rings.",
          "Mapped the tilted, off-center magnetic field (tilted 59°).",
          "Captured spectacular close-ups of the fractured terrain and 20 km high Verona Rupes cliffs of moon Miranda.",
          "Determined the atmosphere is composed of 82.5% hydrogen, 15.2% helium, and 2.3% methane."
        ],
        hardwareHighlight: "Optical imaging cameras re-programmed with ultra-long exposure tracking algorithms in low sunlight (1/400th of Earth illumination)."
      },
      {
        id: "urn-m2",
        name: "Hubble & James Webb Space Telescope (JWST)",
        agency: "Joint International",
        countryFlag: "🇺🇸 🇪🇺 🇨🇦",
        launchYear: "1990 / 2021",
        operationalPeriod: "1990 – Present",
        missionType: "Observation Fleet",
        status: "Active Operation",
        spacecraft: "Hubble Space Telescope & JWST NIRCam",
        launcher: "Space Shuttle Discovery / Ariane 5",
        summary: "Continuous long-term space telescope monitoring. In 2023, JWST captured groundbreaking high-contrast infrared images revealing 11 of Uranus's 13 faint vertical rings, bright seasonal polar caps, and dynamic atmospheric storm clouds.",
        keyDiscoveries: [
          "Resolved the elusive dusty Zeta ring and tracked dynamic storm clouds moving across the northern hemisphere.",
          "Mapped seasonal variations as the north pole approaches solstice in 2028.",
          "Discovered bright auroral rings in the upper stratosphere."
        ],
        hardwareHighlight: "JWST NIRCam infrared sensors penetrating planetary methane absorption bands with micro-arcsecond clarity."
      }
    ]
  },
  {
    name: "Neptune",
    slug: "neptune",
    id: "NEP-001",
    tagline: "The Supersonic Wind Cauldron / Cryovolcanic Moon Triton",
    mass: "1.024 × 10²⁶",
    gravity: "11.15",
    orbit: "165 Years",
    temp: "-214°",
    tempType: "(AVG)",
    description: "The most distant planet in our solar system. A dark, frigid azure ice giant whipped by supersonic winds reaching 2,100 km/h—the fastest in the solar system. It radiates 2.6 times more internal heat than it receives and captures the geologically active retrograde moon Triton.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnD0clfyYJWFw8KaAvh-WKAFSnD9fGGB_vx2KkrOzevItxsU0u3n5vd4igSVRqyHYSoqmNw8XeoEI0qKi0kD-NiIvU9rjVI5VxSHLR1nwE1_H1ydc103Kt3ASkJ-9xGrNmvHRAFPPyV9OxFYZ8DQpvZPYXTnJTmTK0ndh3J73jl8g5BikGuSDkyuw1r2UdOONgRqOHq3YRGqRupe-9djriPPT75ZgKapTvvV7uWdUDEDnDwDZNmb_M6ufnfscFBPqgTnjrMyl9Cd3H",
    altText: "A breathtaking deep cobalt rendering of planet Neptune.",
    color: "#4c6545",
    classification: "Ice Giant",
    orbitDistance: 580,
    size: 22,
    speed: 0.0005,
    chips: ["2,100 km/h Winds (Fastest)", "Liquid Nitrogen Geysers", "Internal Heat Engine", "16 Moons"],
    atmosComp: [
      { name: "Hydrogen (H₂)", percentage: 80.0, color: "#b3cea7" },
      { name: "Helium (He)", percentage: 19.0, color: "#ffe07f" },
      { name: "Methane (CH₄)", percentage: 1.5, color: "#ffb4ab" }
    ],
    hotspots: [
      { name: "Great Dark Spot System", top: "45%", left: "55%", desc: "Massive anticyclonic storm system the size of Earth carving supersonic jet boundaries." },
      { name: "Triton Cryovolcanic Plumes", top: "70%", left: "30%", desc: "Subsurface liquid nitrogen geysers erupting 8 km high into Triton's thin atmosphere." }
    ],
    wonders: [
      {
        id: "nep-w1",
        title: "Supersonic Winds (2,100 km/h — Fastest in Solar System)",
        category: "Atmospheric Dynamic",
        description: "Neptune experiences the most violent atmospheric wind speeds of any planet in the solar system, with retrograde jet streams blowing westward at up to 2,100 kilometers per hour (1,300 mph / Mach 1.7)—faster than the speed of sound on Earth.",
        scientificSignificance: "Because Neptune receives so little solar warmth, atmospheric turbulence and friction are extremely low, allowing fluid jet streams to accelerate smoothly to extreme supersonic speeds.",
        metric: { label: "Max Wind Velocity", value: "2,100 km/h (Mach 1.7)" },
        tag: "SUPERSONIC WINDS"
      },
      {
        id: "nep-w2",
        title: "Internal Heat Engine (2.6x Solar Energy Output)",
        category: "Anatomy & Core",
        description: "Despite orbiting 4.5 billion km from the Sun where sunlight is 900 times dimmer than on Earth, Neptune radiates 2.61 times more heat than it receives from solar radiation. This powerful internal furnace powers its turbulent cloud decks and transient storm systems.",
        scientificSignificance: "Likely caused by ongoing gravitational differentiation—dense carbon and diamond crystals raining down toward the rocky core, releasing latent gravitational friction heat.",
        metric: { label: "Internal Heat Ratio", value: "2.61 × Absorbed Sunlight" },
        tag: "INTERNAL FURNACE"
      },
      {
        id: "nep-w3",
        title: "Triton's Liquid Nitrogen Geysers & Cantaloupe Terrain",
        category: "Extreme Environment",
        description: "Neptune's largest moon, Triton, is a captured Kuiper Belt dwarf planet orbiting backward (in retrograde). Despite surface temperatures of -235°C (38 K), active cryovolcanoes shoot dark plumes of liquid nitrogen and dust 8 km high into space, which drift in high-altitude winds.",
        scientificSignificance: "Triton has an active young surface with 'cantaloupe terrain' formed by diapirism and likely harbors a subsurface liquid water-ammonia ocean.",
        metric: { label: "Cryogeyser Plume Height", value: "8,000 meters" },
        tag: "CRYOVOLCANOES"
      },
      {
        id: "nep-w4",
        title: "Transient Great Dark Spots & Methane Cirrus",
        category: "Surface Phenomenon",
        description: "Unlike Jupiter's permanent Great Red Spot, Neptune's Great Dark Spots are transient anti-cyclonic storms that spontaneously form, migrate across latitudes, and dissipate every few years. They are accompanied by high-altitude white methane cirrus ice clouds casting shadows on the deeper cloud deck below.",
        scientificSignificance: "First observed by Voyager 2 in 1989 and tracked in recent years by the Hubble Space Telescope as they drift toward the equator and vanish.",
        metric: { label: "Storm Lifespan", value: "2–6 Years (Transient)" },
        tag: "DARK SPOTS"
      }
    ],
    missions: [
      {
        id: "nep-m1",
        name: "Voyager 2 Neptune Encounter",
        agency: "NASA",
        countryFlag: "🇺🇸",
        launchYear: "1977",
        operationalPeriod: "August 1989 Encounter",
        missionType: "Flyby",
        status: "Completed / Historic",
        spacecraft: "Voyager 2 Spacecraft",
        launcher: "Titan IIIE / Centaur",
        summary: "The grand finale of the Voyager 'Grand Tour'. On August 25, 1989, Voyager 2 made its closest approach, skimming just 4,950 km above Neptune's north pole before exploring its giant moon Triton.",
        keyDiscoveries: [
          "Discovered the Great Dark Spot, a storm system the size of Earth with 2,100 km/h winds.",
          "Discovered 5 new moons (Proteus, Larissa, Despina, Galatea, Thalassa) and confirmed 4 complete ring arcs.",
          "Imaged active cryovolcanic geysers erupting liquid nitrogen on Triton, proving it is geologically active.",
          "Discovered Neptune's magnetic field is tilted 47° from its rotational axis."
        ],
        hardwareHighlight: "Thruster-based image motion compensation slew maneuvers to counteract high-speed spacecraft flyby blur."
      },
      {
        id: "nep-m2",
        name: "James Webb Space Telescope (JWST) & Hubble",
        agency: "Joint International",
        countryFlag: "🇺🇸 🇪🇺 🇨🇦",
        launchYear: "1990 / 2021",
        operationalPeriod: "1990 – Present",
        missionType: "Observation Fleet",
        status: "Active Operation",
        spacecraft: "JWST NIRCam & Hubble STIS",
        launcher: "Ariane 5 / Space Shuttle",
        summary: "In September 2022, JWST produced the clearest view of Neptune's delicate rings in over 30 years, capturing crisp infrared reflections from narrow dust bands and the bright thermal vortex at the south pole.",
        keyDiscoveries: [
          "Captured seven of Neptune's 14 known moons and the razor-thin dusty ring system in high-resolution infrared.",
          "Tracked unexpected global cooling of the stratosphere followed by dramatic localized warming at the South Pole.",
          "Discovered a new dark spot in Neptune's northern hemisphere using the European Southern Observatory's VLT and Hubble."
        ],
        hardwareHighlight: "Infrared coronagraphy isolating faint ring dust structures against the glare of the icy planetary disc."
      }
    ]
  }
];
