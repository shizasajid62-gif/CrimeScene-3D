/* =========================================================================
   CrimeScene 3D – The Hidden Truth
   5 Distinct 3D Environments + Live 3D Suspect NPCs + UV Scan + Mobile Pad
   ========================================================================= */

(function () {
  "use strict";

  // -----------------------------------------------------------------------
  // 1. CASE DATABASE (5 Environments, Clues, Suspects & Interrogation)
  // -----------------------------------------------------------------------
  const CASES = [
    {
      id: "case01",
      envType: "office",
      number: "CASE 01",
      title: "The Mystery of the Locked Office",
      shortTitle: "CASE 01: LOCKED OFFICE",
      difficulty: "Executive Office • Rainy Noir",
      environmentTint: 0x091326,
      accentLight: 0x38bdf8,
      briefing:
        "At 11:45 PM during a heavy storm, Chief Architect Arthur Vance was found unconscious inside his 14th-floor executive office. A prototype encryption drive vanished from his locked desk. Question the suspects standing inside, scan UV footprints, and identify the culprit.",
      objectives: [
        "Explore the 3D executive office",
        "Question 3D suspects & open drawers",
        "Collect at least 5 pieces of evidence",
        "Inspect 3D evidence in the Forensic Locker",
        "Confront a suspect with contradicting evidence",
        "Connect clues & suspects on the Board",
        "Identify the responsible suspect"
      ],
      culpritId: "thorne",
      truthExplanation:
        "Marcus Thorne (Chief of Security, 6'1\") used his exclusive Master Maintenance Override (#SEC-01) at 23:12 to unlock the office and disable the hallway camera. When Vance confronted him, Thorne struck him with the crystal award—leaving a downward 6'1\" impact angle, Size 11 boot scuffs, and Prussian-blue ink—then stole the USB drive.",
      suspects: [
        {
          id: "elena",
          name: "Elena Rostova",
          initials: "ER",
          color: "#0284c7",
          role: "Senior Systems Analyst (5'5\")",
          background: "Lead cryptography engineer whose project budget was trimmed earlier this week.",
          relationship: "Frequently met Vance to review prototype encryption builds.",
          statement: "\"I left a warning note for Arthur earlier, badged out at 9:30 PM, and took the train home. I never carry fountain pens.\"",
          motive: "Dispute over project funding and intellectual credit.",
          linkedClues: ["ev03"]
        },
        {
          id: "thorne",
          name: "Marcus Thorne",
          initials: "MT",
          color: "#d97706",
          role: "Chief of Facility Security (6'1\")",
          background: "Oversees smart-locks and CCTV. Recently accumulated severe gambling debts.",
          relationship: "Controlled master override fobs (#SEC-01) and night-shift schedules.",
          statement: "\"I was patrolling the basement parking levels from 10:30 PM onward. Nobody entered the 14th floor—and I never use ink pens.\"",
          motive: "Heavy debt; offered $250,000 by a rival firm for the prototype.",
          linkedClues: ["ev02", "ev04", "ev05", "ev06", "ev07"]
        },
        {
          id: "hale",
          name: "Victor Hale",
          initials: "VH",
          color: "#7c3aed",
          role: "Corporate Legal Counsel (5'10\")",
          background: "Handles merger contracts and holds an emergency spare cabinet key. Uses fountain pens.",
          relationship: "Argued with Vance over merger liability clauses.",
          statement: "\"I finalized paperwork at 10:15 PM, signed out at the front desk, and hailed a cab.\"",
          motive: "Merger delay threatened his annual partner bonus.",
          linkedClues: []
        }
      ],
      clues: [
        {
          id: "ev01", num: "EV-01", name: "Brass Drawer Key", location: "Filing Cabinet (Top Drawer)",
          containerId: "filing_drawer", modelType: "key", pos: [-4.45, 1.06, -3.55],
          shortDesc: "Numbered brass key tucked inside the metal filing drawer.",
          detail: "Stamped 'VANCE-DESK-R'. Unlocks the right-side mahogany drawer of the executive desk.", boardPos: { x: 40, y: 36 }
        },
        {
          id: "ev02", num: "EV-02", name: "Encrypted USB Drive", location: "Executive Desk (Locked Drawer)",
          containerId: "desk_drawer", requiresClue: "ev01", modelType: "usb", pos: [1.05, 0.72, -1.35],
          shortDesc: "Backup prototype drive recovered from the locked desk drawer.",
          detail: "Metadata proves the primary drive was cloned at 23:14 using Override Fob #SEC-01 (Facility Security only).", boardPos: { x: 225, y: 36 }
        },
        {
          id: "ev03", num: "EV-03", name: "Torn Handwritten Note", location: "Wastepaper Bin near Lounge",
          modelType: "note", pos: [-4.4, 0.45, 2.75],
          shortDesc: "Crumpled memo found inside the office wastebasket.",
          detail: "Reads: 'Arthur — Don't trust Security. Meet at 23:00 before Thorne arrives. — E.' Clears Elena.", boardPos: { x: 410, y: 36 }
        },
        {
          id: "ev04", num: "EV-04", name: "Shattered Crystal Award", location: "Floor beside Trophy Display",
          modelType: "crystal", pos: [4.0, 0.16, 1.55],
          shortDesc: "Heavy glass award shattered during a struggle; stained with blue ink.",
          detail: "Angle shows an attacker ~6'1\" tall striking downward, plus Prussian-blue ink & Size 11 boot scuffs.", boardPos: { x: 595, y: 36 }
        },
        {
          id: "ev05", num: "EV-05", name: "Security Access Terminal Log", location: "Executive Desk Monitor",
          modelType: "tablet", pos: [-0.25, 0.94, -2.05],
          shortDesc: "Desktop terminal displaying smart-lock & lobby badge records.",
          detail: "Elena exited 21:30; Victor 22:15. At 23:12, Master Override #SEC-01 unlocked the office and cut CCTV.", boardPos: { x: 780, y: 36 }
        },
        {
          id: "ev06", num: "EV-06", name: "Stairwell Security Snapshot", location: "Bookshelf Secret Compartment",
          containerId: "bookshelf_panel", modelType: "photo", pos: [-5.35, 1.48, -0.35],
          shortDesc: "Printed stairwell frame hidden behind loose books.",
          detail: "Timestamp 23:18. Shows a tall man in a security jacket pocketing a blue fountain pen to frame Victor.", boardPos: { x: 130, y: 170 }
        },
        {
          id: "ev07", num: "EV-07", name: "Damaged Override Fob & Cloth", location: "Beside Lounge Sofa",
          modelType: "fob", pos: [-4.25, 0.14, 4.15],
          shortDesc: "Cracked security fob casing wrapped in an ink-stained cloth.",
          detail: "Serial plate reads 'MASTER-SEC-01' with Prussian-blue ink matching the crystal award.", boardPos: { x: 340, y: 170 }
        }
      ],
      validDeductions: [
        ["ev02", "thorne"], ["ev04", "thorne"], ["ev05", "thorne"], ["ev06", "thorne"], ["ev07", "thorne"],
        ["ev03", "elena"], ["ev02", "ev05"], ["ev04", "ev07"]
      ]
    },
    {
      id: "case02",
      envType: "abandoned",
      number: "CASE 02",
      title: "The Abandoned Vault Warehouse",
      shortTitle: "CASE 02: ABANDONED VAULT",
      difficulty: "Abandoned Warehouse • Industrial Noir",
      environmentTint: 0x110e0a,
      accentLight: 0xf59e0b,
      briefing:
        "A priceless 1924 Founding Ledger vanished from an abandoned underground storage vault after a false humidity alarm cleared the block. Question the suspects in the warehouse, inspect rusted lockers and crates, and catch the smuggler.",
      objectives: [
        "Search the abandoned warehouse",
        "Question suspects & unlock rusted lockers",
        "Collect at least 5 pieces of evidence",
        "Inspect 3D forensic items",
        "Confront a suspect with contradicting evidence",
        "Link clues on the Evidence Board",
        "Accuse the true thief"
      ],
      culpritId: "mercer",
      truthExplanation:
        "Julian Mercer (Curator) triggered the manual valve using PIN #884 at 00:08, hid the ledger inside abandoned Sector B crates, and planted a falsified HVAC work order to frame Nadia Lin. His cracked +2.25 bifocal lens beside the cargo crates gave him away.",
      suspects: [
        {
          id: "clara", name: "Dr. Clara Vance", initials: "CV", color: "#0ea5e9", role: "Board Historian",
          background: "Campaigned to donate the 1924 ledger to a public museum.",
          relationship: "Had daytime viewing access only; no vault PIN.",
          statement: "\"I left at 6:00 PM for a charity gala—check the valet logs.\"",
          motive: "Wanted the ledger out of corporate custody.", linkedClues: []
        },
        {
          id: "mercer", name: "Julian Mercer", initials: "JM", color: "#f59e0b", role: "Head Archive Curator",
          background: "Holds Curator PIN #884. Wears +2.25 bifocal glasses.",
          relationship: "Only staff authorized to mute warehouse environmental alarms.",
          statement: "\"The sensor glitched at midnight. I stayed home across town and never entered the basement.\"",
          motive: "Auctioning corporate relics to cover mortgage foreclosure.",
          linkedClues: ["c2_ev02", "c2_ev04", "c2_ev05", "c2_ev06"]
        },
        {
          id: "nadia", name: "Nadia Lin", initials: "NL", color: "#ec4899", role: "HVAC Maintenance Tech",
          background: "Serviced warehouse ventilation ducts earlier that afternoon.",
          relationship: "Knows the basement air ducts.",
          statement: "\"I finished at 4:30 PM! Someone forged my work order date!\"",
          motive: "Recently disciplined over a late maintenance form.", linkedClues: ["c2_ev03"]
        }
      ],
      clues: [
        {
          id: "c2_ev01", num: "EV-01", name: "Rusted Vault Desk Key", location: "Steel Storage Locker",
          containerId: "locker_door", modelType: "key", pos: [-4.5, 1.05, -3.45],
          shortDesc: "Heavy iron key hidden inside the rusted warehouse locker.",
          detail: "Unlocks the foreman's steel desk drawer in the warehouse.", boardPos: { x: 40, y: 36 }
        },
        {
          id: "c2_ev02", num: "EV-02", name: "Alarm Override Logger", location: "Foreman Desk (Locked Drawer)",
          containerId: "desk_drawer", requiresClue: "c2_ev01", modelType: "usb", pos: [1.0, 0.72, -1.45],
          shortDesc: "Backup logger recording manual environmental overrides.",
          detail: "Shows PIN #884 (Julian Mercer) triggered the false alarm at 00:08.", boardPos: { x: 240, y: 36 }
        },
        {
          id: "c2_ev03", num: "EV-03", name: "Falsified HVAC Work Order", location: "Rusted Oil Drum Bin",
          modelType: "note", pos: [-4.6, 0.92, 2.5],
          shortDesc: "Altered service slip bearing Nadia Lin's name.",
          detail: "Printed from the Curator's terminal at 23:55—proving Nadia was framed.", boardPos: { x: 440, y: 36 }
        },
        {
          id: "c2_ev04", num: "EV-04", name: "Cracked Bifocal Lens", location: "Beside Cargo Crates",
          modelType: "crystal", pos: [3.75, 0.16, 1.4],
          shortDesc: "Shattered prescription glass + white cotton glove thread.",
          detail: "Matches Julian Mercer's exact +2.25 lens prescription and archival gloves.", boardPos: { x: 640, y: 36 }
        },
        {
          id: "c2_ev05", num: "EV-05", name: "Warehouse Sensor Terminal", location: "Foreman Desk Monitor",
          modelType: "tablet", pos: [-0.25, 0.94, -2.1],
          shortDesc: "Vault door & freight chute sensor log.",
          detail: "Freight chute opened at 00:11 right after PIN #884 silenced the alarm.", boardPos: { x: 140, y: 170 }
        },
        {
          id: "c2_ev06", num: "EV-06", name: "Auction Crate Receipt", location: "Wall Fuse Box Compartment",
          containerId: "fuse_panel", modelType: "photo", pos: [-5.5, 1.4, -0.4],
          shortDesc: "Shipping photo concealed inside the abandoned fuse box.",
          detail: "Addressed to 'J. Mercer — Private Collector Lot #1924'. Paid deposit in cash.", boardPos: { x: 380, y: 170 }
        }
      ],
      validDeductions: [
        ["c2_ev02", "mercer"], ["c2_ev04", "mercer"], ["c2_ev05", "mercer"], ["c2_ev06", "mercer"],
        ["c2_ev03", "nadia"], ["c2_ev02", "c2_ev05"]
      ]
    },
    {
      id: "case03",
      envType: "hospital",
      number: "CASE 03",
      title: "Code Blue: Midnight Hospital Ward",
      shortTitle: "CASE 03: HOSPITAL WARD 07",
      difficulty: "Hospital ICU • Bio-Mystery",
      environmentTint: 0x061922,
      accentLight: 0x22d3ee,
      briefing:
        "At 1:20 AM inside St. Jude Hospital's isolated Ward 07, an experimental neural serum vanished from the cryo-unit. Interrogate the medical staff in the ward, search beds and cabinets, and catch the serum thief.",
      objectives: [
        "Inspect Hospital ICU Ward 07",
        "Question staff & search medicine cabinet",
        "Collect at least 5 forensic clues",
        "Analyze 3D evidence in Locker",
        "Confront a suspect with contradicting evidence",
        "Connect deductions on the Board",
        "Expose the hospital serum thief"
      ],
      culpritId: "brooks",
      truthExplanation:
        "Dr. Devon Brooks (Venture Auditor) stayed inside Ward 07 after his 00:50 audit, plugged his tablet into Port B at the nurses' station to clone Dr. Karim's RFID badge at 01:12, shattered a saline decoy beside Bed 1, and hid the serum in a thermal briefcase inside the cryo-fridge vent.",
      suspects: [
        {
          id: "karim", name: "Dr. Nadia Karim", initials: "NK", color: "#a855f7", role: "Lead Neuro-Chemist",
          background: "Developed the neural serum; fiercely protective of ICU trial patients.",
          relationship: "Her RFID badge ID appears on the 01:12 cryo log.",
          statement: "\"I went home at 8:00 PM! Someone cloned my badge signal digitally!\"",
          motive: "Disagreed with rushing clinical trials.", linkedClues: ["c3_ev05"]
        },
        {
          id: "tariq", name: "Tariq Mahmood", initials: "TM", color: "#06b6d4", role: "Night Ward Technician",
          background: "Sanitizes Ward 07 every night at 1:30 AM. Always carries cherry lozenges.",
          relationship: "Entered the ward right after the alarm sounded.",
          statement: "\"I walked in at 1:30 AM, saw broken glass by Bed 1, and hit the Code Blue button!\"",
          motive: "Struggling with family medical debt.", linkedClues: ["c3_ev03"]
        },
        {
          id: "brooks", name: "Dr. Devon Brooks", initials: "DB", color: "#f59e0b", role: "External Venture Auditor",
          background: "Audits hospital biotech IP. Carries a custom thermal briefcase.",
          relationship: "Conducted a private late-night inspection of Ward 07 at 00:50.",
          statement: "\"I finished my audit at 1:00 AM sharp and left the hospital. Blame your own nurses!\"",
          motive: "Offered $1.2M by a rival syndicate for the live serum formula.",
          linkedClues: ["c3_ev02", "c3_ev04", "c3_ev05", "c3_ev06"]
        }
      ],
      clues: [
        {
          id: "c3_ev01", num: "EV-01", name: "Nurses' Station Key", location: "Medicine Supply Cabinet",
          containerId: "med_cabinet", modelType: "key", pos: [-4.6, 1.05, -3.45],
          shortDesc: "Silver micro-key tucked beside sterile syringes.",
          detail: "Tagged 'ICU-07'. Unlocks the locked drawer at the Nurses' Reception Station.", boardPos: { x: 40, y: 36 }
        },
        {
          id: "c3_ev02", num: "EV-02", name: "Cryo-Unit Telemetry Drive", location: "Nurses' Station (Locked Drawer)",
          containerId: "nurse_drawer", requiresClue: "c3_ev01", modelType: "usb", pos: [1.0, 0.72, -1.55],
          shortDesc: "Encrypted drive logging ward fridge temperature & badge sweeps.",
          detail: "Proves the unit was warmed at 01:08—4 minutes BEFORE Dr. Karim's cloned badge swept at 01:12.", boardPos: { x: 240, y: 36 }
        },
        {
          id: "c3_ev03", num: "EV-03", name: "Ward Sanitation Slip", location: "Biohazard Waste Bin",
          modelType: "note", pos: [-4.6, 0.48, 2.4],
          shortDesc: "Night cleaning log stamped 01:30 AM + cherry lozenge foil.",
          detail: "Confirms Tariq only entered at 01:30 AM—18 minutes after the theft.", boardPos: { x: 440, y: 36 }
        },
        {
          id: "c3_ev04", num: "EV-04", name: "Shattered Saline Decoy Vial", location: "Floor beside Hospital Bed 1",
          modelType: "crystal", pos: [3.0, 0.16, 1.3],
          shortDesc: "Broken decoy vial near the IV stand, smeared with thermal-gel.",
          detail: "Contains plain saline (staged leak!) plus thermal-liner gel from a venture audit briefcase.", boardPos: { x: 640, y: 36 }
        },
        {
          id: "c3_ev05", num: "EV-05", name: "Port-B Cloning Audit Log", location: "Nurses' Station Monitor",
          modelType: "tablet", pos: [-0.2, 0.96, -2.2],
          shortDesc: "Hospital terminal tracking connected tablets & RFID emulators.",
          detail: "Shows 'AUDIT-TABLET-BROOKS' plugged into Port B from 00:55 to 01:16 running an RFID clone tool.", boardPos: { x: 140, y: 170 }
        },
        {
          id: "c3_ev06", num: "EV-06", name: "Briefcase Cam Snapshot", location: "Cryo-Fridge Secret Vent",
          containerId: "cryo_panel", modelType: "photo", pos: [-5.2, 1.35, -0.4],
          shortDesc: "Photo tucked behind the cryo-fridge vent panel.",
          detail: "Timestamp 01:17 AM. Captures Dr. Devon Brooks locking the violet serum inside his thermal case.", boardPos: { x: 380, y: 170 }
        }
      ],
      validDeductions: [
        ["c3_ev02", "brooks"], ["c3_ev04", "brooks"], ["c3_ev05", "brooks"], ["c3_ev06", "brooks"],
        ["c3_ev05", "karim"], ["c3_ev03", "tariq"]
      ]
    },
    {
      id: "case04",
      envType: "hotel",
      number: "CASE 04",
      title: "Midnight Murder at Hotel Royale",
      shortTitle: "CASE 04: HOTEL ROYALE",
      difficulty: "Luxury Hotel Penthouse • Noir",
      environmentTint: 0x1a0810,
      accentLight: 0xf43f5e,
      briefing:
        "During a private midnight showcase inside Hotel Royale's Penthouse Suite, host Lord Julian Sterling collapsed beside the velvet auction pedestal. Question the suspects in the lounge, check behind tilted paintings, and uncover the killer.",
      objectives: [
        "Search the Hotel Penthouse Lounge",
        "Question suspects & check painting/bar",
        "Collect at least 5 pieces of evidence",
        "Analyze 3D evidence models",
        "Confront a suspect with contradicting evidence",
        "Link clues on the Evidence Board",
        "Accuse the true murderer"
      ],
      culpritId: "rohan",
      truthExplanation:
        "Rohan Kapoor (Event Bodyguard) muted the suite audio at 23:24 using his security override, poisoned Sterling's espresso with bitter-almond toxin, pried the velvet pedestal with his tactical knife, and hid the real sapphire inside a monogrammed 'R.K.' pouch behind the tilted wall painting.",
      suspects: [
        {
          id: "celeste", name: "Celeste Moreau", initials: "CM", color: "#f43f5e", role: "Chief Gem Appraiser",
          background: "Hired to authenticate the Crimson Crown sapphire.",
          relationship: "Reported that the stone's weight felt suspicious earlier that night.",
          statement: "\"I stayed downstairs in the hotel vault cataloging certificates until 11:35 PM.\"",
          motive: "Reputation risk if a fake passed inspection.", linkedClues: []
        },
        {
          id: "rohan", name: "Rohan Kapoor", initials: "RK", color: "#f59e0b", role: "Head VIP Bodyguard",
          background: "Former tactical specialist carrying a carbon-fiber knife and GuardCom earpiece.",
          relationship: "Controlled suite access, bar service, and security microphones.",
          statement: "\"I stood outside the penthouse doors all night. I never touched his espresso or that jewel!\"",
          motive: "Deeply in debt to underground bookies; lined up a buyer for the sapphire.",
          linkedClues: ["c4_ev02", "c4_ev03", "c4_ev04", "c4_ev05", "c4_ev06"]
        },
        {
          id: "evelyn", name: "Evelyn Sterling", initials: "ES", color: "#8b5cf6", role: "Estranged Niece",
          background: "Argued loudly with Sterling at 10:45 PM over his estate will.",
          relationship: "Sole legal heir to the Sterling fortune.",
          statement: "\"Yes we argued at 10:45—but I stormed out and badged through the lobby gate at 10:55 PM!\"",
          motive: "Set to inherit millions upon Sterling's death.", linkedClues: ["c4_ev05"]
        }
      ],
      clues: [
        {
          id: "c4_ev01", num: "EV-01", name: "Penthouse Bar Brass Key", location: "Concierge Credenza Drawer",
          containerId: "credenza_drawer", modelType: "key", pos: [-4.6, 0.98, -3.45],
          shortDesc: "Ornate hotel key hidden inside the concierge drawer.",
          detail: "Stamped 'ROYALE-BAR'. Unlocks the marble cocktail bar drawer.", boardPos: { x: 40, y: 36 }
        },
        {
          id: "c4_ev02", num: "EV-02", name: "Replica Jewel Invoice Drive", location: "Cocktail Bar (Locked Drawer)",
          containerId: "bar_drawer", requiresClue: "c4_ev01", modelType: "usb", pos: [1.0, 0.72, -1.55],
          shortDesc: "Digital shipping invoice for a synthetic sapphire replica.",
          detail: "Ordered under alias 'R.K. Imports' and signed for at the VIP Security Desk.", boardPos: { x: 240, y: 36 }
        },
        {
          id: "c4_ev03", num: "EV-03", name: "Poison Label & Earpiece Foil", location: "Brass Lounge Urn",
          modelType: "note", pos: [-4.6, 0.48, 2.6],
          shortDesc: "Bitter-almond toxin vial label inside a GuardCom earpiece wrapper.",
          detail: "Only VIP bodyguard Rohan Kapoor uses military-grade GuardCom earpieces.", boardPos: { x: 440, y: 36 }
        },
        {
          id: "c4_ev04", num: "EV-04", name: "Shattered Pedestal & Knife Nick", location: "Beside Velvet Auction Pedestal",
          modelType: "crystal", pos: [3.4, 0.16, 1.3],
          shortDesc: "Cracked display crystal + cubic zirconia shard.",
          detail: "Latch pried at 45° with a serrated carbon-fiber tactical knife, leaving gunmetal watch paint.", boardPos: { x: 640, y: 36 }
        },
        {
          id: "c4_ev05", num: "EV-05", name: "Suite Access & Mic Log", location: "Marble Bar Console",
          modelType: "tablet", pos: [-0.2, 1.0, -2.2],
          shortDesc: "Hotel elevator, gate & suite microphone console.",
          detail: "Evelyn exited at 22:55. Celeste stayed in Vault B until 23:35. At 23:24, Rohan muted the suite mic.", boardPos: { x: 140, y: 170 }
        },
        {
          id: "c4_ev06", num: "EV-06", name: "Sapphire Stash Photo", location: "Behind Tilted Wall Painting",
          containerId: "painting_panel", modelType: "photo", pos: [-5.65, 1.5, -0.4],
          shortDesc: "Velvet pouch & photo of the real gem concealed behind the art frame.",
          detail: "Monogrammed 'R.K.' with bitter-almond oil stains—confirming Rohan hid the sapphire here.", boardPos: { x: 380, y: 170 }
        }
      ],
      validDeductions: [
        ["c4_ev02", "rohan"], ["c4_ev03", "rohan"], ["c4_ev04", "rohan"], ["c4_ev05", "rohan"], ["c4_ev06", "rohan"],
        ["c4_ev05", "evelyn"]
      ]
    },
    {
      id: "case05",
      envType: "park",
      number: "CASE 05",
      title: "Midnight Conspiracy at Central Park",
      shortTitle: "CASE 05: MOONLIT PARK",
      difficulty: "Outdoor City Park • Espionage Finale",
      environmentTint: 0x050b1a,
      accentLight: 0x38bdf8,
      briefing:
        "During a citywide blackout, classified aerospace firmware was leaked and dropped in Moonlit Central Park. Question the 3 suspects under the stars, scan UV footprints around the fountain, and expose the midnight mole!",
      objectives: [
        "Explore the Moonlit Central Park",
        "Question suspects & open toolbox/statue",
        "Collect at least 5 forensic clues",
        "Inspect 3D evidence in Locker",
        "Confront a suspect with contradicting evidence",
        "Connect the conspiracy on the Board",
        "Identify the midnight park spy"
      ],
      culpritId: "krol",
      truthExplanation:
        "Viktor Krol (Comms Contractor) snuck out during the blackout using RF bypass 'KROL-09', snipped the park relay fiber line with telecom pliers, beamed 80% of the firmware to 'Krol Comms Ltd.', and hid his encrypted burner phone inside the hollow park statue while Cmdr. Zara's reboot stopped the rest.",
      suspects: [
        {
          id: "zara", name: "Cmdr. Zara Malik", initials: "ZM", color: "#38bdf8", role: "Flight Systems Commander",
          background: "Ordered an emergency core reboot at 02:05 AM.",
          relationship: "Guards launch encryption keys.",
          statement: "\"I saw unauthorized uplink spikes at 02:04 and slammed the reboot to kill the leak!\"",
          motive: "Suspicious timing of the 02:05 reboot.", linkedClues: ["c5_ev05"]
        },
        {
          id: "lucas", name: "Lucas Vance", initials: "LV", color: "#a855f7", role: "Junior Firmware Intern",
          background: "Fell asleep in the breakroom and forgot to lock his terminal.",
          relationship: "Cousin of Arthur Vance; works late.",
          statement: "\"I slept in the breakroom from 12:40 AM! Someone walked past my unlocked desk!\"",
          motive: "Passed over for a full-time contract.", linkedClues: []
        },
        {
          id: "krol", name: "Viktor Krol", initials: "VK", color: "#10b981", role: "Satellite Comms Contractor",
          background: "Installs outdoor relay dishes. Carries telecom crimping pliers.",
          relationship: "Claimed he never left the Floor 2 cafeteria after 1:30 AM.",
          statement: "\"I stayed indoors in the cafeteria all night—I never stepped foot in Central Park!\"",
          motive: "Paid $800,000 by a rival orbital syndicate for the guidance code.",
          linkedClues: ["c5_ev02", "c5_ev03", "c5_ev04", "c5_ev05", "c5_ev06"]
        }
      ],
      clues: [
        {
          id: "c5_ev01", num: "EV-01", name: "Ranger Kiosk Brass Key", location: "Park Maintenance Toolbox",
          containerId: "park_toolbox", modelType: "key", pos: [-4.5, 0.85, -3.45],
          shortDesc: "Steel key hidden inside the green park maintenance toolbox.",
          detail: "Tagged 'PARK-KIOSK'. Unlocks the Park Ranger desk drawer.", boardPos: { x: 40, y: 36 }
        },
        {
          id: "c5_ev02", num: "EV-02", name: "Rogue Uplink Packet Drive", location: "Ranger Kiosk (Locked Drawer)",
          containerId: "ranger_drawer", requiresClue: "c5_ev01", modelType: "usb", pos: [0.9, 0.72, -1.75],
          shortDesc: "Captured data drive showing where the firmware was beamed.",
          detail: "Routes directly to a portable dish registered under 'Krol Comms Ltd.'", boardPos: { x: 240, y: 36 }
        },
        {
          id: "c5_ev03", num: "EV-03", name: "Blackout Drop Note", location: "Park Trash Can",
          modelType: "note", pos: [-4.6, 0.58, 2.5],
          shortDesc: "Handwritten relay coordinates & camera bypass note.",
          detail: "Initialed 'V.K.'—matches the exact relay box beside the stone fountain.", boardPos: { x: 440, y: 36 }
        },
        {
          id: "c5_ev04", num: "EV-04", name: "Severed Relay Fiber Shard", location: "Stone Fountain Edge",
          modelType: "crystal", pos: [2.6, 0.25, 1.1],
          shortDesc: "Snipped fiber-optic glass core + copper-oxide filings.",
          detail: "Cut with insulated telecom pliers from Viktor Krol's contractor kit.", boardPos: { x: 640, y: 36 }
        },
        {
          id: "c5_ev05", num: "EV-05", name: "Park Security Telemetry", location: "Ranger Kiosk Monitor",
          modelType: "tablet", pos: [-0.2, 0.96, -2.4],
          shortDesc: "Gate & relay power logs synced with Orion Labs.",
          detail: "Lucas's desk was idle from 00:40. Zara's 02:05 reboot cut the leak. Tag 'KROL-09' exited into the park at 01:58.", boardPos: { x: 140, y: 170 }
        },
        {
          id: "c5_ev06", num: "EV-06", name: "Burner Sat-Phone", location: "Hollow Stone Statue Niche",
          containerId: "statue_panel", modelType: "fob", pos: [-4.85, 1.25, -0.4],
          shortDesc: "Encrypted satellite communicator hidden inside the statue base.",
          detail: "Last sent text at 02:07: 'Upload 80% complete—Zara rebooted early. At the fountain drop. — Viktor.'", boardPos: { x: 380, y: 170 }
        }
      ],
      validDeductions: [
        ["c5_ev02", "krol"], ["c5_ev03", "krol"], ["c5_ev04", "krol"], ["c5_ev05", "krol"], ["c5_ev06", "krol"],
        ["c5_ev05", "zara"]
      ]
    }
  ];

  // -----------------------------------------------------------------------
  // 2. PROCEDURAL WEB AUDIO ENGINE
  // -----------------------------------------------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.ambientRunning = false;
      this.settings = { master: 0.8, sfx: 0.85, music: 0.6, muted: false };
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyVolumes();
    }

    applyVolumes() {
      if (!this.ctx) return;
      const m = this.settings.muted ? 0 : this.settings.master;
      this.masterGain.gain.setTargetAtTime(m, this.ctx.currentTime, 0.04);
      this.sfxGain.gain.setTargetAtTime(this.settings.sfx, this.ctx.currentTime, 0.04);
      this.musicGain.gain.setTargetAtTime(this.settings.music * 0.28, this.ctx.currentTime, 0.08);
    }

    startAmbient() {
      this.init();
      if (!this.ctx || this.ambientRunning) return;
      this.ambientRunning = true;

      [55, 82.41, 110.2].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        filter.type = "lowpass";
        filter.frequency.value = 260;
        g.gain.value = idx === 0 ? 0.22 : 0.08;
        osc.connect(filter);
        filter.connect(g);
        g.connect(this.musicGain);
        osc.start();
      });

      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const rain = this.ctx.createBufferSource();
      rain.buffer = noiseBuffer;
      rain.loop = true;
      const rainFilter = this.ctx.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.value = 950;
      const rainGain = this.ctx.createGain();
      rainGain.gain.value = 0.055;
      rain.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(this.musicGain);
      rain.start();
    }

    playTone(freq, duration, type = "sine", vol = 0.25, delay = 0) {
      this.init();
      if (!this.ctx || this.settings.muted) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    playClick() { this.playTone(540, 0.06, "triangle", 0.14); }
    playFlashlight() {
      this.playTone(920, 0.04, "square", 0.12);
      this.playTone(620, 0.05, "square", 0.08, 0.025);
    }
    playUV() {
      this.playTone(320, 0.08, "sine", 0.14);
      this.playTone(640, 0.12, "sine", 0.12, 0.04);
    }
    playFootstep(running) {
      this.init();
      if (!this.ctx || this.settings.muted) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(running ? 115 : 88, t);
      osc.frequency.exponentialRampToValueAtTime(38, t + 0.08);
      gain.gain.setValueAtTime(running ? 0.16 : 0.1, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.1);
    }
    playDrawer() {
      this.playTone(170, 0.18, "sawtooth", 0.12);
      this.playTone(230, 0.14, "triangle", 0.1, 0.08);
    }
    playDiscovery() {
      this.playTone(523.25, 0.18, "triangle", 0.22, 0);
      this.playTone(659.25, 0.18, "triangle", 0.22, 0.09);
      this.playTone(783.99, 0.35, "sine", 0.26, 0.18);
    }
    playDeduction(valid) {
      if (valid) {
        this.playTone(440, 0.15, "sine", 0.2);
        this.playTone(660, 0.25, "sine", 0.22, 0.1);
      } else {
        this.playTone(220, 0.22, "sawtooth", 0.14);
      }
    }
    playVerdict(won) {
      if (won) {
        this.playTone(392, 0.25, "triangle", 0.25, 0);
        this.playTone(493.88, 0.25, "triangle", 0.25, 0.14);
        this.playTone(587.33, 0.45, "sine", 0.28, 0.28);
      } else {
        this.playTone(220, 0.3, "sawtooth", 0.22, 0);
        this.playTone(164.81, 0.5, "sawtooth", 0.24, 0.22);
      }
    }
  }

  const audio = new SoundEngine();

  // -----------------------------------------------------------------------
  // 3. PROCEDURAL TEXTURES & 3D EVIDENCE MODELS
  // -----------------------------------------------------------------------
  function makeCanvasTexture(width, height, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement("canvas");
    c.width = width;
    c.height = height;
    const ctx = c.getContext("2d");
    drawFn(ctx, width, height);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createTextures() {
    const woodFloor = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#1c1410";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        ctx.fillStyle = y % 64 === 0 ? "#241913" : "#1f1611";
        ctx.fillRect(0, y, w, 30);
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(0, y + 30, w, 2);
      }
    }, 6, 6);

    const concreteFloor = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#1f2023";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 600; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.04)";
        ctx.fillRect(Math.random() * w, Math.random() * h, 6, 6);
      }
    }, 4, 4);

    const hospitalTile = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#1a2f38";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#0e1d24";
      ctx.lineWidth = 4;
      for (let x = 0; x <= w; x += 64) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += 64) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    }, 5, 5);

    const hotelCarpet = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#3a0b19";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 18, w - 36, h - 36);
    }, 4, 4);

    const parkGrass = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#0c2416";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 800; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#123520" : "#081a0f";
        ctx.fillRect(Math.random() * w, Math.random() * h, 3, 7);
      }
    }, 8, 8);

    const brickWall = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#261d1a";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#140f0d";
      ctx.lineWidth = 3;
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        const off = (y / 32) % 2 === 0 ? 0 : 32;
        for (let x = off; x < w; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
        }
      }
    }, 5, 2);

    const wallPanel = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#131c2e";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.03)";
      for (let x = 0; x < w; x += 32) ctx.fillRect(x, 0, 2, h);
    }, 4, 1);

    const rugTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 8;
      ctx.strokeRect(20, 20, w - 40, h - 40);
    }, 1, 1);

    const screenTex = makeCanvasTexture(256, 160, (ctx, w, h) => {
      ctx.fillStyle = "#041424";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 14px monospace";
      ctx.fillText("FORENSIC LOG SYSTEM", 14, 28);
      ctx.fillStyle = "#10b981";
      ctx.font = "11px monospace";
      ctx.fillText("ACCESS RECORDS SYNCED", 14, 56);
      ctx.fillStyle = "#f59e0b";
      ctx.fillText("OVERRIDE DETECTED!", 14, 84);
      ctx.fillStyle = "#ef4444";
      ctx.fillText("PRESS [E] TO INSPECT", 14, 118);
    }, 1, 1);

    const ecgTex = makeCanvasTexture(256, 160, (ctx, w, h) => {
      ctx.fillStyle = "#03151a";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 90); ctx.lineTo(70, 90); ctx.lineTo(90, 35); ctx.lineTo(110, 130); ctx.lineTo(130, 90); ctx.lineTo(256, 90);
      ctx.stroke();
      ctx.fillStyle = "#22d3ee";
      ctx.font = "bold 13px monospace";
      ctx.fillText("ICU WARD 07 // BPM 78", 16, 28);
    }, 1, 1);

    return { woodFloor, concreteFloor, hospitalTile, hotelCarpet, parkGrass, brickWall, wallPanel, rugTex, screenTex, ecgTex };
  }

  function createEvidenceModel(type) {
    const group = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 });
    const cyanGlow = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.65, roughness: 0.3 });

    if (type === "key") {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 8, 18), metal);
      ring.rotation.x = Math.PI / 2;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 8), metal);
      shaft.rotation.z = Math.PI / 2;
      shaft.position.x = 0.17;
      const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.045), metal);
      tooth1.position.set(0.24, 0, 0.028);
      const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.02, 0.035), metal);
      tooth2.position.set(0.19, 0, 0.024);
      group.add(ring, shaft, tooth1, tooth2);
    } else if (type === "usb") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.08), darkMetal);
      const plug = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.035, 0.06), metal);
      plug.position.x = 0.12;
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.055, 0.03), cyanGlow);
      led.position.x = -0.05;
      group.add(body, plug, led);
    } else if (type === "note") {
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.012, 0.18), new THREE.MeshStandardMaterial({ color: 0xf1e7c6, roughness: 0.85 }));
      const lineMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
      for (let i = -2; i <= 2; i++) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.014, 0.01), lineMat);
        line.position.set(0, 0.002, i * 0.028);
        group.add(line);
      }
      group.add(sheet);
    } else if (type === "crystal") {
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, emissive: 0x1d4ed8, emissiveIntensity: 0.35, roughness: 0.1, transparent: true, opacity: 0.85 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.18), darkMetal);
      const shard1 = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 5), glassMat);
      shard1.position.set(0, 0.13, 0);
      shard1.rotation.z = 0.22;
      const shard2 = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 4), glassMat);
      shard2.position.set(0.11, 0.04, 0.06);
      shard2.rotation.z = -1.1;
      group.add(base, shard1, shard2);
    } else if (type === "tablet") {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 0.2), darkMetal);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.034, 0.16), cyanGlow);
      group.add(frame, screen);
    } else if (type === "photo") {
      const border = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.012, 0.26), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 }));
      const img = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.015, 0.17), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 }));
      img.position.z = -0.02;
      const fig = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.017, 0.1), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3 }));
      fig.position.z = -0.02;
      group.add(border, img, fig);
    } else {
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.16), new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.9 }));
      const fob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12), darkMetal);
      fob.position.set(0.04, 0.025, 0);
      const tag = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 0.03), cyanGlow);
      tag.position.set(0.04, 0.028, 0);
      group.add(cloth, fob, tag);
    }
    return group;
  }

  // -----------------------------------------------------------------------
  // 4. GAME STATE & PERSISTENCE
  // -----------------------------------------------------------------------
  const STORAGE_KEY = "crimescene3d_save_v2";

  const state = {
    mode: "menu",
    currentCaseIdx: 0,
    score: 0,
    elapsedSeconds: 0,
    hintsUsed: 0,
    collectedIds: new Set(),
    analyzedIds: new Set(),
    reviewedSuspects: new Set(),
    interrogatedSuspects: new Set(),
    confrontedSuspects: new Set(),
    unlockedContainers: new Set(),
    boardConnections: [],
    selectedBoardNode: null,
    selectedAccuseId: null,
    activeInspectorId: null,
    activeSuspectObj: null,
    pendingDiscoveryClue: null,
    flashlightOn: true,
    uvMode: false,
    objectivesCollapsed: false,
    savedSolvedCases: {},
    settings: {
      sensitivity: 1.0,
      masterVol: 80,
      sfxVol: 85,
      musicVol: 60,
      quality: "high",
      touchMode: "auto",
      muted: false
    }
  };

  let savedActiveGame = null;

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw || raw.length > 250000) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return;

      // Accept only known settings and safe value ranges.
      const defaults = state.settings;
      const incoming = parsed.settings && typeof parsed.settings === "object" ? parsed.settings : {};
      state.settings.sensitivity = Number.isFinite(incoming.sensitivity) ? Math.min(3, Math.max(0.2, incoming.sensitivity)) : defaults.sensitivity;
      ["masterVol", "sfxVol", "musicVol"].forEach((key) => {
        if (Number.isFinite(incoming[key])) state.settings[key] = Math.min(100, Math.max(0, Math.round(incoming[key])));
      });
      if (["low", "medium", "high"].includes(incoming.quality)) state.settings.quality = incoming.quality;
      if (["auto", "on", "off"].includes(incoming.touchMode)) state.settings.touchMode = incoming.touchMode;
      if (typeof incoming.muted === "boolean") state.settings.muted = incoming.muted;

      if (parsed.solvedCases && typeof parsed.solvedCases === "object" && !Array.isArray(parsed.solvedCases)) {
        const clean = {};
        CASES.forEach((c) => {
          const item = parsed.solvedCases[c.id];
          if (item && Number.isFinite(item.bestScore)) clean[c.id] = { bestScore: Math.max(0, Math.min(1000000, Math.floor(item.bestScore))) };
        });
        state.savedSolvedCases = clean;
      }
      const active = parsed.activeGame;
      if (active && Number.isInteger(active.caseIdx) && active.caseIdx >= 0 && active.caseIdx < CASES.length) {
        savedActiveGame = active;
      }
    } catch (e) {
      // Corrupt or manually edited local saves are ignored safely.
      savedActiveGame = null;
    }
  }

  function writeSave() {
    try {
      const activeGame = state.mode === "playing" ? {
        caseIdx: state.currentCaseIdx,
        score: state.score,
        elapsedSeconds: state.elapsedSeconds,
        hintsUsed: state.hintsUsed,
        collectedIds: [...state.collectedIds],
        analyzedIds: [...state.analyzedIds],
        reviewedSuspects: [...state.reviewedSuspects],
        interrogatedSuspects: [...state.interrogatedSuspects],
        confrontedSuspects: [...state.confrontedSuspects],
        unlockedContainers: [...state.unlockedContainers],
        boardConnections: state.boardConnections.map((c) => ({ from: c.from, to: c.to, valid: !!c.valid }))
      } : null;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 3,
        settings: state.settings,
        solvedCases: state.savedSolvedCases,
        activeGame
      }));
    } catch (e) {
      // Storage can be disabled or full; gameplay should continue.
    }
  }

  function restoreActiveGame(saved) {
    const c = CASES[saved.caseIdx];
    if (!c) return;
    const validIds = new Set(c.clues.map((x) => x.id));
    const validSuspects = new Set(c.suspects.map((x) => x.id));
    const safeIds = (values, allowed) => Array.isArray(values) ? values.filter((x) => typeof x === "string" && allowed.has(x)) : [];
    state.currentCaseIdx = saved.caseIdx;
    state.score = Number.isFinite(saved.score) ? Math.max(0, Math.min(1000000, saved.score)) : 0;
    state.elapsedSeconds = Number.isFinite(saved.elapsedSeconds) ? Math.max(0, Math.floor(saved.elapsedSeconds)) : 0;
    state.hintsUsed = Number.isFinite(saved.hintsUsed) ? Math.max(0, Math.floor(saved.hintsUsed)) : 0;
    state.collectedIds = new Set(safeIds(saved.collectedIds, validIds));
    state.analyzedIds = new Set(safeIds(saved.analyzedIds, validIds));
    state.reviewedSuspects = new Set(safeIds(saved.reviewedSuspects, validSuspects));
    state.interrogatedSuspects = new Set(safeIds(saved.interrogatedSuspects, validSuspects));
    state.confrontedSuspects = new Set(safeIds(saved.confrontedSuspects, validSuspects));
    state.unlockedContainers = new Set(Array.isArray(saved.unlockedContainers) ? saved.unlockedContainers.filter((x) => typeof x === "string") : []);
    state.boardConnections = Array.isArray(saved.boardConnections) ? saved.boardConnections
      .filter((x) => x && typeof x.from === "string" && typeof x.to === "string" && x.from !== x.to)
      .map((x) => ({ from: x.from, to: x.to, valid: c.validDeductions.some(([a,b]) => (a === x.from && b === x.to) || (a === x.to && b === x.from)) })) : [];
    populateCaseClues();
    clueMarkers.forEach((m) => {
      if (state.collectedIds.has(m.clue.id)) { m.collected = true; m.group.visible = false; }
    });
    state.mode = "playing";
    document.getElementById("main-menu").classList.remove("active");
    document.getElementById("hud").classList.add("active");
    updateMobileVisibility();
    updateHUD();
    showToast("Your previous investigation has been restored.", "green");
  }

  // -----------------------------------------------------------------------
  // 5. THREE.JS MAIN SCENE, 5 ENVIRONMENTS, 3D SUSPECT NPCs & UV FOOTPRINTS
  // -----------------------------------------------------------------------
  const canvas = document.getElementById("game-canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050914);
  scene.fog = new THREE.FogExp2(0x070d1d, 0.036);
  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 90);

  const textures = createTextures();
  const envGroup = new THREE.Group();
  const npcGroup = new THREE.Group();
  const uvGroup = new THREE.Group();
  scene.add(envGroup, npcGroup, uvGroup);

  let colliders = [];
  let containers = {};
  let clueMarkers = [];
  let npcList = [];
  let rainLines = null;
  let fireflyPoints = null;
  let flickerLight = null;
  let cctvHead = null;
  let cctvLed = null;

  const ROOM_HALF_W = 6.2;
  const ROOM_HALF_D = 5.2;
  const WALL_H = 3.8;

  function addCollider(cx, cz, w, d) {
    colliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2 });
  }

  function clearEnvironment() {
    while (envGroup.children.length) envGroup.remove(envGroup.children[0]);
    while (npcGroup.children.length) npcGroup.remove(npcGroup.children[0]);
    while (uvGroup.children.length) uvGroup.remove(uvGroup.children[0]);
    colliders = [];
    containers = {};
    npcList = [];
    rainLines = null;
    fireflyPoints = null;
    flickerLight = null;
    cctvHead = null;
    cctvLed = null;
  }

  function addBoxRoomShell(floorMat, wallMat, ceilingColor, hasWindow, accentColor) {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_HALF_W * 2, ROOM_HALF_D * 2), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    envGroup.add(floor);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_HALF_W * 2, ROOM_HALF_D * 2), new THREE.MeshStandardMaterial({ color: ceilingColor, roughness: 0.9 }));
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = WALL_H;
    envGroup.add(ceiling);

    const southWall = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF_W * 2, WALL_H, 0.25), wallMat);
    southWall.position.set(0, WALL_H / 2, ROOM_HALF_D);
    const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, WALL_H, ROOM_HALF_D * 2), wallMat);
    westWall.position.set(-ROOM_HALF_W, WALL_H / 2, 0);
    const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, WALL_H, ROOM_HALF_D * 2), wallMat);
    eastWall.position.set(ROOM_HALF_W, WALL_H / 2, 0);
    envGroup.add(southWall, westWall, eastWall);

    if (hasWindow) {
      const nL = new THREE.Mesh(new THREE.BoxGeometry(3.2, WALL_H, 0.25), wallMat); nL.position.set(-4.6, WALL_H / 2, -ROOM_HALF_D);
      const nR = new THREE.Mesh(new THREE.BoxGeometry(3.2, WALL_H, 0.25), wallMat); nR.position.set(4.6, WALL_H / 2, -ROOM_HALF_D);
      const nB = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.8, 0.25), wallMat); nB.position.set(0, 0.4, -ROOM_HALF_D);
      const nT = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.6, 0.25), wallMat); nT.position.set(0, WALL_H - 0.3, -ROOM_HALF_D);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 2.4), new THREE.MeshStandardMaterial({ color: accentColor, transparent: true, opacity: 0.22, roughness: 0.1 }));
      glass.position.set(0, 2.0, -ROOM_HALF_D);
      envGroup.add(nL, nR, nB, nT, glass);

      const bMat = new THREE.MeshStandardMaterial({ color: 0x060b16, roughness: 0.9 });
      const winMat = new THREE.MeshBasicMaterial({ color: accentColor });
      for (let i = -4; i <= 4; i++) {
        const h = 4 + ((i * 7 + 13) % 5);
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, h, 1.4), bMat);
        b.position.set(i * 1.9, h / 2 - 1, -11 - (Math.abs(i) % 3) * 2);
        const dot = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.18), winMat);
        dot.position.set(b.position.x + 0.2, h - 1.6, b.position.z + 0.72);
        envGroup.add(b, dot);
      }
    } else {
      const northWall = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF_W * 2, WALL_H, 0.25), wallMat);
      northWall.position.set(0, WALL_H / 2, -ROOM_HALF_D);
      envGroup.add(northWall);
    }

    const door = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.4, 0.08), new THREE.MeshStandardMaterial({ color: 0x2c1b12, roughness: 0.6 }));
    door.position.set(0.6, 1.2, ROOM_HALF_D - 0.12);
    envGroup.add(door);
  }

  function addRainEffect() {
    const rainGeo = new THREE.BufferGeometry();
    const rainCount = 150;
    const rainPos = new Float32Array(rainCount * 6);
    for (let i = 0; i < rainCount; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = Math.random() * 5;
      const z = -5.8 - Math.random() * 3.5;
      rainPos[i * 6] = x; rainPos[i * 6 + 1] = y; rainPos[i * 6 + 2] = z;
      rainPos[i * 6 + 3] = x - 0.05; rainPos[i * 6 + 4] = y - 0.35; rainPos[i * 6 + 5] = z;
    }
    rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
    rainLines = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.34 }));
    envGroup.add(rainLines);
  }

  function buildOfficeEnv(caseData) {
    envGroup.add(new THREE.HemisphereLight(0x3b82f6, 0x0f172a, 0.4));
    envGroup.add(new THREE.AmbientLight(0x1e293b, 0.5));
    const moon = new THREE.DirectionalLight(0x60a5fa, 1.0); moon.position.set(2, 6, -7); moon.castShadow = true;
    envGroup.add(moon);
    flickerLight = new THREE.PointLight(0xf59e0b, 1.4, 8, 1.6); flickerLight.position.set(1.15, 1.55, -2.1);
    envGroup.add(flickerLight);
    const loungeL = new THREE.PointLight(0x38bdf8, 0.9, 7.5, 1.7); loungeL.position.set(-4.2, 2.2, 4.1);
    envGroup.add(loungeL);

    addBoxRoomShell(new THREE.MeshStandardMaterial({ map: textures.woodFloor, roughness: 0.7 }), new THREE.MeshStandardMaterial({ map: textures.wallPanel, roughness: 0.85 }), 0x090f1d, true, caseData.accentLight);
    addRainEffect();

    const rug = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.0), new THREE.MeshStandardMaterial({ map: textures.rugTex, roughness: 0.92 }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.01, -0.5);
    envGroup.add(rug);

    const wood = new THREE.MeshStandardMaterial({ color: 0x3b2218, roughness: 0.55 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.65 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });

    const dTop = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 1.3), wood); dTop.position.set(0, 0.8, -2.0);
    const dL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.76, 1.2), wood); dL.position.set(-1.02, 0.38, -2.0);
    const dR = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.76, 1.2), wood); dR.position.set(1.02, 0.38, -2.0);
    envGroup.add(dTop, dL, dR); addCollider(0, -2.0, 2.9, 1.4);

    const dDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.75), wood); dDrawer.position.set(1.02, 0.64, -1.65);
    envGroup.add(dDrawer);
    containers.desk_drawer = { id: "desk_drawer", label: "Executive Desk Drawer", keyHint: "the Filing Cabinet", mesh: dDrawer, closedPos: new THREE.Vector3(1.02, 0.64, -1.65), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(1.05, 0.64, -1.1), open: false, anim: 0, lockedByClue: true };

    const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.04), new THREE.MeshStandardMaterial({ map: textures.screenTex, emissive: 0x0ea5e9, emissiveMap: textures.screenTex, emissiveIntensity: 0.75 }));
    monitor.position.set(-0.25, 1.18, -2.22);
    const chair = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.85, 0.65), leather); chair.position.set(-0.25, 0.45, -3.15); chair.rotation.y = 0.45;
    envGroup.add(monitor, chair); addCollider(-0.25, -3.15, 0.8, 0.8);

    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.35, 0.75), steel); cab.position.set(-4.45, 0.675, -3.95);
    envGroup.add(cab); addCollider(-4.45, -3.95, 1.0, 0.85);
    const fDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.3, 0.68), steel); fDrawer.position.set(-4.45, 1.08, -3.9);
    envGroup.add(fDrawer);
    containers.filing_drawer = { id: "filing_drawer", label: "Filing Cabinet Drawer", mesh: fDrawer, closedPos: new THREE.Vector3(-4.45, 1.08, -3.9), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(-4.45, 1.08, -3.2), open: false, anim: 0, lockedByClue: false };

    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.5, 2.4), wood); shelf.position.set(-5.65, 1.25, -0.35);
    envGroup.add(shelf); addCollider(-5.65, -0.35, 0.75, 2.5);
    const secretBook = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0x78350f, emissiveIntensity: 0.3 }));
    secretBook.position.set(-5.36, 1.48, -0.35); secretBook.rotation.z = -0.14;
    envGroup.add(secretBook);
    containers.bookshelf_panel = { id: "bookshelf_panel", label: "Loose Bookshelf Volume", mesh: secretBook, closedPos: new THREE.Vector3(-5.36, 1.48, -0.35), openOffset: new THREE.Vector3(0.38, 0, 0), interactPos: new THREE.Vector3(-4.85, 1.48, -0.35), open: false, anim: 0, lockedByClue: false };

    const sofa = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 0.9), leather); sofa.position.set(-3.0, 0.325, 3.6);
    const cTable = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.4, 0.75), wood); cTable.position.set(-3.0, 0.2, 2.2);
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.19, 0.42, 12), steel); bin.position.set(-4.4, 0.21, 2.75);
    const disp = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.5, 1.4), steel); disp.position.set(4.9, 0.75, 1.2);
    envGroup.add(sofa, cTable, bin, disp);
    addCollider(-3.0, 3.6, 2.3, 1.0); addCollider(-3.0, 2.2, 1.5, 0.85); addCollider(-4.4, 2.75, 0.5, 0.5); addCollider(4.9, 1.2, 1.1, 1.5);

    cctvHead = new THREE.Group(); cctvHead.position.set(ROOM_HALF_W - 0.32, 3.18, -4.65);
    cctvHead.add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.32), steel));
    cctvLed = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    cctvLed.position.set(0, 0.04, 0.17);
    cctvHead.add(cctvLed);
    envGroup.add(cctvHead);
  }

  function buildAbandonedEnv() {
    envGroup.add(new THREE.HemisphereLight(0xf59e0b, 0x111111, 0.35));
    envGroup.add(new THREE.AmbientLight(0x271e14, 0.55));
    flickerLight = new THREE.PointLight(0xf59e0b, 1.9, 11, 1.5); flickerLight.position.set(0, 3.2, -1.0);
    envGroup.add(flickerLight);
    const orangeCorner = new THREE.PointLight(0xea580c, 1.1, 8, 1.6); orangeCorner.position.set(-4.3, 2.3, 3.5);
    envGroup.add(orangeCorner);

    addBoxRoomShell(new THREE.MeshStandardMaterial({ map: textures.concreteFloor, roughness: 0.92 }), new THREE.MeshStandardMaterial({ map: textures.brickWall, roughness: 0.95 }), 0x120f0c, false, 0xf59e0b);

    const rustMat = new THREE.MeshStandardMaterial({ color: 0x5c3422, metalness: 0.55, roughness: 0.75 });
    const crateMat = new THREE.MeshStandardMaterial({ color: 0x6b4c2f, roughness: 0.85 });
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.95 });

    [[-3.2, -0.5], [3.2, -3.2]].forEach(([px, pz]) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.65, WALL_H, 0.65), concreteMat); pil.position.set(px, WALL_H / 2, pz);
      envGroup.add(pil); addCollider(px, pz, 0.75, 0.75);
    });

    const fDesk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 1.2), rustMat); fDesk.position.set(0, 0.4, -2.1);
    envGroup.add(fDesk); addCollider(0, -2.1, 2.7, 1.3);
    const dDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.75), concreteMat); dDrawer.position.set(1.0, 0.64, -1.75);
    envGroup.add(dDrawer);
    containers.desk_drawer = { id: "desk_drawer", label: "Foreman Steel Drawer", keyHint: "the Rusted Storage Locker", mesh: dDrawer, closedPos: new THREE.Vector3(1.0, 0.64, -1.75), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(1.0, 0.64, -1.1), open: false, anim: 0, lockedByClue: true };

    const term = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.05), new THREE.MeshStandardMaterial({ map: textures.screenTex, emissive: 0xf59e0b, emissiveMap: textures.screenTex, emissiveIntensity: 0.7 }));
    term.position.set(-0.25, 1.1, -2.25);
    envGroup.add(term);

    const locker = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.9, 0.8), rustMat); locker.position.set(-4.5, 0.95, -3.85);
    envGroup.add(locker); addCollider(-4.5, -3.85, 1.1, 0.9);
    const lDoor = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.7, 0.1), concreteMat); lDoor.position.set(-4.5, 0.95, -3.42);
    envGroup.add(lDoor);
    containers.locker_door = { id: "locker_door", label: "Rusted Storage Locker", mesh: lDoor, closedPos: new THREE.Vector3(-4.5, 0.95, -3.42), openOffset: new THREE.Vector3(0.75, 0, 0.3), interactPos: new THREE.Vector3(-4.5, 1.0, -2.9), open: false, anim: 0, lockedByClue: false };

    const fuseBox = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.0, 0.8), concreteMat); fuseBox.position.set(-5.9, 1.4, -0.4);
    const fuseCover = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.88, 0.72), new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.6 })); fuseCover.position.set(-5.72, 1.4, -0.4);
    envGroup.add(fuseBox, fuseCover);
    containers.fuse_panel = { id: "fuse_panel", label: "Wall Fuse Box", mesh: fuseCover, closedPos: new THREE.Vector3(-5.72, 1.4, -0.4), openOffset: new THREE.Vector3(0.25, 0, 0.55), interactPos: new THREE.Vector3(-4.9, 1.4, -0.4), open: false, anim: 0, lockedByClue: false };

    const crate1 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 1.3), crateMat); crate1.position.set(4.8, 0.55, 1.3);
    const crate2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), crateMat); crate2.position.set(4.9, 1.55, 1.4); crate2.rotation.y = 0.25;
    const crate3 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 1.0), crateMat); crate3.position.set(-3.1, 0.45, 3.6);
    const drum1 = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.9, 14), rustMat); drum1.position.set(-4.6, 0.45, 2.5);
    const drum2 = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.9, 14), new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.7 })); drum2.position.set(4.8, 0.45, -3.5);
    const vaultDoor = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.22, 24), concreteMat); vaultDoor.rotation.z = Math.PI / 2; vaultDoor.position.set(ROOM_HALF_W - 0.14, 1.55, -1.3);
    envGroup.add(crate1, crate2, crate3, drum1, drum2, vaultDoor);
    addCollider(4.8, 1.3, 1.4, 1.4); addCollider(-3.1, 3.6, 1.7, 1.1); addCollider(-4.6, 2.5, 0.85, 0.85); addCollider(4.8, -3.5, 0.85, 0.85);
  }

  function buildHospitalEnv() {
    envGroup.add(new THREE.HemisphereLight(0x67e8f9, 0x0f172a, 0.52));
    envGroup.add(new THREE.AmbientLight(0x164e63, 0.55));
    flickerLight = new THREE.PointLight(0x22d3ee, 1.45, 12, 1.4); flickerLight.position.set(0, 3.3, 0);
    envGroup.add(flickerLight);
    const bedGlow = new THREE.PointLight(0x10b981, 0.9, 6, 1.6); bedGlow.position.set(4.0, 1.8, 1.2);
    envGroup.add(bedGlow);

    addBoxRoomShell(new THREE.MeshStandardMaterial({ map: textures.hospitalTile, roughness: 0.4 }), new THREE.MeshStandardMaterial({ color: 0x16323d, roughness: 0.65 }), 0x0e222a, true, 0x22d3ee);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, ROOM_HALF_D * 2), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    stripe.position.set(ROOM_HALF_W - 0.13, 1.25, 0);
    envGroup.add(stripe);

    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 });
    const tealMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.7 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });

    const nDesk = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.88, 1.2), whiteMat); nDesk.position.set(0, 0.44, -2.2);
    envGroup.add(nDesk); addCollider(0, -2.2, 2.9, 1.3);

    const nDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.75), tealMat); nDrawer.position.set(1.0, 0.68, -1.85);
    envGroup.add(nDrawer);
    containers.nurse_drawer = { id: "nurse_drawer", label: "Nurses' Station Drawer", keyHint: "the Medicine Supply Cabinet", mesh: nDrawer, closedPos: new THREE.Vector3(1.0, 0.68, -1.85), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(1.0, 0.7, -1.15), open: false, anim: 0, lockedByClue: true };

    const ecgMonitor = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.48, 0.06), new THREE.MeshStandardMaterial({ map: textures.ecgTex, emissive: 0x10b981, emissiveMap: textures.ecgTex, emissiveIntensity: 0.75 }));
    ecgMonitor.position.set(-0.2, 1.18, -2.35);
    envGroup.add(ecgMonitor);

    const medCab = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.9, 0.75), whiteMat); medCab.position.set(-4.6, 0.95, -3.85);
    envGroup.add(medCab); addCollider(-4.6, -3.85, 1.1, 0.85);
    const medDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.34, 0.68), tealMat); medDrawer.position.set(-4.6, 1.05, -3.8);
    envGroup.add(medDrawer);
    containers.med_cabinet = { id: "med_cabinet", label: "Medicine Supply Cabinet", mesh: medDrawer, closedPos: new THREE.Vector3(-4.6, 1.05, -3.8), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(-4.6, 1.05, -2.9), open: false, anim: 0, lockedByClue: false };

    const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.2, 1.3), whiteMat); fridge.position.set(-5.55, 1.1, -0.4);
    envGroup.add(fridge); addCollider(-5.55, -0.4, 1.05, 1.4);
    const cryoVent = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.6, 0.65), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.4 }));
    cryoVent.position.set(-5.05, 1.35, -0.4);
    envGroup.add(cryoVent);
    containers.cryo_panel = { id: "cryo_panel", label: "Cryo-Fridge Vent Panel", mesh: cryoVent, closedPos: new THREE.Vector3(-5.05, 1.35, -0.4), openOffset: new THREE.Vector3(0.35, 0, 0.45), interactPos: new THREE.Vector3(-4.65, 1.35, -0.4), open: false, anim: 0, lockedByClue: false };

    [[4.3, 1.3], [-3.1, 3.5]].forEach(([bx, bz]) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.4, 1.05), chromeMat); frame.position.set(bx, 0.28, bz);
      const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 0.96), whiteMat); mattress.position.set(bx, 0.56, bz);
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.24, 0.98), tealMat); blanket.position.set(bx - 0.28, 0.57, bz);
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.6), whiteMat); pillow.position.set(bx + 0.62, 0.72, bz);
      envGroup.add(frame, mattress, blanket, pillow);
      addCollider(bx, bz, 1.95, 1.15);
    });

    const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.9, 8), chromeMat); ivPole.position.set(3.2, 0.95, 0.55);
    const bioBin = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.46, 12), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 })); bioBin.position.set(-4.6, 0.23, 2.4);
    const wheelChair = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.85, 0.68), chromeMat); wheelChair.position.set(4.5, 0.45, -3.2);
    envGroup.add(ivPole, bioBin, wheelChair);
    addCollider(3.2, 0.55, 0.4, 0.4); addCollider(-4.6, 2.4, 0.55, 0.55); addCollider(4.5, -3.2, 0.8, 0.8);
  }

  function buildHotelEnv(caseData) {
    envGroup.add(new THREE.HemisphereLight(0xfda4af, 0x1a0810, 0.42));
    envGroup.add(new THREE.AmbientLight(0x2d0f1a, 0.52));
    flickerLight = new THREE.PointLight(0xfbbf24, 1.65, 12, 1.4); flickerLight.position.set(0, 3.3, 0);
    envGroup.add(flickerLight);
    const barGlow = new THREE.PointLight(0xf43f5e, 1.1, 8, 1.6); barGlow.position.set(-3.8, 2.1, 3.5);
    envGroup.add(barGlow);

    addBoxRoomShell(new THREE.MeshStandardMaterial({ map: textures.hotelCarpet, roughness: 0.88 }), new THREE.MeshStandardMaterial({ color: 0x260c16, roughness: 0.72 }), 0x16070d, true, caseData.accentLight);
    addRainEffect();

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.1 });
    const velvetMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.85 });
    const woodDark = new THREE.MeshStandardMaterial({ color: 0x2a1410, roughness: 0.5 });

    const chand = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.06, 8, 24), goldMat); chand.rotation.x = Math.PI / 2; chand.position.set(0, 3.35, 0);
    envGroup.add(chand);

    const barBase = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.92, 1.15), marbleMat); barBase.position.set(0, 0.46, -2.2);
    envGroup.add(barBase); addCollider(0, -2.2, 2.9, 1.25);

    const barDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.72), woodDark); barDrawer.position.set(1.0, 0.68, -1.85);
    envGroup.add(barDrawer);
    containers.bar_drawer = { id: "bar_drawer", label: "Cocktail Bar Drawer", keyHint: "the Concierge Credenza", mesh: barDrawer, closedPos: new THREE.Vector3(1.0, 0.68, -1.85), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(1.0, 0.7, -1.15), open: false, anim: 0, lockedByClue: true };

    const barTab = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.42, 0.05), new THREE.MeshStandardMaterial({ map: textures.screenTex, emissive: 0xf43f5e, emissiveMap: textures.screenTex, emissiveIntensity: 0.7 }));
    barTab.position.set(-0.2, 1.16, -2.25);
    envGroup.add(barTab);

    const cred = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 0.75), woodDark); cred.position.set(-4.6, 0.525, -3.85);
    envGroup.add(cred); addCollider(-4.6, -3.85, 1.2, 0.85);
    const credDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.28, 0.68), goldMat); credDrawer.position.set(-4.6, 0.82, -3.8);
    envGroup.add(credDrawer);
    containers.credenza_drawer = { id: "credenza_drawer", label: "Concierge Credenza Drawer", mesh: credDrawer, closedPos: new THREE.Vector3(-4.6, 0.82, -3.8), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(-4.6, 0.9, -2.9), open: false, anim: 0, lockedByClue: false };

    const painting = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 1.75), goldMat); painting.position.set(-5.85, 1.5, -0.4); painting.rotation.x = 0.08;
    envGroup.add(painting);
    containers.painting_panel = { id: "painting_panel", label: "Tilted Wall Painting", mesh: painting, closedPos: new THREE.Vector3(-5.85, 1.5, -0.4), openOffset: new THREE.Vector3(0.35, 0, 0.85), interactPos: new THREE.Vector3(-5.0, 1.5, -0.4), open: false, anim: 0, lockedByClue: false };

    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.05, 0.85), velvetMat); ped.position.set(4.5, 0.525, 1.3);
    const fakeGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.75 })); fakeGem.position.set(4.5, 1.2, 1.3);
    envGroup.add(ped, fakeGem); addCollider(4.5, 1.3, 1.0, 1.0);

    [[3.7, 0.5], [3.7, 2.1]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 0.85, 10), goldMat); post.position.set(px, 0.425, pz);
      envGroup.add(post); addCollider(px, pz, 0.25, 0.25);
    });

    const sofa = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 0.9), velvetMat); sofa.position.set(-3.0, 0.325, 3.6);
    const cTable = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.42, 18), marbleMat); cTable.position.set(-3.0, 0.21, 2.1);
    const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.46, 14), goldMat); urn.position.set(-4.6, 0.23, 2.6);
    const piano = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.95, 1.3), new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2 })); piano.position.set(4.4, 0.475, -3.4);
    envGroup.add(sofa, cTable, urn, piano);
    addCollider(-3.0, 3.6, 2.3, 1.0); addCollider(-3.0, 2.1, 1.4, 1.4); addCollider(-4.6, 2.6, 0.55, 0.55); addCollider(4.4, -3.4, 1.8, 1.4);
  }

  function buildParkEnv() {
    envGroup.add(new THREE.HemisphereLight(0x93c5fd, 0x062013, 0.5));
    envGroup.add(new THREE.AmbientLight(0x13263a, 0.48));
    const moonDir = new THREE.DirectionalLight(0x93c5fd, 1.15); moonDir.position.set(-5, 9, -8); moonDir.castShadow = true;
    envGroup.add(moonDir);

    const grass = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), new THREE.MeshStandardMaterial({ map: textures.parkGrass, roughness: 0.95 }));
    grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true;
    envGroup.add(grass);

    const pathMat = new THREE.MeshStandardMaterial({ map: textures.concreteFloor, roughness: 0.85 });
    const pathNS = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 11.5), pathMat); pathNS.rotation.x = -Math.PI / 2; pathNS.position.set(0, 0.015, 0);
    const pathEW = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 2.4), pathMat); pathEW.rotation.x = -Math.PI / 2; pathEW.position.set(0, 0.016, 0.8);
    envGroup.add(pathNS, pathEW);

    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 60; starPos[i * 3 + 1] = 8 + Math.random() * 18; starPos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    envGroup.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.14 })));

    const moonSphere = new THREE.Mesh(new THREE.SphereGeometry(1.3, 18, 18), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
    moonSphere.position.set(-7, 11, -18);
    envGroup.add(moonSphere);

    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.5 });
    for (let x = -6; x <= 6; x += 2) {
      [-5.2, 5.2].forEach((fz) => {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.12), ironMat); p.position.set(x, 0.675, fz); envGroup.add(p);
      });
    }
    for (let z = -4; z <= 4; z += 2) {
      [-6.2, 6.2].forEach((fx) => {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.12), ironMat); p.position.set(fx, 0.675, z); envGroup.add(p);
      });
    }

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3f2718, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.8 });
    [[-5.2, -4.4], [5.1, -4.1], [-5.4, 4.3], [5.2, 4.2]].forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.6, 8), trunkMat); trunk.position.set(tx, 0.8, tz);
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.9, 8), leafMat); c1.position.set(tx, 2.25, tz);
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.78, 1.5, 8), leafMat); c2.position.set(tx, 3.15, tz);
      envGroup.add(trunk, c1, c2); addCollider(tx, tz, 0.6, 0.6);
    });

    [[-2.2, -1.6], [3.5, 3.8]].forEach(([lx, lz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.9, 8), ironMat); pole.position.set(lx, 1.45, lz);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a })); bulb.position.set(lx, 2.95, lz);
      const lPoint = new THREE.PointLight(0xfde047, 1.1, 7.5, 1.6); lPoint.position.set(lx, 2.85, lz);
      envGroup.add(pole, bulb, lPoint); addCollider(lx, lz, 0.35, 0.35);
    });

    const kiosk = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.85, 1.15), trunkMat); kiosk.position.set(0, 0.425, -2.4);
    envGroup.add(kiosk); addCollider(0, -2.4, 2.5, 1.25);

    const rDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.72), ironMat); rDrawer.position.set(0.9, 0.65, -2.05);
    envGroup.add(rDrawer);
    containers.ranger_drawer = { id: "ranger_drawer", label: "Ranger Kiosk Drawer", keyHint: "the Maintenance Toolbox", mesh: rDrawer, closedPos: new THREE.Vector3(0.9, 0.65, -2.05), openOffset: new THREE.Vector3(0, 0, 0.45), interactPos: new THREE.Vector3(0.9, 0.7, -1.3), open: false, anim: 0, lockedByClue: true };

    const kScreen = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.05), new THREE.MeshStandardMaterial({ map: textures.screenTex, emissive: 0x38bdf8, emissiveMap: textures.screenTex, emissiveIntensity: 0.75 }));
    kScreen.position.set(-0.2, 1.12, -2.5);
    envGroup.add(kScreen);

    const boxBody = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.75, 0.7), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.5 })); boxBody.position.set(-4.5, 0.375, -3.7);
    envGroup.add(boxBody); addCollider(-4.5, -3.7, 1.05, 0.8);
    const boxLid = new THREE.Mesh(new THREE.BoxGeometry(0.97, 0.14, 0.72), ironMat); boxLid.position.set(-4.5, 0.82, -3.7);
    envGroup.add(boxLid);
    containers.park_toolbox = { id: "park_toolbox", label: "Park Maintenance Toolbox", mesh: boxLid, closedPos: new THREE.Vector3(-4.5, 0.82, -3.7), openOffset: new THREE.Vector3(0, 0.35, -0.35), interactPos: new THREE.Vector3(-4.5, 0.85, -2.9), open: false, anim: 0, lockedByClue: false };

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.3, 0.95), stoneMat); plinth.position.set(-5.2, 0.65, -0.4);
    const bust = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 0.9, 10), stoneMat); bust.position.set(-5.2, 1.75, -0.4);
    envGroup.add(plinth, bust); addCollider(-5.2, -0.4, 1.05, 1.05);
    const sCover = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.45), new THREE.MeshStandardMaterial({ color: 0x94a3b8 })); sCover.position.set(-4.7, 1.25, -0.4);
    envGroup.add(sCover);
    containers.statue_panel = { id: "statue_panel", label: "Hollow Statue Compartment", mesh: sCover, closedPos: new THREE.Vector3(-4.7, 1.25, -0.4), openOffset: new THREE.Vector3(0.25, 0, 0.5), interactPos: new THREE.Vector3(-4.3, 1.25, -0.4), open: false, anim: 0, lockedByClue: false };

    const fRim = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.45, 18), stoneMat); fRim.position.set(3.8, 0.225, 1.1);
    const fWater = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.4, 18), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.1 })); fWater.position.set(3.8, 0.26, 1.1);
    const fCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.2, 12), stoneMat); fCenter.position.set(3.8, 0.65, 1.1);
    envGroup.add(fRim, fWater, fCenter); addCollider(3.8, 1.1, 2.4, 2.4);

    const bench1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.65), trunkMat); bench1.position.set(-3.0, 0.25, 3.6);
    const bench2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.65), trunkMat); bench2.position.set(3.5, 0.25, -3.2);
    const pBin = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.58, 12), ironMat); pBin.position.set(-4.6, 0.29, 2.5);
    envGroup.add(bench1, bench2, pBin);
    addCollider(-3.0, 3.6, 1.9, 0.75); addCollider(3.5, -3.2, 1.9, 0.75); addCollider(-4.6, 2.5, 0.6, 0.6);

    const ffGeo = new THREE.BufferGeometry();
    const ffPos = new Float32Array(45 * 3);
    for (let i = 0; i < 45; i++) {
      ffPos[i * 3] = (Math.random() - 0.5) * 11; ffPos[i * 3 + 1] = 0.6 + Math.random() * 2.2; ffPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
    fireflyPoints = new THREE.Points(ffGeo, new THREE.PointsMaterial({ color: 0xfef08a, size: 0.1 }));
    envGroup.add(fireflyPoints);
  }

  // ---- BUILD 3D SUSPECT NPCs & UV FOOTPRINTS ----
  const NPC_SPOTS = [
    { x: 2.5, z: -1.5, rot: -0.6 },
    { x: 1.7, z: 3.5, rot: -2.4 },
    { x: -1.4, z: 0.6, rot: 0.9 }
  ];

  function createSuspectNPCMesh(suspect) {
    const g = new THREE.Group();
    const suitMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(suspect.color), roughness: 0.65 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd6a788, roughness: 0.6 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e1b18, roughness: 0.75 });

    const body = new THREE.Group();
    const torsoM = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.24), suitMat); torsoM.position.y = 1.15; torsoM.castShadow = true;
    const legsM = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.84, 0.2), legMat); legsM.position.y = 0.42;
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.12), suitMat); armL.position.set(-0.28, 1.12, 0);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.12), suitMat); armR.position.set(0.28, 1.12, 0);
    const headM = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), skinMat); headM.position.y = 1.58;
    const hairM = new THREE.Mesh(new THREE.SphereGeometry(0.156, 10, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat); hairM.position.y = 1.6;
    body.add(torsoM, legsM, armL, armR, headM, hairM);

    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.4, 24),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(suspect.color), side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
    );
    floorRing.rotation.x = -Math.PI / 2; floorRing.position.y = 0.025;

    g.add(body, floorRing);
    return { root: g, body, headM };
  }

  function spawnCaseNPCsAndUV(caseData) {
    caseData.suspects.forEach((s, idx) => {
      const spot = NPC_SPOTS[idx];
      const npc = createSuspectNPCMesh(s);
      npc.root.position.set(spot.x, 0, spot.z);
      npc.root.rotation.y = spot.rot;
      npcGroup.add(npc.root);
      addCollider(spot.x, spot.z, 0.65, 0.65);
      npcList.push({ suspect: s, mesh: npc, baseRot: spot.rot, phase: idx * 2.1 });
    });

    const uvMat = new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    const culpritIdx = caseData.suspects.findIndex((s) => s.id === caseData.culpritId);
    const culpritSpot = NPC_SPOTS[culpritIdx >= 0 ? culpritIdx : 0];
    const targets = [[3.2, 1.3], [-4.6, -0.4], [culpritSpot.x, culpritSpot.z]];
    targets.forEach(([tx, tz]) => {
      for (let step = 1; step <= 4; step++) {
        const t = step / 5;
        const px = THREE.MathUtils.lerp(0.2, tx, t) + (step % 2 === 0 ? 0.14 : -0.14);
        const pz = THREE.MathUtils.lerp(0.4, tz, t);
        const print = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.28), uvMat);
        print.rotation.x = -Math.PI / 2;
        print.rotation.z = Math.atan2(tx - 0.2, tz - 0.4);
        print.position.set(px, 0.025, pz);
        uvGroup.add(print);
      }
    });
    uvGroup.visible = state.uvMode;
  }

  function loadCaseEnvironment(caseData) {
    clearEnvironment();
    scene.background = new THREE.Color(caseData.environmentTint);
    scene.fog = new THREE.FogExp2(caseData.environmentTint, caseData.envType === "park" ? 0.025 : 0.036);

    if (caseData.envType === "abandoned") buildAbandonedEnv();
    else if (caseData.envType === "hospital") buildHospitalEnv();
    else if (caseData.envType === "hotel") buildHotelEnv(caseData);
    else if (caseData.envType === "park") buildParkEnv();
    else buildOfficeEnv(caseData);

    spawnCaseNPCsAndUV(caseData);
  }

  // ---------------- ANIMATED 3D DETECTIVE CHARACTER ----------------
  const playerGroup = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd6a788, roughness: 0.6 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.65 });

  const torso = new THREE.Group(); torso.position.y = 0.92;
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.26), coatMat); chest.position.y = 0.28; chest.castShadow = true;
  const coatTail = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.29, 0.44, 10), coatMat); coatTail.position.y = -0.14;
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.06, 0.27), hatMat); belt.position.y = 0.04;
  torso.add(chest, coatTail, belt);

  const headGroup = new THREE.Group(); headGroup.position.set(0, 0.66, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), skinMat); head.castShadow = true;
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.03, 14), hatMat); hatBrim.position.y = 0.11;
  const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.14, 12), hatMat); hatCrown.position.y = 0.19;
  headGroup.add(head, hatBrim, hatCrown);
  torso.add(headGroup);

  const leftArm = new THREE.Group(); leftArm.position.set(-0.3, 0.5, 0);
  const leftArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.52, 0.13), coatMat); leftArmMesh.position.y = -0.22;
  leftArm.add(leftArmMesh);

  const rightArm = new THREE.Group(); rightArm.position.set(0.3, 0.5, 0);
  const rightArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.52, 0.13), coatMat); rightArmMesh.position.y = -0.22;
  const torchBody = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.22, 10), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8 }));
  torchBody.rotation.x = Math.PI / 2; torchBody.position.set(0, -0.46, 0.1);
  rightArm.add(rightArmMesh, torchBody);
  torso.add(leftArm, rightArm);

  const leftLeg = new THREE.Group(); leftLeg.position.set(-0.12, 0.72, 0);
  const leftLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.16), pantsMat); leftLegMesh.position.y = -0.35;
  leftLeg.add(leftLegMesh);

  const rightLeg = new THREE.Group(); rightLeg.position.set(0.12, 0.72, 0);
  const rightLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 0.16), pantsMat); rightLegMesh.position.y = -0.35;
  rightLeg.add(rightLegMesh);

  playerGroup.add(torso, leftLeg, rightLeg);

  const flashlight = new THREE.SpotLight(0xfffbeb, 2.9, 13, Math.PI / 5.2, 0.45, 1.4);
  flashlight.position.set(0.28, 1.28, 0.25);
  flashlight.castShadow = true;
  flashlight.shadow.mapSize.set(512, 512);
  const flashlightTarget = new THREE.Object3D(); flashlightTarget.position.set(0.22, 0.85, 6.5);
  playerGroup.add(flashlight, flashlightTarget);
  flashlight.target = flashlightTarget;

  const beamCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 4.2, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.065, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  beamCone.rotation.x = -Math.PI / 2; beamCone.position.set(0.26, 1.15, 2.35);
  playerGroup.add(beamCone);

  playerGroup.position.set(0.5, 0, 3.8);
  playerGroup.rotation.y = Math.PI;
  scene.add(playerGroup);

  // -----------------------------------------------------------------------
  // 6. CASE LOADING & 3D CLUE SPAWNING
  // -----------------------------------------------------------------------
  function getCurrentCase() { return CASES[state.currentCaseIdx]; }

  function clearCaseClues() {
    clueMarkers.forEach((m) => scene.remove(m.group));
    clueMarkers = [];
  }

  function populateCaseClues() {
    clearCaseClues();
    const currentCase = getCurrentCase();
    loadCaseEnvironment(currentCase);

    currentCase.clues.forEach((clue) => {
      const wrap = new THREE.Group();
      wrap.position.set(clue.pos[0], clue.pos[1], clue.pos[2]);
      const model = createEvidenceModel(clue.modelType);
      model.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      wrap.add(model);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.16, 0.21, 20),
        new THREE.MeshBasicMaterial({ color: currentCase.accentLight, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
      );
      ring.rotation.x = -Math.PI / 2; ring.position.y = -0.02;
      wrap.add(ring);

      if (clue.containerId) wrap.visible = false;
      scene.add(wrap);
      clueMarkers.push({ clue, group: wrap, ring, collected: false });
    });
  }

  // -----------------------------------------------------------------------
  // 7. INPUT, MOBILE-ONLY VIRTUAL JOYSTICK, COLLISION & CAMERA
  // -----------------------------------------------------------------------
  const keys = {};
  const mobileJoy = { x: 0, y: 0, running: false };
  let camYaw = 0;
  let camPitch = 0.42;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let animTime = 0;
  let stepTimer = 0;
  let activePromptAction = null;

  window.addEventListener("keydown", (e) => {
    const code = e.code;
    keys[code] = true;
    if (code === "Escape") { handleEscapeKey(); return; }
    if (state.mode !== "playing") return;

    if (code === "KeyE") { e.preventDefault(); if (activePromptAction) activePromptAction(); }
    else if (code === "KeyF") toggleFlashlight();
    else if (code === "KeyV") toggleUVMode();
    else if (code === "KeyI") openInventoryModal();
    else if (code === "KeyM") openSuspectsModal();
    else if (code === "KeyB") openBoardModal();
    else if (code === "KeyG") openAccuseModal();
    else if (code === "KeyH") giveHint();
  });

  window.addEventListener("keyup", (e) => { keys[e.code] = false; });

  canvas.addEventListener("mousedown", (e) => {
    if (state.mode !== "playing") return;
    audio.init();
    audio.startAmbient();
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
      try { canvas.requestPointerLock(); } catch (_) {}
    }
  });
  window.addEventListener("mouseup", () => { isDragging = false; });
  window.addEventListener("mousemove", (e) => {
    if (state.mode !== "playing") return;
    const sens = 0.0028 * state.settings.sensitivity;
    if (document.pointerLockElement === canvas) {
      camYaw -= e.movementX * sens;
      camPitch = THREE.MathUtils.clamp(camPitch + e.movementY * sens, 0.14, 1.05);
    } else if (isDragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX; lastMouseY = e.clientY;
      camYaw -= dx * sens * 1.4;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * sens * 1.4, 0.14, 1.05);
    }
  });

  let camTouchId = null;
  let camTouchX = 0;
  let camTouchY = 0;
  canvas.addEventListener("touchstart", (e) => {
    if (state.mode !== "playing") return;
    audio.init();
    audio.startAmbient();
    if (e.changedTouches.length > 0 && camTouchId === null) {
      const t = e.changedTouches[0];
      camTouchId = t.identifier;
      camTouchX = t.clientX;
      camTouchY = t.clientY;
    }
  }, { passive: true });
  canvas.addEventListener("touchmove", (e) => {
    if (state.mode !== "playing" || camTouchId === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === camTouchId) {
        const sens = 0.0045 * state.settings.sensitivity;
        camYaw -= (t.clientX - camTouchX) * sens;
        camPitch = THREE.MathUtils.clamp(camPitch + (t.clientY - camTouchY) * sens, 0.14, 1.05);
        camTouchX = t.clientX; camTouchY = t.clientY;
      }
    }
  }, { passive: true });
  canvas.addEventListener("touchend", (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === camTouchId) camTouchId = null;
    }
  });

  function initMobileControls() {
    const joyBase = document.getElementById("joy-base");
    const joyKnob = document.getElementById("joy-knob");
    let joyTouchId = null;
    const maxR = 40;

    joyBase.addEventListener("touchstart", (e) => {
      e.preventDefault();
      if (e.changedTouches.length > 0) joyTouchId = e.changedTouches[0].identifier;
    }, { passive: false });

    joyBase.addEventListener("touchmove", (e) => {
      e.preventDefault();
      const rect = joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === joyTouchId) {
          let dx = t.clientX - cx;
          let dy = t.clientY - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
          joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
          mobileJoy.x = dx / maxR;
          mobileJoy.y = -dy / maxR;
        }
      }
    }, { passive: false });

    const resetJoy = () => {
      joyTouchId = null;
      mobileJoy.x = 0;
      mobileJoy.y = 0;
      joyKnob.style.transform = "translate(0px, 0px)";
    };
    joyBase.addEventListener("touchend", resetJoy);
    joyBase.addEventListener("touchcancel", resetJoy);

    document.getElementById("m-btn-interact").addEventListener("click", () => {
      if (activePromptAction) activePromptAction();
    });
    document.getElementById("m-btn-torch").addEventListener("click", toggleFlashlight);
    document.getElementById("m-btn-uv").addEventListener("click", toggleUVMode);
    document.getElementById("m-btn-run").addEventListener("click", () => {
      mobileJoy.running = !mobileJoy.running;
      document.getElementById("m-btn-run").classList.toggle("active", mobileJoy.running);
    });
    document.getElementById("m-btn-hide-touch").addEventListener("click", () => {
      state.settings.touchMode = "off";
      syncSettingsUI();
      writeSave();
      showToast("Touch controls hidden. Re-enable anytime in Settings.", "cyan");
    });
  }

  function updateMobileVisibility() {
    const isCoarseMobile = window.matchMedia && window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 1024;
    let show = false;
    if (state.settings.touchMode === "on") show = true;
    else if (state.settings.touchMode === "auto") show = isCoarseMobile;
    document.getElementById("mobile-controls").classList.toggle("visible", show);
  }

  function releasePointerLock() {
    if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  }

  function collidesAt(x, z, radius = 0.34) {
    if (x - radius < -ROOM_HALF_W + 0.18 || x + radius > ROOM_HALF_W - 0.18) return true;
    if (z - radius < -ROOM_HALF_D + 0.18 || z + radius > ROOM_HALF_D - 0.18) return true;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (x + radius > c.minX && x - radius < c.maxX && z + radius > c.minZ && z - radius < c.maxZ) return true;
    }
    return false;
  }

  function lerpAngle(a, b, t) {
    let diff = b - a;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    return a + diff * t;
  }

  function updatePlayerAndCamera(dt) {
    Object.values(containers).forEach((c) => {
      const target = c.open ? 1 : 0;
      c.anim += (target - c.anim) * Math.min(1, dt * 8);
      c.mesh.position.lerpVectors(c.closedPos, c.closedPos.clone().add(c.openOffset), c.anim);
    });

    if (state.mode !== "playing") return;

    const kFwd = (keys["KeyW"] || keys["ArrowUp"] ? 1 : 0) - (keys["KeyS"] || keys["ArrowDown"] ? 1 : 0);
    const kSide = (keys["KeyD"] || keys["ArrowRight"] ? 1 : 0) - (keys["KeyA"] || keys["ArrowLeft"] ? 1 : 0);
    const fwdInput = THREE.MathUtils.clamp(kFwd + mobileJoy.y, -1, 1);
    const sideInput = THREE.MathUtils.clamp(kSide + mobileJoy.x, -1, 1);
    const isRunning = !!(keys["ShiftLeft"] || keys["ShiftRight"] || mobileJoy.running);

    const forwardX = -Math.sin(camYaw);
    const forwardZ = -Math.cos(camYaw);
    const rightX = Math.cos(camYaw);
    const rightZ = -Math.sin(camYaw);

    let moveX = forwardX * fwdInput + rightX * sideInput;
    let moveZ = forwardZ * fwdInput + rightZ * sideInput;
    const len = Math.hypot(moveX, moveZ);
    const moving = len > 0.08;

    if (moving) {
      moveX /= len; moveZ /= len;
      const speed = isRunning ? 4.4 : 2.55;
      const nextX = playerGroup.position.x + moveX * speed * dt;
      const nextZ = playerGroup.position.z + moveZ * speed * dt;
      if (!collidesAt(nextX, playerGroup.position.z)) playerGroup.position.x = nextX;
      if (!collidesAt(playerGroup.position.x, nextZ)) playerGroup.position.z = nextZ;

      const targetYaw = Math.atan2(moveX, moveZ);
      playerGroup.rotation.y = lerpAngle(playerGroup.rotation.y, targetYaw, Math.min(1, dt * 11));

      const freq = isRunning ? 13 : 8;
      const amp = isRunning ? 0.68 : 0.42;
      animTime += dt * freq;
      const swing = Math.sin(animTime) * amp;
      leftLeg.rotation.x = swing; rightLeg.rotation.x = -swing;
      leftArm.rotation.x = -swing * 0.7;
      rightArm.rotation.x = state.flashlightOn ? -0.55 + swing * 0.18 : swing * 0.7;
      torso.position.y = 0.92 + Math.abs(Math.cos(animTime)) * (isRunning ? 0.045 : 0.025);
      torso.rotation.x = isRunning ? 0.12 : 0.03;

      stepTimer += dt;
      if (stepTimer >= (isRunning ? 0.31 : 0.48)) { stepTimer = 0; audio.playFootstep(isRunning); }
    } else {
      animTime += dt * 2.2;
      leftLeg.rotation.x *= 0.85; rightLeg.rotation.x *= 0.85; leftArm.rotation.x *= 0.85;
      rightArm.rotation.x += ((state.flashlightOn ? -0.58 : 0) - rightArm.rotation.x) * 0.15;
      torso.position.y = 0.92 + Math.sin(animTime) * 0.012;
      torso.rotation.x *= 0.85;
      stepTimer = 0.25;
    }

    const camDist = 3.1;
    const lookAtTarget = new THREE.Vector3(playerGroup.position.x, playerGroup.position.y + 1.38, playerGroup.position.z);
    const desiredCamPos = new THREE.Vector3(
      lookAtTarget.x + camDist * Math.sin(camYaw) * Math.cos(camPitch),
      lookAtTarget.y + camDist * Math.sin(camPitch),
      lookAtTarget.z + camDist * Math.cos(camYaw) * Math.cos(camPitch)
    );
    desiredCamPos.x = THREE.MathUtils.clamp(desiredCamPos.x, -ROOM_HALF_W + 0.35, ROOM_HALF_W - 0.35);
    desiredCamPos.z = THREE.MathUtils.clamp(desiredCamPos.z, -ROOM_HALF_D + 0.35, ROOM_HALF_D - 0.35);
    desiredCamPos.y = Math.max(0.55, desiredCamPos.y);

    camera.position.lerp(desiredCamPos, Math.min(1, dt * 10));
    camera.lookAt(lookAtTarget);

    updateNearestInteraction();
  }

  function updateNearestInteraction() {
    const promptEl = document.getElementById("interaction-prompt");
    const promptKey = document.getElementById("prompt-key");
    const promptText = document.getElementById("prompt-text");
    const mInteract = document.getElementById("m-btn-interact");
    const pPos = playerGroup.position;

    let bestDist = 2.35;
    let bestText = "";
    let bestKey = "E";
    let bestAction = null;

    clueMarkers.forEach((m) => {
      if (m.collected || !m.group.visible) return;
      const d = Math.hypot(pPos.x - m.group.position.x, pPos.z - m.group.position.z);
      m.ring.visible = d < 3.8 || state.uvMode;
      if (d < bestDist) {
        bestDist = d; bestKey = "E"; bestText = `Investigate: ${m.clue.name}`;
        bestAction = () => triggerClueDiscovery(m);
      }
    });

    Object.values(containers).forEach((c) => {
      if (c.open) return;
      const d = Math.hypot(pPos.x - c.interactPos.x, pPos.z - c.interactPos.z);
      if (d < bestDist) {
        bestDist = d;
        const currentCase = getCurrentCase();
        const keyClue = currentCase.clues.find((cl) => cl.containerId === c.id && cl.requiresClue);
        if (c.lockedByClue && keyClue && !state.collectedIds.has(keyClue.requiresClue)) {
          bestKey = "🔒"; bestText = `${c.label} Locked (Requires Key)`;
          bestAction = () => showToast(`Locked! Search ${c.keyHint || "the scene"} for the key first.`, "amber");
        } else {
          bestKey = "E"; bestText = `Open ${c.label}`;
          bestAction = () => openContainer(c);
        }
      }
    });

    npcList.forEach((n) => {
      const d = Math.hypot(pPos.x - n.mesh.root.position.x, pPos.z - n.mesh.root.position.z);
      if (d < bestDist) {
        bestDist = d; bestKey = "E"; bestText = `Question Suspect: ${n.suspect.name}`;
        bestAction = () => openInterrogation(n.suspect);
      }
    });

    activePromptAction = bestAction;
    if (bestAction) {
      promptKey.textContent = bestKey;
      promptText.textContent = bestText;
      promptEl.classList.add("visible");
      mInteract.textContent = bestText;
    } else {
      promptEl.classList.remove("visible");
      mInteract.textContent = "E • Investigate / Talk";
    }
  }

  function openContainer(container) {
    container.open = true;
    state.unlockedContainers.add(container.id);
    audio.playDrawer();
    showToast(`${container.label} opened!`, "green");
    clueMarkers.forEach((m) => { if (m.clue.containerId === container.id) m.group.visible = true; });
    updateHUD();
  }

  // -----------------------------------------------------------------------
  // 8. LIVE 3D SUSPECT INTERROGATION SYSTEM
  // -----------------------------------------------------------------------
  function openInterrogation(suspect) {
    state.activeSuspectObj = suspect;
    state.mode = "modal";
    state.interrogatedSuspects.add(suspect.id);
    state.reviewedSuspects.add(suspect.id);
    releasePointerLock();
    audio.playClick();

    const av = document.getElementById("int-avatar");
    av.textContent = suspect.initials;
    av.style.background = `${suspect.color}22`;
    av.style.color = suspect.color;
    av.style.borderColor = `${suspect.color}88`;

    document.getElementById("int-name").textContent = suspect.name;
    document.getElementById("int-role").textContent = suspect.role;

    const moodEl = document.getElementById("int-mood");
    const caught = state.confrontedSuspects.has(suspect.id);
    moodEl.textContent = caught ? "Composure: Rattled!" : "Composure: Guarded";
    moodEl.className = `status-pill ${caught ? "uv-on" : ""}`;

    const dlg = document.getElementById("int-dialogue");
    dlg.className = "int-dialogue-box";
    dlg.textContent = `"Detective... Ask whatever you need, then let me leave. I have nothing to hide."`;

    const list = document.getElementById("int-confront-list");
    list.innerHTML = "";
    const collected = getCurrentCase().clues.filter((c) => state.collectedIds.has(c.id));
    if (collected.length === 0) {
      list.innerHTML = `<span style="color:#94a3b8;font-size:0.84rem;">Collect evidence around the crime scene first to confront ${suspect.name}!</span>`;
    } else {
      collected.forEach((clue) => {
        const btn = document.createElement("button");
        btn.className = "confront-chip";
        btn.textContent = `Show ${clue.num}: ${clue.name}`;
        btn.addEventListener("click", () => confrontSuspectWithClue(suspect, clue));
        list.appendChild(btn);
      });
    }

    updateHUD();
    openModal("interrogation-modal");
  }

  function confrontSuspectWithClue(suspect, clue) {
    const dlg = document.getElementById("int-dialogue");
    const moodEl = document.getElementById("int-mood");
    const currentCase = getCurrentCase();

    if (suspect.linkedClues.includes(clue.id)) {
      if (suspect.id === currentCase.culpritId) {
        dlg.className = "int-dialogue-box caught";
        dlg.textContent = `"W-where did you find ${clue.name}?! Listen, that doesn't prove anything—someone must have planted it! Stop looking at me like that!"`;
        moodEl.textContent = "Composure: CAUGHT LYING!";
        audio.playDeduction(true);
        if (!state.confrontedSuspects.has(suspect.id)) {
          state.confrontedSuspects.add(suspect.id);
          state.score += 120;
          showToast(`Contradiction exposed against ${suspect.name}! (+120 PTS)`, "green");
          updateHUD();
        }
      } else {
        dlg.className = "int-dialogue-box verified";
        dlg.textContent = `"Look closely at ${clue.name}, Detective! That actually clears me—${clue.detail}"`;
        audio.playClick();
        if (!state.confrontedSuspects.has(suspect.id)) {
          state.confrontedSuspects.add(suspect.id);
          state.score += 60;
          showToast(`Alibi cross-checked with ${suspect.name} (+60 PTS)`, "cyan");
          updateHUD();
        }
      }
    } else {
      dlg.className = "int-dialogue-box";
      dlg.textContent = `"${clue.name}? I have no connection to that item, Detective. You're barking up the wrong tree."`;
      audio.playDeduction(false);
    }
  }

  document.getElementById("int-btn-alibi").addEventListener("click", () => {
    if (!state.activeSuspectObj) return;
    audio.playClick();
    const dlg = document.getElementById("int-dialogue");
    dlg.className = "int-dialogue-box";
    dlg.textContent = state.activeSuspectObj.statement;
  });

  document.getElementById("int-btn-motive").addEventListener("click", () => {
    if (!state.activeSuspectObj) return;
    audio.playClick();
    const s = state.activeSuspectObj;
    const dlg = document.getElementById("int-dialogue");
    dlg.className = "int-dialogue-box";
    dlg.textContent = `"My connection? ${s.relationship} Look, I know people whisper about '${s.motive}', but that doesn't make me guilty!"`;
  });

  // -----------------------------------------------------------------------
  // 9. EVIDENCE DISCOVERY, INVENTORY & 3D INSPECTOR
  // -----------------------------------------------------------------------
  function triggerClueDiscovery(marker) {
    state.pendingDiscoveryClue = marker;
    state.mode = "modal";
    releasePointerLock();
    audio.playDiscovery();
    const c = marker.clue;
    document.getElementById("discovery-ev-num").textContent = c.num;
    document.getElementById("discovery-ev-loc").textContent = c.location;
    document.getElementById("discovery-ev-name").textContent = c.name;
    document.getElementById("discovery-ev-desc").textContent = c.shortDesc;
    document.getElementById("discovery-ev-detail").textContent = c.detail;
    openModal("discovery-modal");
  }

  document.getElementById("btn-collect-evidence").addEventListener("click", () => {
    const marker = state.pendingDiscoveryClue;
    if (!marker) return;
    marker.collected = true;
    marker.group.visible = false;
    state.collectedIds.add(marker.clue.id);
    state.score += marker.clue.containerId ? 200 : 150;
    state.pendingDiscoveryClue = null;
    closeAllModals();
    state.mode = "playing";
    audio.playClick();
    showToast(`Logged ${marker.clue.name} (+${marker.clue.containerId ? 200 : 150} PTS)`, "green");
    updateHUD();
  });

  let inspector = { initialized: false, renderer: null, scene: null, camera: null, meshGroup: null, dragging: false, lastX: 0, lastY: 0, zoom: 0.65 };

  function initInspector3D() {
    if (inspector.initialized) return;
    const iCanvas = document.getElementById("inspector-canvas");
    inspector.renderer = new THREE.WebGLRenderer({ canvas: iCanvas, antialias: true, alpha: true });
    inspector.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    inspector.renderer.setSize(iCanvas.clientWidth || 380, 230, false);

    inspector.scene = new THREE.Scene();
    inspector.camera = new THREE.PerspectiveCamera(45, (iCanvas.clientWidth || 380) / 230, 0.05, 10);
    inspector.camera.position.set(0, 0.25, inspector.zoom);
    inspector.camera.lookAt(0, 0, 0);

    inspector.scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.1); keyLight.position.set(1.5, 2, 2);
    const rimLight = new THREE.DirectionalLight(0xf59e0b, 0.65); rimLight.position.set(-1.5, -1, -1);
    inspector.scene.add(keyLight, rimLight);

    iCanvas.addEventListener("mousedown", (e) => { inspector.dragging = true; inspector.lastX = e.clientX; inspector.lastY = e.clientY; });
    window.addEventListener("mouseup", () => (inspector.dragging = false));
    window.addEventListener("mousemove", (e) => {
      if (!inspector.dragging || !inspector.meshGroup) return;
      inspector.meshGroup.rotation.y += (e.clientX - inspector.lastX) * 0.015;
      inspector.meshGroup.rotation.x += (e.clientY - inspector.lastY) * 0.015;
      inspector.lastX = e.clientX; inspector.lastY = e.clientY;
    });
    iCanvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      inspector.zoom = THREE.MathUtils.clamp(inspector.zoom + e.deltaY * 0.0008, 0.32, 1.25);
      inspector.camera.position.z = inspector.zoom;
    }, { passive: false });
    inspector.initialized = true;
  }

  function showEvidenceInInspector(clue) {
    initInspector3D();
    state.activeInspectorId = clue.id;
    document.getElementById("inspector-empty").classList.add("hidden");
    document.getElementById("inspector-active").classList.remove("hidden");

    if (inspector.meshGroup) inspector.scene.remove(inspector.meshGroup);
    inspector.meshGroup = createEvidenceModel(clue.modelType);
    inspector.meshGroup.scale.setScalar(1.35);
    inspector.meshGroup.rotation.set(0.35, 0.4, 0);
    inspector.scene.add(inspector.meshGroup);

    inspector.zoom = 0.62; inspector.camera.position.z = inspector.zoom;
    document.getElementById("inspector-title").textContent = `${clue.num}: ${clue.name}`;
    document.getElementById("inspector-meta").textContent = `Found at: ${clue.location}`;
    document.getElementById("inspector-desc").textContent = clue.detail;

    const btnAnalyze = document.getElementById("btn-mark-analyzed");
    const already = state.analyzedIds.has(clue.id);
    btnAnalyze.disabled = already;
    btnAnalyze.textContent = already ? "✓ Forensically Analyzed" : "Mark Forensically Analyzed (+50 PTS)";
  }

  function openInventoryModal() {
    state.mode = "modal"; releasePointerLock(); audio.playClick();
    renderInventoryGrid(); openModal("inventory-modal");
  }

  function renderInventoryGrid() {
    const grid = document.getElementById("inventory-grid"); grid.innerHTML = "";
    getCurrentCase().clues.forEach((clue) => {
      const collected = state.collectedIds.has(clue.id);
      const analyzed = state.analyzedIds.has(clue.id);
      const card = document.createElement("div");
      card.className = `evidence-card ${collected ? "" : "locked"} ${state.activeInspectorId === clue.id ? "selected" : ""}`;
      card.innerHTML = `
        <div class="ev-card-top"><span class="ev-num">${clue.num}</span><span class="ev-status ${analyzed ? "analyzed" : ""}">${!collected ? "UNDISCOVERED" : analyzed ? "ANALYZED" : "COLLECTED"}</span></div>
        <h4>${collected ? clue.name : "??? Hidden Evidence"}</h4>
        <p>${collected ? clue.shortDesc : `Search: ${clue.location}`}</p>
      `;
      if (collected) card.addEventListener("click", () => { audio.playClick(); showEvidenceInInspector(clue); renderInventoryGrid(); });
      grid.appendChild(card);
    });
  }

  document.getElementById("inspector-zoom-in").addEventListener("click", () => { if (inspector.initialized) { inspector.zoom = Math.max(0.32, inspector.zoom - 0.1); inspector.camera.position.z = inspector.zoom; } });
  document.getElementById("inspector-zoom-out").addEventListener("click", () => { if (inspector.initialized) { inspector.zoom = Math.min(1.25, inspector.zoom + 0.1); inspector.camera.position.z = inspector.zoom; } });
  document.getElementById("inspector-reset").addEventListener("click", () => { if (inspector.initialized && inspector.meshGroup) { inspector.zoom = 0.62; inspector.camera.position.z = inspector.zoom; inspector.meshGroup.rotation.set(0.35, 0.4, 0); } });
  document.getElementById("btn-mark-analyzed").addEventListener("click", () => {
    if (!state.activeInspectorId || state.analyzedIds.has(state.activeInspectorId)) return;
    state.analyzedIds.add(state.activeInspectorId); state.score += 50; audio.playDeduction(true);
    showToast("Forensic analysis complete (+50 PTS)", "green");
    const clue = getCurrentCase().clues.find((c) => c.id === state.activeInspectorId);
    if (clue) showEvidenceInInspector(clue);
    renderInventoryGrid(); updateHUD();
  });

  // -----------------------------------------------------------------------
  // 10. SUSPECT PROFILES, EVIDENCE BOARD & ACCUSATION
  // -----------------------------------------------------------------------
  function openSuspectsModal() {
    state.mode = "modal"; releasePointerLock(); audio.playClick();
    const grid = document.getElementById("suspects-grid"); grid.innerHTML = "";
    getCurrentCase().suspects.forEach((s) => {
      state.reviewedSuspects.add(s.id);
      const matchingCollected = s.linkedClues.filter((id) => state.collectedIds.has(id)).length;
      const card = document.createElement("div"); card.className = "suspect-card";
      card.innerHTML = `
        <div class="suspect-header">
          <div class="suspect-avatar" style="background:${s.color}22;color:${s.color};border-color:${s.color}88">${s.initials}</div>
          <div><h3>${s.name}</h3><div class="suspect-role">${s.role}</div></div>
        </div>
        <div class="suspect-field"><strong>Background:</strong> ${s.background}</div>
        <div class="suspect-field"><strong>Relationship:</strong> ${s.relationship}</div>
        <div class="suspect-field"><strong>Possible Motive:</strong> ${s.motive}</div>
        <div class="suspect-statement">${s.statement}</div>
        <div class="suspect-clues-tag">${matchingCollected > 0 ? `🔍 ${matchingCollected} collected clue(s) reference this dossier` : "No direct clues linked yet"}</div>
      `;
      grid.appendChild(card);
    });
    updateHUD(); openModal("suspects-modal");
  }

  function openBoardModal() {
    state.mode = "modal"; releasePointerLock(); audio.playClick();
    state.selectedBoardNode = null; renderEvidenceBoard(); openModal("board-modal");
  }

  function renderEvidenceBoard() {
    const currentCase = getCurrentCase();
    const nodesLayer = document.getElementById("board-nodes-layer");
    const svg = document.getElementById("board-svg-lines");
    nodesLayer.innerHTML = ""; svg.innerHTML = "";
    const nodePositions = {};

    currentCase.clues.forEach((c) => {
      const unlocked = state.collectedIds.has(c.id);
      nodePositions[c.id] = { x: c.boardPos.x + 79, y: c.boardPos.y + 34 };
      const el = document.createElement("div");
      el.className = `board-node ${unlocked ? "" : "locked-node"} ${state.selectedBoardNode === c.id ? "selected" : ""}`;
      el.style.left = `${c.boardPos.x}px`; el.style.top = `${c.boardPos.y}px`;
      el.innerHTML = `<div class="board-pin"></div><div class="board-node-type">${c.num}</div><div class="board-node-title">${unlocked ? c.name : "Locked Clue"}</div>`;
      if (unlocked) el.addEventListener("click", () => handleBoardNodeClick(c.id));
      nodesLayer.appendChild(el);
    });

    currentCase.suspects.forEach((s, idx) => {
      const bx = 140 + idx * 270; const by = 335;
      nodePositions[s.id] = { x: bx + 79, y: by + 34 };
      const el = document.createElement("div");
      el.className = `board-node suspect-node ${state.selectedBoardNode === s.id ? "selected" : ""}`;
      el.style.left = `${bx}px`; el.style.top = `${by}px`;
      el.innerHTML = `<div class="board-pin"></div><div class="board-node-type">SUSPECT</div><div class="board-node-title">${s.name}</div>`;
      el.addEventListener("click", () => handleBoardNodeClick(s.id));
      nodesLayer.appendChild(el);
    });

    state.boardConnections.forEach((conn, idx) => {
      const p1 = nodePositions[conn.from]; const p2 = nodePositions[conn.to];
      if (!p1 || !p2) return;
      const midX = (p1.x + p2.x) / 2; const midY = (p1.y + p2.y) / 2 + 24;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", conn.valid ? "#10b981" : "#ef4444");
      path.setAttribute("stroke-width", "3");
      path.setAttribute("stroke-dasharray", conn.valid ? "none" : "6 4");
      path.addEventListener("click", () => { state.boardConnections.splice(idx, 1); audio.playClick(); renderEvidenceBoard(); updateHUD(); });
      svg.appendChild(path);
    });

    document.getElementById("board-connections-count").textContent = `Confirmed Deductions: ${state.boardConnections.filter((c) => c.valid).length}`;
  }

  function handleBoardNodeClick(nodeId) {
    if (!state.selectedBoardNode) { state.selectedBoardNode = nodeId; audio.playClick(); renderEvidenceBoard(); return; }
    if (state.selectedBoardNode === nodeId) { state.selectedBoardNode = null; renderEvidenceBoard(); return; }
    const a = state.selectedBoardNode; const b = nodeId; state.selectedBoardNode = null;
    if (state.boardConnections.some((c) => (c.from === a && c.to === b) || (c.from === b && c.to === a))) { renderEvidenceBoard(); return; }
    const valid = getCurrentCase().validDeductions.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    state.boardConnections.push({ from: a, to: b, valid });
    audio.playDeduction(valid);
    if (valid) { state.score += 100; showToast("Logical Deduction Confirmed! (+100 PTS)", "green"); }
    else showToast("Weak connection — check forensic details closely.", "amber");
    renderEvidenceBoard(); updateHUD();
  }

  document.getElementById("btn-clear-board").addEventListener("click", () => { state.boardConnections = []; state.selectedBoardNode = null; audio.playClick(); renderEvidenceBoard(); updateHUD(); });

  function getAccusationRequirements() {
    const c = getCurrentCase();
    const validDeductions = state.boardConnections.filter((x) => x.valid).length;
    return {
      ready: state.collectedIds.size >= 5 && state.analyzedIds.size >= 1 &&
        state.confrontedSuspects.size >= 1 && validDeductions >= 2,
      validDeductions
    };
  }

  function openAccuseModal() {
    state.mode = "modal"; releasePointerLock(); audio.playClick(); state.selectedAccuseId = null;
    const currentCase = getCurrentCase();
    const req = getAccusationRequirements();
    document.getElementById("accuse-warning").textContent = req.ready
      ? `Investigation requirements met: ${state.collectedIds.size} clues, ${state.analyzedIds.size} analyzed, ${state.confrontedSuspects.size} confrontation(s), ${req.validDeductions} confirmed deductions.`
      : `Complete the investigation first: collect 5 clues (now ${state.collectedIds.size}), analyze 1 clue (now ${state.analyzedIds.size}), confront 1 suspect (now ${state.confrontedSuspects.size}), and confirm 2 board deductions (now ${req.validDeductions}).`;

    const grid = document.getElementById("accuse-suspects-grid"); grid.innerHTML = "";
    const confirmBtn = document.getElementById("btn-confirm-accuse"); confirmBtn.disabled = true;

    currentCase.suspects.forEach((s) => {
      const card = document.createElement("div"); card.className = "accuse-card";
      card.innerHTML = `
        <div class="suspect-header"><div class="suspect-avatar" style="background:${s.color}22;color:${s.color};border-color:${s.color}88">${s.initials}</div><div><h3>${s.name}</h3><div class="suspect-role">${s.role}</div></div></div>
        <p style="font-size:0.82rem;color:#94a3b8;margin:10px 0 0">${s.motive}</p>
      `;
      card.addEventListener("click", () => {
        audio.playClick(); state.selectedAccuseId = s.id;
        document.querySelectorAll(".accuse-card").forEach((el) => el.classList.remove("selected"));
        card.classList.add("selected");
        confirmBtn.disabled = !getAccusationRequirements().ready;
      });
      grid.appendChild(card);
    });
    openModal("accuse-modal");
  }

  document.getElementById("btn-confirm-accuse").addEventListener("click", () => {
    if (!state.selectedAccuseId) return;
    if (!getAccusationRequirements().ready) {
      showToast("You need stronger forensic evidence before making an accusation.", "amber");
      return;
    }
    const currentCase = getCurrentCase();
    const won = state.selectedAccuseId === currentCase.culpritId;
    const validDeductions = state.boardConnections.filter((c) => c.valid).length;

    if (won) {
      state.score += 500;
      if (state.collectedIds.size === currentCase.clues.length) state.score += 200;
      state.savedSolvedCases[currentCase.id] = { bestScore: Math.max(state.score, state.savedSolvedCases[currentCase.id]?.bestScore || 0) };
      writeSave();
    }

    audio.playVerdict(won);
    state.mode = "complete";

    const gradeEl = document.getElementById("completion-grade");
    let grade = "C";
    if (!won) grade = "F";
    else if (state.score >= 1700 && state.hintsUsed <= 1) grade = "S";
    else if (state.score >= 1250) grade = "A";
    else if (state.score >= 850) grade = "B";

    gradeEl.textContent = grade;
    gradeEl.className = `grade-badge ${won ? "" : "fail"}`;
    document.getElementById("completion-status-badge").textContent = won ? "CASE SOLVED" : "WRONG ACCUSATION";
    document.getElementById("completion-title").textContent = won ? "Justice Served — Culprit Arrested" : "Suspect Cleared — True Culprit Escaped";
    const accused = currentCase.suspects.find((s) => s.id === state.selectedAccuseId);
    document.getElementById("completion-subtitle").textContent = won ? `You successfully exposed ${accused.name} using forensic evidence.` : `${accused.name} had a verified alibi or insufficient evidence.`;
    document.getElementById("stat-score").textContent = state.score;
    document.getElementById("stat-clues").textContent = `${state.collectedIds.size}/${currentCase.clues.length}`;
    document.getElementById("stat-time").textContent = formatTime(state.elapsedSeconds);
    document.getElementById("stat-deductions").textContent = validDeductions;
    document.getElementById("completion-explanation").textContent = currentCase.truthExplanation;
    document.getElementById("btn-next-case").style.display = state.currentCaseIdx < CASES.length - 1 ? "inline-block" : "none";
    openModal("completion-modal");
  });

  // -----------------------------------------------------------------------
  // 11. HUD, UV SCAN, HINTS, SETTINGS & NAVIGATION
  // -----------------------------------------------------------------------
  function formatTime(secs) {
    return `${Math.floor(secs / 60).toString().padStart(2, "0")}:${Math.floor(secs % 60).toString().padStart(2, "0")}`;
  }

  function showToast(message, variant = "cyan") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${variant === "amber" ? "toast-amber" : variant === "green" ? "toast-green" : ""}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3100);
  }

  function toggleFlashlight() {
    state.flashlightOn = !state.flashlightOn;
    flashlight.visible = state.flashlightOn;
    beamCone.visible = state.flashlightOn;
    audio.playFlashlight();
    const badge = document.getElementById("hud-flashlight-badge");
    badge.textContent = state.flashlightOn ? "🔦 Torch: ON" : "🔦 Torch: OFF";
    badge.classList.toggle("active", state.flashlightOn);
  }

  function toggleUVMode() {
    state.uvMode = !state.uvMode;
    uvGroup.visible = state.uvMode;
    document.body.classList.toggle("uv-mode", state.uvMode);
    flashlight.color.setHex(state.uvMode ? 0xd946ef : 0xfffbeb);
    beamCone.material.color.setHex(state.uvMode ? 0xd946ef : 0xfef3c7);
    audio.playUV();
    const badge = document.getElementById("hud-uv-badge");
    badge.textContent = state.uvMode ? "🟣 UV: ON" : "🟣 UV: OFF";
    badge.classList.toggle("uv-on", state.uvMode);
    document.getElementById("m-btn-uv").classList.toggle("active", state.uvMode);
    if (state.uvMode) showToast("UV Forensic Mode ON — Follow glowing footprints!", "cyan");
  }

  function giveHint() {
    const currentCase = getCurrentCase();
    const uncollected = currentCase.clues.filter((c) => !state.collectedIds.has(c.id));
    state.hintsUsed++;
    audio.playClick();
    if (uncollected.length > 0) {
      const nextClue = uncollected[0];
      if (nextClue.requiresClue && !state.collectedIds.has(nextClue.requiresClue)) {
        const keyClue = currentCase.clues.find((c) => c.id === nextClue.requiresClue);
        showToast(`Hint: Check "${keyClue.location}" first to unlock "${nextClue.location}".`, "amber");
      } else showToast(`Hint: Search near "${nextClue.location}" for ${nextClue.num}.`, "amber");
    } else if (state.confrontedSuspects.size < 1) {
      showToast("Hint: Walk to a 3D Suspect in the scene and press [E] to Confront them with evidence!", "amber");
    } else if (state.boardConnections.filter((c) => c.valid).length < 2) {
      showToast("Hint: Open the Evidence Board [B] and connect clues to suspects!", "amber");
    } else showToast("Hint: You have enough proof—press [G] to Accuse the Suspect!", "green");
  }

  function updateHUD() {
    const currentCase = getCurrentCase();
    const totalClues = currentCase.clues.length;
    const found = state.collectedIds.size;
    const validDed = state.boardConnections.filter((c) => c.valid).length;

    document.getElementById("hud-case-name").textContent = currentCase.shortTitle;
    document.getElementById("hud-timer").textContent = formatTime(state.elapsedSeconds);
    document.getElementById("hud-evidence-count").textContent = `${found} / ${totalClues}`;
    document.getElementById("hud-score").textContent = state.score;

    const objDone = [
      state.elapsedSeconds > 4,
      state.interrogatedSuspects.size >= 1 || state.unlockedContainers.size >= 1,
      found >= 5,
      state.analyzedIds.size >= 1,
      state.confrontedSuspects.size >= 1,
      validDed >= 2,
      state.mode === "complete"
    ];

    const pct = Math.round((objDone.filter(Boolean).length / objDone.length) * 100);
    document.getElementById("hud-progress-fill").style.width = `${pct}%`;
    document.getElementById("hud-progress-pct").textContent = `${pct}%`;
    writeSave();

    const list = document.getElementById("hud-objectives-list");
    list.innerHTML = "";
    currentCase.objectives.forEach((txt, i) => {
      const li = document.createElement("li");
      li.className = objDone[i] ? "done" : "";
      li.textContent = `${objDone[i] ? "✓" : "○"} ${txt}`;
      list.appendChild(li);
    });
  }

  function openModal(id) {
    document.querySelectorAll(".modal-overlay").forEach((m) => m.classList.remove("active"));
    document.getElementById(id).classList.add("active");
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-overlay").forEach((m) => m.classList.remove("active"));
  }

  function showBriefing(caseIdx) {
    state.currentCaseIdx = caseIdx;
    const c = getCurrentCase();
    state.mode = "briefing";
    document.getElementById("main-menu").classList.remove("active");
    document.getElementById("hud").classList.remove("active");

    document.getElementById("briefing-case-badge").textContent = c.number;
    document.getElementById("briefing-title").textContent = c.title;
    document.getElementById("briefing-desc").textContent = c.briefing;

    const ol = document.getElementById("briefing-objectives");
    ol.innerHTML = "";
    c.objectives.forEach((obj) => {
      const li = document.createElement("li");
      li.textContent = obj;
      ol.appendChild(li);
    });
    populateCaseClues();
    openModal("briefing-modal");
  }

  function startCaseGameplay() {
    closeAllModals();
    state.score = 0;
    state.elapsedSeconds = 0;
    state.hintsUsed = 0;
    state.collectedIds.clear();
    state.analyzedIds.clear();
    state.reviewedSuspects.clear();
    state.interrogatedSuspects.clear();
    state.confrontedSuspects.clear();
    state.unlockedContainers.clear();
    state.boardConnections = [];
    state.selectedBoardNode = null;
    state.activeInspectorId = null;
    state.flashlightOn = true;
    state.uvMode = false;
    document.body.classList.remove("uv-mode");
    flashlight.visible = true;
    beamCone.visible = true;
    flashlight.color.setHex(0xfffbeb);
    beamCone.material.color.setHex(0xfef3c7);

    playerGroup.position.set(0.5, 0, 3.8);
    playerGroup.rotation.y = Math.PI;
    camYaw = 0;
    camPitch = 0.42;

    populateCaseClues();
    state.mode = "playing";
    document.getElementById("hud").classList.add("active");
    document.getElementById("hud-flashlight-badge").textContent = "🔦 Torch: ON";
    document.getElementById("hud-flashlight-badge").classList.add("active");
    document.getElementById("hud-uv-badge").textContent = "🟣 UV: OFF";
    document.getElementById("hud-uv-badge").classList.remove("uv-on");
    updateMobileVisibility();
    audio.init();
    audio.startAmbient();
    updateHUD();
    showToast(`Entered: ${getCurrentCase().title}`, "cyan");
  }

  function returnToMainMenu() {
    releasePointerLock();
    closeAllModals();
    document.getElementById("hud").classList.remove("active");
    document.getElementById("main-menu").classList.add("active");
    state.mode = "menu";
  }

  function handleEscapeKey() {
    if (state.mode === "playing") {
      state.mode = "paused";
      releasePointerLock();
      openModal("pause-modal");
    } else if (state.mode === "paused") {
      closeAllModals();
      state.mode = "playing";
    } else if (state.mode === "modal" && !state.pendingDiscoveryClue) {
      closeAllModals();
      state.mode = "playing";
    }
  }

  function renderCaseSelector() {
    const container = document.getElementById("case-list-container");
    container.innerHTML = "";
    CASES.forEach((c, idx) => {
      const solved = state.savedSolvedCases[c.id];
      const card = document.createElement("div");
      card.className = "case-card";
      card.innerHTML = `
        <div>
          <div class="case-card-top">
            <span class="case-pill">${c.number}</span>
            <span class="case-solved-badge">${solved ? `✓ SOLVED (Best: ${solved.bestScore})` : "UNSOLVED"}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.briefing}</p>
        </div>
        <div>
          <div class="case-meta-line">${c.difficulty} • ${c.clues.length} Clues • 3 Live Suspects</div>
          <button class="btn-primary full-width" style="margin-top:10px">Investigate ${c.number}</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => { audio.playClick(); showBriefing(idx); });
      container.appendChild(card);
    });
  }

  function syncSettingsUI() {
    const s = state.settings;
    document.getElementById("setting-sensitivity").value = s.sensitivity;
    document.getElementById("val-sensitivity").textContent = `${s.sensitivity.toFixed(1)}x`;
    document.getElementById("setting-master-vol").value = s.masterVol;
    document.getElementById("val-master-vol").textContent = `${s.masterVol}%`;
    document.getElementById("setting-sfx-vol").value = s.sfxVol;
    document.getElementById("val-sfx-vol").textContent = `${s.sfxVol}%`;
    document.getElementById("setting-music-vol").value = s.musicVol;
    document.getElementById("val-music-vol").textContent = `${s.musicVol}%`;
    document.getElementById("setting-touch").value = s.touchMode || "auto";
    document.getElementById("setting-quality").value = s.quality;
    document.getElementById("setting-mute").checked = s.muted;

    audio.settings.master = s.masterVol / 100;
    audio.settings.sfx = s.sfxVol / 100;
    audio.settings.music = s.musicVol / 100;
    audio.settings.muted = s.muted;
    audio.applyVolumes();
    document.getElementById("btn-hud-mute").textContent = s.muted ? "🔇" : "🔊";
    renderer.setPixelRatio(s.quality === "high" ? Math.min(window.devicePixelRatio, 1.5) : 1.0);
    updateMobileVisibility();
  }

  function bindUIEvents() {
    document.getElementById("btn-start-investigation").addEventListener("click", () => { audio.init(); audio.playClick(); showBriefing(0); });
    document.getElementById("btn-select-case").addEventListener("click", () => { audio.playClick(); renderCaseSelector(); openModal("case-select-modal"); });
    document.getElementById("btn-how-to-play").addEventListener("click", () => { audio.playClick(); openModal("how-to-play-modal"); });
    document.getElementById("btn-settings").addEventListener("click", () => { audio.playClick(); openModal("settings-modal"); });
    document.getElementById("btn-exit").addEventListener("click", () => { audio.playClick(); openModal("exit-modal"); });

    document.getElementById("btn-close-cases").addEventListener("click", closeAllModals);
    document.getElementById("btn-close-howto").addEventListener("click", () => { closeAllModals(); if (state.mode === "paused") openModal("pause-modal"); });
    document.getElementById("btn-close-settings").addEventListener("click", () => { closeAllModals(); if (state.mode === "paused") openModal("pause-modal"); });
    document.getElementById("btn-close-exit").addEventListener("click", closeAllModals);
    document.getElementById("btn-exit-confirm").addEventListener("click", closeAllModals);

    document.getElementById("btn-back-menu-briefing").addEventListener("click", returnToMainMenu);
    document.getElementById("btn-begin-case").addEventListener("click", () => { audio.playClick(); startCaseGameplay(); });

    document.getElementById("btn-hud-inventory").addEventListener("click", openInventoryModal);
    document.getElementById("btn-hud-suspects").addEventListener("click", openSuspectsModal);
    document.getElementById("btn-hud-board").addEventListener("click", openBoardModal);
    document.getElementById("btn-hud-uv").addEventListener("click", toggleUVMode);
    document.getElementById("btn-hud-flashlight").addEventListener("click", toggleFlashlight);
    document.getElementById("btn-hud-accuse").addEventListener("click", openAccuseModal);
    document.getElementById("btn-hud-hint").addEventListener("click", giveHint);
    document.getElementById("btn-hud-mute").addEventListener("click", () => { state.settings.muted = !state.settings.muted; syncSettingsUI(); writeSave(); });
    document.getElementById("btn-hud-pause").addEventListener("click", () => { state.mode = "paused"; releasePointerLock(); openModal("pause-modal"); });
    document.getElementById("btn-toggle-objectives").addEventListener("click", () => {
      state.objectivesCollapsed = !state.objectivesCollapsed;
      document.getElementById("hud-objectives-list").classList.toggle("hidden", state.objectivesCollapsed);
      document.getElementById("btn-toggle-objectives").textContent = state.objectivesCollapsed ? "Show" : "Hide";
    });

    ["btn-close-inventory", "btn-close-suspects", "btn-close-board", "btn-cancel-accuse", "btn-close-interrogation"].forEach((id) => {
      document.getElementById(id).addEventListener("click", () => { audio.playClick(); closeAllModals(); state.mode = "playing"; });
    });

    document.getElementById("btn-resume").addEventListener("click", () => { audio.playClick(); closeAllModals(); state.mode = "playing"; });
    document.getElementById("btn-restart-case").addEventListener("click", () => { audio.playClick(); startCaseGameplay(); });
    document.getElementById("btn-pause-howto").addEventListener("click", () => openModal("how-to-play-modal"));
    document.getElementById("btn-pause-settings").addEventListener("click", () => openModal("settings-modal"));
    document.getElementById("btn-quit-menu").addEventListener("click", returnToMainMenu);

    document.getElementById("btn-completion-menu").addEventListener("click", returnToMainMenu);
    document.getElementById("btn-replay-case").addEventListener("click", startCaseGameplay);
    document.getElementById("btn-next-case").addEventListener("click", () => { if (state.currentCaseIdx < CASES.length - 1) showBriefing(state.currentCaseIdx + 1); });

    document.getElementById("setting-sensitivity").addEventListener("input", (e) => { state.settings.sensitivity = parseFloat(e.target.value); syncSettingsUI(); writeSave(); });
    document.getElementById("setting-master-vol").addEventListener("input", (e) => { state.settings.masterVol = parseInt(e.target.value, 10); syncSettingsUI(); writeSave(); });
    document.getElementById("setting-sfx-vol").addEventListener("input", (e) => { state.settings.sfxVol = parseInt(e.target.value, 10); syncSettingsUI(); writeSave(); });
    document.getElementById("setting-music-vol").addEventListener("input", (e) => { state.settings.musicVol = parseInt(e.target.value, 10); syncSettingsUI(); writeSave(); });
    document.getElementById("setting-touch").addEventListener("change", (e) => { state.settings.touchMode = e.target.value; syncSettingsUI(); writeSave(); });
    document.getElementById("setting-quality").addEventListener("change", (e) => { state.settings.quality = e.target.value; syncSettingsUI(); writeSave(); });
    document.getElementById("setting-mute").addEventListener("change", (e) => { state.settings.muted = e.target.checked; syncSettingsUI(); writeSave(); });
    document.getElementById("btn-reset-save").addEventListener("click", () => { localStorage.removeItem(STORAGE_KEY); state.savedSolvedCases = {}; savedActiveGame = null; showToast("Saved case progress cleared.", "amber"); });
  }

  // -----------------------------------------------------------------------
  // 12. MAIN RENDER LOOP
  // -----------------------------------------------------------------------
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateMobileVisibility();
  });

  const clock = new THREE.Clock();
  let timerAccum = 0;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (rainLines) {
      const pos = rainLines.geometry.attributes.position.array;
      for (let i = 0; i < pos.length; i += 6) {
        pos[i + 1] -= dt * 7.5; pos[i + 4] -= dt * 7.5;
        if (pos[i + 1] < 0) { const resetY = 4.6 + Math.random() * 1.2; pos[i + 1] = resetY; pos[i + 4] = resetY - 0.35; }
      }
      rainLines.geometry.attributes.position.needsUpdate = true;
    }

    if (fireflyPoints) {
      const ff = fireflyPoints.geometry.attributes.position.array;
      for (let i = 0; i < ff.length; i += 3) ff[i + 1] += Math.sin(t * 2.2 + i) * dt * 0.25;
      fireflyPoints.geometry.attributes.position.needsUpdate = true;
    }

    if (flickerLight) {
      flickerLight.intensity = getCurrentCase().envType === "abandoned" ? 1.7 + Math.sin(t * 23) * 0.25 : 1.45 + Math.sin(t * 8) * 0.05;
    }
    if (cctvHead) cctvHead.rotation.y = -0.7 + Math.sin(t * 0.6) * 0.38;
    if (cctvLed) cctvLed.visible = Math.sin(t * 4) > 0;

    // Animate 3D NPC Suspects (idle breathing + turn toward player when nearby)
    npcList.forEach((n) => {
      n.mesh.body.position.y = Math.sin(t * 2.1 + n.phase) * 0.014;
      const dist = Math.hypot(playerGroup.position.x - n.mesh.root.position.x, playerGroup.position.z - n.mesh.root.position.z);
      const targetRot = dist < 3.5
        ? Math.atan2(playerGroup.position.x - n.mesh.root.position.x, playerGroup.position.z - n.mesh.root.position.z)
        : n.baseRot;
      n.mesh.root.rotation.y = lerpAngle(n.mesh.root.rotation.y, targetRot, Math.min(1, dt * 4));
    });

    clueMarkers.forEach((m, idx) => {
      if (m.group.visible) m.ring.scale.setScalar(1 + Math.sin(t * 3.5 + idx) * 0.14);
    });

    if (state.mode === "menu" || state.mode === "briefing") {
      const angle = t * 0.16;
      camera.position.set(Math.sin(angle) * 4.5, 2.35, Math.cos(angle) * 3.9);
      camera.lookAt(0, 0.85, -1.0);
    } else {
      updatePlayerAndCamera(dt);
    }

    if (state.mode === "playing") {
      timerAccum += dt;
      if (timerAccum >= 1) {
        timerAccum -= 1;
        state.elapsedSeconds += 1;
        document.getElementById("hud-timer").textContent = formatTime(state.elapsedSeconds);
        writeSave();
        if (state.elapsedSeconds === 5) updateHUD();
      }
    }

    renderer.render(scene, camera);

    if (inspector.initialized && !document.getElementById("inspector-active").classList.contains("hidden")) {
      if (inspector.meshGroup && !inspector.dragging) inspector.meshGroup.rotation.y += dt * 0.45;
      inspector.renderer.render(inspector.scene, inspector.camera);
    }
  }

  loadSave();
  populateCaseClues();
  bindUIEvents();
  initMobileControls();
  syncSettingsUI();
  if (savedActiveGame && window.confirm("A saved investigation was found. Do you want to continue where you left off?")) {
    const resumeData = savedActiveGame;
    showBriefing(resumeData.caseIdx);
    startCaseGameplay();
    restoreActiveGame(resumeData);
  }
  animate();
})();