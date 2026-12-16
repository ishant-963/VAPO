import React, { createContext, useContext, useReducer, useCallback, useMemo, useState } from "react";

/**
 * =============================================================================

 *   1. createContext()  → creates a "mailbox" that child components can read
 *   2. useContext()     → lets any child component read from that mailbox
 *   3. useReducer()     → like useState but better for complex state changes
 *   4. useCallback()    → prevents unnecessary re-renders
 *
 * 
 * =============================================================================
 */

// =============================================================================
// SECTION 1: GLOBAL SITE CONFIGURATION (siteConfig)
// What this does:
//   • Defines the website's name, tagline, description, and editorial metadata.
//   • Configures main navigation links (Explore, Universes, Cinema, Anime, Cyberfiction, etc.).
//   • Sets up all media categories (movies, series, anime, manga, manhwa, novels, books).
// Where it's used:
//   • Navbar.jsx, Footer.jsx, HomePage.jsx, SearchModal.jsx
// =============================================================================
const BASE_URL = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const resolveAsset = (path) => `${BASE_URL}${path.replace(/^\/+/, "")}`;

export const siteConfig = {
  "name": "FANDOMVERSE",
  "tagline": "The Multi-Universe Wiki & Entertainment Discovery Archive",
  "description": "An interconnected encyclopedia uniting cinematic universes, anime, manga, novels, and fictional lore.",
  "author": "Loreverse Editorial Board",
  
  "navigation": [
    {
      "label": "Explore",
      "path": "/explore"
    },
    {
      "label": "Universes",
      "path": "/universes"
    },
    {
      "label": "Cinema & Series",
      "path": "/movies"
    },
    {
      "label": "Anime & Manga",
      "path": "/anime"
    },
    {
      "label": "Novels & Books",
      "path": "/books"
    },
    {
      "label": "Characters",
      "path": "/characters"
    },
    {
      "label": "Cyberfiction",
      "path": "/cyberfiction"
    },
    {
      "label": "My Library",
      "path": "/library"
    }
  ],
// =============================================================================
// 
// ─────────────────────────────────────────────────────────────────────────────
// This array defines all the storytelling mediums supported across the app.
// It powers the category portal grids, navigation links, and filter pills.
//
// EACH PROPERTY IN A MEDIA CATEGORY:
//   • "id":    The unique format code (e.g. "movie", "series", "anime", "manga",
//              "manhwa", "novel", "cyberfiction").
//              CRITICAL: This matches `media.type` in `mediaData` so the code
//              can filter works by medium: mediaData.filter(m => m.type === cat.id).
//   • "label": The user-facing display name shown on page titles and buttons
//              (e.g., "TV Series", "Manhwa", "Webnovels").
//   • "path":  The browser URL route where this category lives (e.g., "/movies",
//              "/anime"), configured in router.jsx and loaded by MediaDiscoveryPage.
//   • "icon":  The icon name corresponding to an SVG component in icons.jsx
//              (e.g., "Film", "Tv", "Sparkles", "BookOpen", "Layers", "Scroll").
// =============================================================================
  "mediaCategories": [
    {
      "id": "movie",
      "label": "Movies",
      "path": "/movies",
      "icon": "Film"
    },
    {
      "id": "series",
      "label": "TV Series",
      "path": "/series",
      "icon": "Tv"
    },
    {
      "id": "anime",
      "label": "Anime",
      "path": "/anime",
      "icon": "Sparkles"
    },
    {
      "id": "manga",
      "label": "Manga",
      "path": "/manga",
      "icon": "BookOpen"
    },
    {
      "id": "manhwa",
      "label": "Manhwa",
      "path": "/manhwa",
      "icon": "Layers"
    },
    {
      "id": "novel",
      "label": "Novels & Webnovels",
      "path": "/novels",
      "icon": "Scroll"
    },
    {
      "id": "book",
      "label": "Books",
      "path": "/books",
      "icon": "Library"
    },
    {
      "id": "cyberfiction",
      "label": "Cyberfiction",
      "path": "/cyberfiction",
      "icon": "Sparkles"
    }
  ],
  "features": {
    "enableLocalLibrary": true,
    "enableFuzzySearch": true
  }
};

// =============================================================================
// SECTION 2: CANON CONTINUITY & UNIVERSE THEMING (continuityTypes, universeConfig)
// What this does:
//    continuityTypes: Categorizes canon status (Prime Canon, Cinematic, Expanded, etc.).
//   universeConfig: Maps display names, canon types, and signature brand colors
//     for each major universe (MCU, DC, Star Wars, Wizarding World, Solo Leveling, Cyberfiction).
// Where it's used:
//   • UniverseCard.jsx, UniversePage.jsx, TimelineView.jsx, SearchModal.jsx
// =============================================================================
export const continuityTypes = {
  "CANON": "Prime Canon",
  "CINEMATIC": "Cinematic Continuity",
  "EXPANDED": "Expanded Universe / Legends",
  "ADAPTATION": "Adaptation / Spin-Off",
  "ORIGINAL": "Original Fiction"
};
export const universeConfig = {
  "marvel-cinematic-universe": {
    "displayName": "Marvel Cinematic Universe",
    "continuity": "Cinematic Continuity",
    "accentColor": "#B89545"
  },
  "dc-multiverse": {
    "displayName": "DC Multiverse",
    "continuity": "Expanded Universe / Legends",
    "accentColor": "#92702C"
  },
  "star-wars": {
    "displayName": "Star Wars",
    "continuity": "Prime Canon",
    "accentColor": "#B89545"
  },
  "wizarding-world": {
    "displayName": "Wizarding World",
    "continuity": "Prime Canon",
    "accentColor": "#B89545"
  },
  "sol": {
    "displayName": "Solo Leveling / Shadow Monarch Realm",
    "continuity": "Prime Canon",
    "accentColor": "#92702C"
  },
  "attack-on-titan": {
    "displayName": "Attack on Titan (Paradis & Marley)",
    "continuity": "Prime Canon",
    "accentColor": "#B89545"
  },
  "one-piece": {
    "displayName": "One Piece World",
    "continuity": "Prime Canon",
    "accentColor": "#B89545"
  },
  "miraheze-fiction-hub": {
    "displayName": "Miraheze Fiction Vault",
    "continuity": "Original Fiction",
    "accentColor": "#92702C"
  },
  "cyberfiction-metaverse": {
    "displayName": "Cyberfiction Metaverse & Web3 Realm",
    "continuity": "Original Fiction",
    "accentColor": "#00F0FF"
  },
  "reverend-insanity": {
    "displayName": "Reverend Insanity (Gu World)",
    "continuity": "Original Fiction",
    "accentColor": "#B89545"
  },
  "lord-of-the-mysteries": {
    "displayName": "Lord of the Mysteries",
    "continuity": "Original Fiction",
    "accentColor": "#92702C"
  },
  "omniscient-reader": {
    "displayName": "Omniscient Reader's Viewpoint",
    "continuity": "Original Fiction",
    "accentColor": "#0284C7"
  },
  "panchayat": {
    "displayName": "Panchayat (Phulera)",
    "continuity": "Original Fiction",
    "accentColor": "#15803D"
  },
  "gangs-of-wasseypur": {
    "displayName": "Gangs of Wasseypur",
    "continuity": "Cinematic Continuity",
    "accentColor": "#B91C1C"
  },
  "mirzapur": {
    "displayName": "Mirzapur",
    "continuity": "Original Fiction",
    "accentColor": "#991B1B"
  },
  "money-heist": {
    "displayName": "Money Heist (La Casa de Papel)",
    "continuity": "Original Fiction",
    "accentColor": "#DC2626"
  },
  "sacred-games": {
    "displayName": "Sacred Games",
    "continuity": "Original Fiction",
    "accentColor": "#B89545"
  },
  "scam-1992": {
    "displayName": "Scam 1992: The Harshad Mehta Story",
    "continuity": "Original Fiction",
    "accentColor": "#92702C"
  }
};

// =============================================================================
// SECTION 3: CURATED UNIVERSES DATABASE (universesData)
// What this does:
//   • Master array containing all indexed fictional dimensions and continuities.
// Where it's used:
//   • HomePage.jsx, UniverseListPage.jsx, UniversePage.jsx, CyberfictionPage.jsx, SearchModal.jsx
//
// WHAT EACH PROPERTY IN A UNIVERSE OBJECT IS FOR:
// ─────────────────────────────────────────────────────────────────────────────
//   • "id":        Unique relational primary key (e.g. "mcu", "solo-leveling").
//                  Foreign keys in `charactersData` and `mediaData` point to this
//                  via `universeId: "mcu"`.
//   • "slug":      Clean, human-readable URL identifier (e.g. "marvel-cinematic-universe").
//                  Used in the browser address bar: "/universes/marvel-cinematic-universe".
//   • "name":      Official name of the fictional universe.
//   • "creator":   The author, mangaka, or studio that created the franchise.
//   • "debutYear": Year the first canonical story or film premiered.
//   • "category":  The primary medium classification (e.g. "Comics & Cinema", "Manhwa").
//   • "tagline":   A concise 1-sentence hook capturing the core premise.
//   • "description": Comprehensive editorial worldbuilding summary.
//   • "bannerImage": High-resolution wallpaper shown as the universe page header backdrop.
//   • "factions":  WHAT FACTIONS ARE FOR:
//                  In-universe alliances, secret societies, guilds, and armies.
//                  Contains:
//                    - "name": e.g. "Cyberfield Pioneers", "The Avengers", "Shadow Army"
//                    - "description": their creed, leadership, and role in world events
//   • "timeline":  WHAT TIMELINE IS FOR:
//                  The chronological history and canonical milestone events!
//                  Rendered by <TimelineView /> on UniversePage.jsx as a visual
//                  history track showing how the universe evolved across eras.
//                  Contains:
//                    - "year": chronological marker (e.g. "Genesis", "Year 2008", "Epoch 1")
//                    - "event": pivotal lore milestone that took place at that date
//   • "featured":  Boolean (true/false) — if true, displayed in the HomePage top spotlight.
//   • "mediaCount" & "characterCount": Quick summary badges displayed on UniverseCard.
// =============================================================================
export const universesData = [
  {
    "id": "cyberfiction",
    "slug": "cyberfiction-metaverse",
    "name": "Cyberfiction Metaverse",
    "creator": "Cyberfiction Collective",
    "debutYear": 2024,
    "category": "Cyberfiction & Virtual Reality",
    "tagline": "Cyberfiction is the real story in the metaverse.",
    "description": "Cyberfiction aims to be a decentralized community that can create new values and profits through play in the virtual world. Beyond competition, creators and players build, take chances, and maintain good humanity across infinite digital horizons.",
    "bannerImage": "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1400&q=80",
    "factions": [
      {
        "name": "Cyberfield Pioneers",
        "description": "Decentralized explorers inhabiting virtual frontier spaces."
      },
      {
        "name": "Avatar Architects",
        "description": "Creators crafting 3D consciousness containers and neural simulations."
      },
      {
        "name": "Humanity Keepers",
        "description": "Guardians preserving empathy, art, and community across the metaverse."
      }
    ],
    "timeline": [
      {
        "year": "Genesis",
        "event": "The 300-frame digital consciousness scans synchronize in the Cyberfield."
      },
      {
        "year": "Epoch 1",
        "event": "Cyberfiction community establishes open metaverse playground protocol."
      },
      {
        "year": "Epoch 2",
        "event": "Cross-dimensional convergence unites synthetic avatars and digital storytellers."
      }
    ],
    "featured": true,
    "mediaCount": 6,
    "characterCount": 10
  },
  {
    "id": "mcu",
    "slug": "marvel-cinematic-universe",
    "name": "Marvel Cinematic Universe",
    "creator": "Marvel Studios / Stan Lee, Jack Kirby",
    "debutYear": 2008,
    "category": "Cinematic Universe",
    "tagline": "Earth's Mightiest Heroes and the Multiverse Saga.",
    "description": "An American media franchise and shared universe centered on a series of superhero films and television series produced by Marvel Studios. The franchise has expanded to include comic books, short films, digital series, and television series exploring heroes across space, time, and alternate dimensions.",
    "bannerImage": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/1/1a/Marvel_Cinematic_Universe.png/revision/latest?cb=20160529102452",
    "factions": [
      {
        "name": "The Avengers",
        "description": "Earth's premier superhero team formed by S.H.I.E.L.D."
      },
      {
        "name": "S.H.I.E.L.D.",
        "description": "Strategic Homeland Intervention, Enforcement, and Logistics Division."
      },
      {
        "name": "Masters of the Mystic Arts",
        "description": "Order of sorcerers guarding Earth from interdimensional threats."
      },
      {
        "name": "Guardians of the Galaxy",
        "description": "Intergalactic outlaws turned protectors of the cosmos."
      }
    ],
    "timeline": [
      {
        "year": "1942",
        "event": "Project Rebirth creates Captain America."
      },
      {
        "year": "2008",
        "event": "Tony Stark reveals himself as Iron Man."
      },
      {
        "year": "2012",
        "event": "The Battle of New York unites the Avengers."
      },
      {
        "year": "2018",
        "event": "Thanos snaps half of all life out of existence."
      },
      {
        "year": "2023",
        "event": "The Time Heist restores the fallen universe."
      }
    ],
    "featured": true,
    "mediaCount": 34,
    "characterCount": 68
  },
  {
    "id": "star-wars",
    "slug": "star-wars",
    "name": "Star Wars",
    "creator": "George Lucas",
    "debutYear": 1977,
    "category": "Space Opera & Mythos",
    "tagline": "A long time ago in a galaxy far, far away...",
    "description": "An epic space-opera multimedia franchise created by George Lucas. It depicts the adventures of characters in a galaxy where the Force—a ubiquitous energy field generated by all living beings—binds all things and grants Jedi and Sith supernatural abilities.",
    "bannerImage": "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?auto=format&fit=crop&w=1400&q=80",
    "factions": [
      {
        "name": "The Jedi Order",
        "description": "Ancient monastic order devoted to the light side of the Force."
      },
      {
        "name": "The Sith",
        "description": "Wielders of the dark side seeking absolute dominance."
      },
      {
        "name": "Galactic Empire",
        "description": "Authoritarian regime engineered by Emperor Palpatine."
      },
      {
        "name": "Rebel Alliance",
        "description": "Coalition of freedom fighters restoring the Republic."
      }
    ],
    "timeline": [
      {
        "year": "32 BBY",
        "event": "The Trade Federation blockades Naboo."
      },
      {
        "year": "19 BBY",
        "event": "Order 66 executed; rise of the Galactic Empire."
      },
      {
        "year": "0 BBY",
        "event": "Destruction of the first Death Star at the Battle of Yavin."
      },
      {
        "year": "4 ABY",
        "event": "Defeat of the Emperor at the Battle of Endor."
      }
    ],
    "featured": true,
    "mediaCount": 12,
    "characterCount": 52
  },
  {
    "id": "solo-leveling",
    "slug": "solo-leveling",
    "name": "Solo Leveling (Shadow Monarch)",
    "creator": "Chugong, DUBU (Redice Studio)",
    "debutYear": 2016,
    "category": "Manhwa & Webnovel",
    "tagline": "Arise. The awakening of the world's weakest hunter.",
    "description": "A South Korean web novel written by Chugong and illustrated by DUBU. Set in a world where mysterious 'Gates' connect the human realm with dungeons full of monsters, certain humans awakened superhuman powers to combat them. Sung Jinwoo, notoriously known as the Weakest Hunter, is chosen by an enigmatic 'System' granting him unprecedented leveling capabilities.",
    "bannerImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBijI-bu8IShgKNV69f2ALUn_XfND4qmgNz9v7RD1Q6nHQ0856gHvUCsqXRKuqA3Vgt2atCCQQpMSyuN3THl0zqIrLunGQ9L0uhCord0M&s=10",
    "factions": [
      {
        "name": "Shadow Army",
        "description": "Resurrected spirit soldiers summoned and commanded by the Shadow Monarch."
      },
      {
        "name": "Korean Hunters Association",
        "description": "Governing body regulating awakened hunters and raid permits."
      },
      {
        "name": "The Rulers",
        "description": "Ancient beings of light fighting the primordial Monarchs."
      },
      {
        "name": "The Monarchs",
        "description": "Lords of calamity born from the darkness to eradicate human realms."
      }
    ],
    "timeline": [
      {
        "year": "Year 0",
        "event": "First Gates appear worldwide; human awakening occurs."
      },
      {
        "year": "Year 10",
        "event": "Sung Jinwoo enters the Double Dungeon in D-Rank raid."
      },
      {
        "year": "Year 11",
        "event": "Sung Jinwoo awakens as the Player and overcomes the Job Quest."
      },
      {
        "year": "Year 12",
        "event": "The Shadow Monarch descends to protect the world."
      }
    ],
    "featured": true,
    "mediaCount": 4,
    "characterCount": 24
  },
  {
    "id": "attack-on-titan",
    "slug": "attack-on-titan",
    "name": "Attack on Titan",
    "creator": "Hajime Isayama",
    "debutYear": 2009,
    "category": "Anime & Manga",
    "tagline": "If you win, you live. If you don't fight, you can't win.",
    "description": "A dark fantasy manga and anime series written and illustrated by Hajime Isayama. Humans live inside concentric circular walls to shield themselves from gigantic man-eating humanoids known as Titans. The discovery of the true history of the world plunges the survivors into war across continental borders.",
    "bannerImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80",
    "factions": [
      {
        "name": "Survey Corps (Scouts)",
        "description": "Branch of the military exploring beyond the walls."
      },
      {
        "name": "Garrison Regiment",
        "description": "Forces maintaining the defensive perimeter of the walls."
      },
      {
        "name": "Military Police",
        "description": "Guards serving the royal family within Wall Sina."
      },
      {
        "name": "Marleyan Warrior Unit",
        "description": "Eldian conscripts chosen to wield Titan powers for Marley."
      }
    ],
    "timeline": [
      {
        "year": "Year 743",
        "event": "King Fritz builds the three concentric walls on Paradis."
      },
      {
        "year": "Year 845",
        "event": "Colossal Titan breaches Wall Maria at Shiganshina."
      },
      {
        "year": "Year 850",
        "event": "Battle of Trost District; Eren transforms into the Attack Titan."
      },
      {
        "year": "Year 854",
        "event": "The Raid on Liberio and awakening of the Rumbling."
      }
    ],
    "featured": true,
    "mediaCount": 6,
    "characterCount": 38
  },
  {
    "id": "wizarding-world",
    "slug": "wizarding-world",
    "name": "Wizarding World",
    "creator": "J.K. Rowling",
    "debutYear": 1997,
    "category": "Literature & Fantasy",
    "tagline": "Where magic is real and darkness lurks beneath the surface.",
    "description": "A fantasy media franchise and shared universe centered on the Harry Potter novel series and related films. It details the lives of young wizards at Hogwarts School of Witchcraft and Wizardry and their conflict against the dark wizard Lord Voldemort.",
    "bannerImage": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1400&q=80",
    "factions": [
      {
        "name": "Order of the Phoenix",
        "description": "Secret society founded by Albus Dumbledore to oppose Voldemort."
      },
      {
        "name": "Death Eaters",
        "description": "Pure-blood supremacist wizards following Lord Voldemort."
      },
      {
        "name": "Ministry of Magic",
        "description": "Governmental authority regulating magical society in Britain."
      },
      {
        "name": "Dumbledore's Army",
        "description": "Student resistance group practicing defensive magic."
      }
    ],
    "timeline": [
      {
        "year": "1981",
        "event": "Voldemort attacks the Potters; the Boy Who Lived survives."
      },
      {
        "year": "1991",
        "event": "Harry Potter starts his first year at Hogwarts."
      },
      {
        "year": "1995",
        "event": "Voldemort returns to bodily form in Little Hangleton."
      },
      {
        "year": "1998",
        "event": "The Battle of Hogwarts ends the Second Wizarding War."
      }
    ],
    "featured": true,
    "mediaCount": 11,
    "characterCount": 45
  },
  {
    "id": "one-piece",
    "slug": "one-piece",
    "name": "One Piece",
    "creator": "Eiichiro Oda",
    "debutYear": 1997,
    "category": "Anime & Manga",
    "tagline": "Inherited will, the destiny of the age, and the dreams of its people.",
    "description": "A legendary Japanese manga series written and illustrated by Eiichiro Oda. It follows the adventures of Monkey D. Luffy and his Straw Hat Pirates as they explore the Grand Line in search of the mythical treasure known as 'One Piece' to become the Pirate King.",
    "bannerImage": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80",
    "factions": [
      {
        "name": "Straw Hat Pirates",
        "description": "Crew led by Monkey D. Luffy sailing aboard the Thousand Sunny."
      },
      {
        "name": "The Marines",
        "description": "World Government military sea force enforcing Absolute Justice."
      },
      {
        "name": "The Four Emperors",
        "description": "Four most notorious pirate captains in the New World."
      },
      {
        "name": "Revolutionary Army",
        "description": "Global rebellion seeking to overthrow the World Nobles."
      }
    ],
    "timeline": [
      {
        "year": "800 Years Ago",
        "event": "The Void Century ends; World Government established."
      },
      {
        "year": "24 Years Ago",
        "event": "Execution of Gol D. Roger sparks the Great Pirate Era."
      },
      {
        "year": "Present Day",
        "event": "Monkey D. Luffy sets sail from Windmill Village."
      }
    ],
    "featured": true,
    "mediaCount": 15,
    "characterCount": 90
  },
  {
    "id": "dc-multiverse",
    "slug": "dc-multiverse",
    "name": "DC Multiverse",
    "creator": "Malcolm Wheeler-Nicholson / Bob Kane, Bill Finger, Jerry Siegel, Joe Shuster",
    "debutYear": 1938,
    "category": "Comics & Cinema",
    "tagline": "From Gotham's shadows to Metropolis's skies, legends protect the Multiverse.",
    "description": "One of the oldest and largest shared fictional universes in comics and cinema. Spanning Prime Earth and 52+ parallel realities, the DC Multiverse chronicles icons like Batman, Superman, and the Justice League defending humanity against cosmic tyrants and chaotic masterminds.",
    "bannerImage": "https://static.wikia.nocookie.net/marvel_dc/images/8/84/DC_Universe.jpg/revision/latest?cb=20070223192904",
    "factions": [
      {
        "name": "Justice League",
        "description": "Earth's premier alliance of heroes united against planetary and cosmic threats."
      },
      {
        "name": "Bat-Family",
        "description": "Vigilante network led by Bruce Wayne protecting Gotham City."
      },
      {
        "name": "Legion of Doom",
        "description": "Coalition of supervillains united by Lex Luthor to oppose the Justice League."
      },
      {
        "name": "Green Lantern Corps",
        "description": "Intergalactic peacekeeping force wielding rings powered by willpower."
      }
    ],
    "timeline": [
      {
        "year": "1938",
        "event": "Superman debuts in Metropolis as Earth's first modern superhero."
      },
      {
        "year": "1939",
        "event": "The Batman begins his nocturnal crusade in Gotham City."
      },
      {
        "year": "1960",
        "event": "Earth's greatest heroes unite to form the Justice League of America."
      },
      {
        "year": "1985",
        "event": "Crisis on Infinite Earths reshapes the Multiverse into a single timeline."
      }
    ],
    "featured": true,
    "mediaCount": 28,
    "characterCount": 75
  },
  {
    "id": "reverend-insanity",
    "slug": "reverend-insanity",
    "name": "Reverend Insanity (Gu World)",
    "creator": "Gu Zhen Ren (蛊真人)",
    "debutYear": 2012,
    "category": "Xianxia & Webnovel",
    "tagline": "No eternal enemies, no eternal friends — only eternal benefits.",
    "description": "A ruthless dark-fantasy xianxia world where humans refine mystical insects and beasts known as Gu to cultivate from Rank 1 mortals to Rank 9 Venerables. Across the Five Regions and Nine Heavens, Gu Masters scheme across centuries in pursuit of eternal life.",
    "bannerImage": "https://static.wikia.nocookie.net/reverend-insanity/images/a/a4/Spring_Autumn_Cicada.png/revision/latest/scale-to-width-down/1200?cb=20260703191039",
    "factions": [
      {
        "name": "Heavenly Court",
        "description": "Supreme righteous-path superpower in Central Continent upholding Fate Gu and human dominance."
      },
      {
        "name": "Great Love Alliance",
        "description": "Coalition established by Rank 9 Heaven Refining Demon Venerable Fang Yuan."
      },
      {
        "name": "Shadow Sect",
        "description": "Clandestine organization founded by Spectral Soul Demon Venerable to defy Fate."
      },
      {
        "name": "Longevity Heaven",
        "description": "Supreme Northern Plains super-force founded by Giant Sun Immortal Venerable."
      }
    ],
    "timeline": [
      {
        "year": "Immemorial Era",
        "event": "Primordial Origin Immortal Venerable establishes Heavenly Court."
      },
      {
        "year": "1,000,000 Years Ago",
        "event": "Red Lotus Demon Venerable damages Fate Gu for the first time."
      },
      {
        "year": "500 Years Later",
        "event": "Fang Yuan activates Spring Autumn Cicada and regresses back to Qing Mao Mountain."
      },
      {
        "year": "Fate War",
        "event": "Fate Gu is completely destroyed, freeing the Gu World from predestination."
      }
    ],
    "featured": true,
    "mediaCount": 2,
    "characterCount": 40
  },
  {
    "id": "lord-of-the-mysteries",
    "slug": "lord-of-the-mysteries",
    "name": "Lord of the Mysteries",
    "creator": "Cuttlefish That Loves Diving (爱潜水的乌贼)",
    "debutYear": 2018,
    "category": "Steampunk & Lovecraftian Webnovel",
    "tagline": "We are guardians, but also a bunch of miserable wretches fighting against threats and madness.",
    "description": "A Victorian steampunk world veiled in crimson moonlight, occult secrets, and eldritch deities. Beyonders consume Sequence potions across 22 divine pathways to ascend from mortals to Angels and True Gods while guarding their sanity against corruption.",
    "bannerImage": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/a0/PathsoftheDivine_SefirahCastle.png/revision/latest?cb=20221109173553",
    "factions": [
      {
        "name": "The Tarot Club",
        "description": "Secret gathering presided over by Mr. Fool above the gray fog in Sefirah Castle."
      },
      {
        "name": "Church of the Evernight Goddess",
        "description": "Orthodox church wielding the Darkness pathway, protecting Loen Kingdom through the Nighthawks."
      },
      {
        "name": "Aurora Order",
        "description": "Fanatical secret organization worshipping the True Creator."
      },
      {
        "name": "Rose School of Thought",
        "description": "Faction of Prisoner and Criminal path Beyonders serving the Chained God."
      }
    ],
    "timeline": [
      {
        "year": "First Epoch",
        "event": "The Original Creator awakens and shatters, birthing the Beyonder characteristics."
      },
      {
        "year": "Fourth Epoch",
        "event": "The War of the Four Emperors shapes the modern Northern and Southern Continents."
      },
      {
        "year": "1349 Fifth Epoch",
        "event": "Zhou Mingrui transmigrates into Klein Moretti and convenes the first Tarot Club."
      },
      {
        "year": "1352 Fifth Epoch",
        "event": "Klein ascends to Sequence 0 Fool and confronts Amon inside Sefirah Castle."
      }
    ],
    "featured": true,
    "mediaCount": 3,
    "characterCount": 45
  },
  {
    "id": "omniscient-reader",
    "slug": "omniscient-reader",
    "name": "Omniscient Reader's Viewpoint",
    "creator": "Sing Shong",
    "debutYear": 2018,
    "category": "Manhwa & Webnovel",
    "tagline": "This story is for just that one reader.",
    "description": "When the obscure apocalyptic webnovel 'Three Ways to Survive in a Ruined World' suddenly becomes reality, its sole reader Kim Dokja must navigate deadly Star Stream scenarios, sponsoring Constellations, and tragic fates alongside protagonist Yoo Joonghyuk.",
    "bannerImage": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/1/1d/Volume_3-newcover.jpg/revision/latest?cb=20230527065605",
    "factions": [
      {
        "name": "Kim Dokja's Company",
        "description": "Companions united around Kim Dokja to reach the ■■ of every scenario."
      },
      {
        "name": "Star Stream Constellations",
        "description": "Mythological and historical beings sponsoring incarnations for entertainment."
      },
      {
        "name": "Dokkaebi Bureau",
        "description": "Streamers and administrators managing scenario difficulty across the Star Stream."
      }
    ],
    "timeline": [
      {
        "year": "Scenario 1",
        "event": "Subway Line 3 halts; the first scenario 'Prove Your Value' begins."
      },
      {
        "year": "Scenario 5",
        "event": "Disaster of Floods and the defense of Seoul Dome."
      },
      {
        "year": "Demon King Selection",
        "event": "Kim Dokja ascends as the Demon King of Salvation."
      }
    ],
    "featured": true,
    "mediaCount": 2,
    "characterCount": 12
  },
  {
    "id": "panchayat",
    "slug": "panchayat-phulera",
    "name": "Panchayat (Phulera)",
    "creator": "Chandan Kumar / TVF (The Viral Fever)",
    "debutYear": 2020,
    "category": "Indian Web Series",
    "tagline": "From corporate ambitions to rural politics in Phulera village.",
    "description": "An acclaimed Indian comedy-drama web series chronicling engineering graduate Abhishek Tripathi, who reluctantly takes up the job of a Panchayat Secretary in the remote Uttar Pradesh village of Phulera while preparing for his CAT exams—only to get deeply entangled in village politics, friendships, and everyday humanity.",
    "bannerImage": "https://static.tvmaze.com/uploads/images/original_untouched/517/1293627.jpg",
    "factions": [
      {
        "name": "Phulera Gram Panchayat",
        "description": "Village council led by Pradhan Ji, Manju Devi, Prahlad Cha, Vikas, and Sachiv Ji."
      },
      {
        "name": "Banrakas Opposition Camp",
        "description": "Local rivals Bhushan (Banrakas) and Binod challenging the Pradhan's authority."
      }
    ],
    "timeline": [
      {
        "year": "Season 1 (2020)",
        "event": "Abhishek Tripathi arrives in Phulera as the new Panchayat Secretary."
      },
      {
        "year": "Season 2 (2022)",
        "event": "Phulera prepares for panchayat politics, road construction, and the tragic loss of Rahul."
      },
      {
        "year": "Season 3 (2024)",
        "event": "Sachiv Ji returns amid fierce electoral rivalry against the MLA and Banrakas."
      }
    ],
    "featured": true,
    "mediaCount": 1,
    "characterCount": 8
  },
  {
    "id": "gangs-of-wasseypur",
    "slug": "gangs-of-wasseypur",
    "name": "Gangs of Wasseypur",
    "creator": "Anurag Kashyap / Zeishan Quadri",
    "debutYear": 2012,
    "category": "Indian Crime Cinema",
    "tagline": "Three generations of coal mafia vengeance across Dhanbad and Wasseypur.",
    "description": "An epic two-part Indian crime saga spanning from the 1940s to the 2000s in the coal-mining town of Wasseypur, Dhanbad. Tracing a blood feud between Shahid Khan's descendants—Sardar and Faizal Khan—and ruthless political kingpin Ramadhir Singh.",
    "bannerImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "factions": [
      {
        "name": "Khan Clan of Wasseypur",
        "description": "Lineage of Shahid Khan, Sardar Khan, and Faizal Khan vying for coal scrap supremacy."
      },
      {
        "name": "Ramadhir Singh Syndicate",
        "description": "Coal mafia empire and political machine led by Ramadhir Singh."
      }
    ],
    "timeline": [
      {
        "year": "1941",
        "event": "Shahid Khan impersonates Sultana Daku and is later assassinated on Ramadhir Singh's orders."
      },
      {
        "year": "1970s–1990s",
        "event": "Sardar Khan vows vengeance and builds an empire of terror across Wasseypur."
      },
      {
        "year": "2000s",
        "event": "Faizal Khan rises to unleash a storm of bullets and settle three generations of betrayal."
      }
    ],
    "featured": true,
    "mediaCount": 1,
    "characterCount": 10
  },
  {
    "id": "mirzapur",
    "slug": "mirzapur",
    "name": "Mirzapur",
    "creator": "Karan Anshuman, Puneet Krishna / Excel Entertainment",
    "debutYear": 2018,
    "category": "Indian Crime Web Series",
    "tagline": "Gaddi par jo bhi baithega, woh hamara niyam badal sakta hai—lekin Mirzapur ka nahi.",
    "description": "A gritty Indian crime thriller set in the lawless Purvanchal belt of Uttar Pradesh, where carpet magnate and underworld don Akhandanand 'Kaleen' Tripathi rules a ruthless empire of illegal firearms and opium until the violent rise of Guddu and Bablu Pandit.",
    "bannerImage": "https://static.tvmaze.com/uploads/images/original_untouched/619/1549499.jpg",
    "factions": [
      {
        "name": "Tripathi Empire",
        "description": "Kaleen Bhaiya's carpet business front controlling katta smuggling across Purvanchal."
      },
      {
        "name": "Pandit & Golu Alliance",
        "description": "Guddu Pandit and Golu Gupta's brutal insurgency for the throne of Mirzapur."
      }
    ],
    "timeline": [
      {
        "year": "Season 1 (2018)",
        "event": "Guddu and Bablu join Kaleen Bhaiya's empire before Munna's wedding massacre."
      },
      {
        "year": "Season 2 (2020)",
        "event": "Guddu and Golu strike back to claim the Mirzapur throne."
      },
      {
        "year": "Season 3 (2024)",
        "event": "Purvanchal fractures into a war for the Bahubali supremacy."
      }
    ],
    "featured": true,
    "mediaCount": 1,
    "characterCount": 9
  },
  {
    "id": "money-heist",
    "slug": "money-heist-la-casa-de-papel",
    "name": "Money Heist (La Casa de Papel)",
    "creator": "Álex Pina",
    "debutYear": 2017,
    "category": "Crime Thriller Series",
    "tagline": "Bella Ciao. Every second of the heist is engineered down to the last detail.",
    "description": "A Spanish heist crime drama following the enigmatic mastermind known as The Professor, who recruits eight specialists codenamed after world cities to pull off history's greatest robberies—first printing billions at the Royal Mint of Spain, then melting gold inside the Bank of Spain.",
    "bannerImage": "https://static.wikia.nocookie.net/money-heist/images/8/8b/Royal_Mint_title.jpg/revision/latest?cb=20190906085132",
    "factions": [
      {
        "name": "The Resistance (La Banda)",
        "description": "Red-jumpsuit, Dalí-masked crew orchestrated by The Professor."
      },
      {
        "name": "Spanish National Police & CNI",
        "description": "Task forces led by Inspector Raquel Murillo and Colonel Tamayo."
      }
    ],
    "timeline": [
      {
        "year": "Parts 1–2 (2017)",
        "event": "The crew occupies the Royal Mint of Spain for 11 days and prints €984 million."
      },
      {
        "year": "Parts 3–5 (2019–2021)",
        "event": "To rescue Río, the gang infiltrates the Bank of Spain to extract 90 tons of national gold."
      }
    ],
    "featured": true,
    "mediaCount": 1,
    "characterCount": 10
  },
  {
    "id": "sacred-games",
    "slug": "sacred-games",
    "name": "Sacred Games",
    "creator": "Vikramaditya Motwane, Anurag Kashyap / Vikram Chandra",
    "debutYear": 2018,
    "category": "Indian Crime Web Series",
    "tagline": "25 days remain to save Mumbai from annihilation.",
    "description": "India's landmark neo-noir crime thriller following troubled Mumbai police inspector Sartaj Singh after an ominous phone call from vanished underworld kingpin Ganesh Gaitonde triggers a race across underworld syndicates, political conspiracies, and an apocalyptic cult.",
    "bannerImage": "https://static.tvmaze.com/uploads/images/original_untouched/204/511629.jpg",
    "factions": [
      {
        "name": "G-Company",
        "description": "Ganesh Gaitonde's ruthless Mumbai crime syndicate."
      },
      {
        "name": "Mumbai Police & RAW",
        "description": "Investigators Sartaj Singh and Anjali Mathur racing against the 25-day countdown."
      }
    ],
    "timeline": [
      {
        "year": "1980s–1990s",
        "event": "Ganesh Gaitonde rises from Gopalmath slums to rule Mumbai's underworld."
      },
      {
        "year": "2018",
        "event": "Gaitonde calls Inspector Sartaj Singh, kicking off the 25-day countdown."
      }
    ],
    "featured": false,
    "mediaCount": 1,
    "characterCount": 5
  },
  {
    "id": "scam-1992",
    "slug": "scam-1992",
    "name": "Scam 1992: The Harshad Mehta Story",
    "creator": "Hansal Mehta / Sucheta Dalal & Debashis Basu",
    "debutYear": 2020,
    "category": "Indian Biographical Drama",
    "tagline": "Risk hai toh ishq hai.",
    "description": "Set in 1980s and 1990s Bombay, Scam 1992 chronicles the meteoric rise and catastrophic fall of stockbroker Harshad Mehta—the 'Big Bull' of Dalal Street who exposed loopholes in India's banking system in a ₹5,000 crore securities scandal.",
    "bannerImage": "https://static.tvmaze.com/uploads/images/original_untouched/521/1304758.jpg",
    "factions": [
      {
        "name": "GrowMore Research & Asset Management",
        "description": "Harshad Mehta's brokerage empire shaking the Bombay Stock Exchange."
      },
      {
        "name": "Financial Press & CBI",
        "description": "Journalist Sucheta Dalal and investigators uncovering the bank receipts scam."
      }
    ],
    "timeline": [
      {
        "year": "1984",
        "event": "Harshad Mehta launches GrowMore and enters the Bombay Stock Exchange ring."
      },
      {
        "year": "1992",
        "event": "The securities scam is exposed in The Times of India, crashing the Sensex."
      }
    ],
    "featured": false,
    "mediaCount": 1,
    "characterCount": 4
  }
];

// =============================================================================
// SECTION 4: CHARACTERS & 3D CODEX DATABASE (charactersData)
// What this does:
//   • Master array of all fictional heroes, villains, monarchs, and deities.
// Where it's used:
//   • CharacterListPage.jsx, CharacterPage.jsx (3D & stats view),
//     HomePage.jsx (Character Codex), UniversePage.jsx, SearchModal.jsx
//
// WHAT EACH PROPERTY IN A CHARACTER OBJECT IS FOR:
// ─────────────────────────────────────────────────────────────────────────────
//   • "id" & "slug": Unique ID and URL slug used for routing ("/characters/:slug").
//   • "name" & "realName": Hero codename vs civilian/original birth name.
//   • "universeId":  Foreign key connecting the character to their home universe.
//   • "aliases":     Monikers, titles, and epithets they are known by in lore.
//   • "species":     Species taxonomy (e.g. "Human", "Shadow Monarch", "Saiyan").
//   • "affiliations": Teams, guilds, or organizations they serve or lead.
//   • "portrait" & "backgroundImage": High-res character art and backdrop wallpaper.
//   • "weapons":     Signature gear, cosmic relics, armor, and divine armaments.
//   • "abilities":   List of superhuman powers, martial techniques, and spells.
//   • "weaknesses":  Psychological traumas, energy exhaustion limits, or fatal flaws.
//   • "biography":   Editorial narrative tracing origin, key battles, and destiny.
//   • "relationships": Allied bonds, mentors, rivals, romantic partners, and family.
//   • "appearances": Chronological listing of movies, manga volumes, or games they appear in.
// =============================================================================
export const charactersData = [
  {
    id: "spider-man",
    slug: "spider-man-peter-parker",
    name: "Spider-Man",
    realName: "Peter Parker",
    universeId: "mcu",
    universeName: "Marvel Cinematic Universe",
    localModel: "/models/spider_man.glb",
    modelConfig: {
      cameraOrbit: "0deg 75deg 4.2m",
      cameraTarget: "0m 0.95m 0m",
      fieldOfView: "42deg",
      minCameraOrbit: "auto auto 2m",
      maxCameraOrbit: "auto auto 8m",
      autoplay: true,
      animationName: "Armature|Armature|hero_spiderman01_S08@idle|Base Layer"
    },
    aliases: [
      "Your Friendly Neighborhood Spider-Man",
      "The Web-Slinger"
    ],

    portrait: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh3-DxoDNwLgGFx0v50cQvveIh6cTQje6T72Qz707k5Hff-n3ADCvLp9pJ&s=10",
    backgroundImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",

    species: "Human",
    affiliations: ["Avengers"],
    firstAppearance: "Captain America: Civil War (2016)",
    occupation: "Student and Superhero",

    stats: {
      power: 80,
      intelligence: 90,
      durability: 75,
      speed: 95,
      combat: 85
    },

    biography: "Peter Parker is a young superhero who protects New York City using his spider-like abilities, agility, intelligence, and web-shooters.",

    abilities: [
      "Wall-Crawling",
      "Spider-Sense",
      "Superhuman Strength",
      "Enhanced Agility",
      "Web-Slinging"
    ],

    weapons: [
      {
        name: "Web-Shooters",
        type: "Gadget",
        desc: "Devices that launch artificial webbing."
      }
    ],

    weaknesses: [
      "Limited experience",
      "Human vulnerability"
    ],

    relationships: [
      {
        name: "Tony Stark",
        relation: "Mentor"
      }
    ],

    slides: [
      {
        title: "Queens & Manhattan Web-Slinging",
        subtitle: "The Friendly Neighborhood Guardian",
        image: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?auto=format&fit=crop&w=1400&q=80",
        tag: "PATROL SECTOR",
        caption: "Soaring between New York skyscrapers with homemade web-fluid and acrobatic precision to protect every citizen in need."
      },
      {
        title: "Stark-Upgraded Tech & Iron Spider Suit",
        subtitle: "Advanced Nanotech Armor",
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80",
        tag: "WEAPONRY & GEAR",
        caption: "Equipped with titanium-alloy waldoes, heads-up tactical HUD, and advanced parachute webbing designed by mentor Tony Stark."
      },
      {
        title: "The Battle of Earth (2023)",
        subtitle: "Reunion & Cosmic Defense",
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80",
        tag: "ICONIC MILESTONE",
        caption: "Emerging from the Titan sling-ring portal alongside Doctor Strange and the Guardians to fight side-by-side with the Avengers."
      }
    ],

    appearances: [
      {
        id: "spider-man-civil-war",
        title: "Captain America: Civil War",
        year: 2016,
        type: "Movie"
      },
      {
        id: "spider-man-homecoming",
        title: "Spider-Man: Homecoming",
        year: 2017,
        type: "Movie"
      }
    ]
  },
  {
    "id": "iron-man",
    "slug": "iron-man-tony-stark",
    "name": "Tony Stark / Iron Man",
    "realName": "Anthony Edward Stark",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "Genius, Billionaire, Playboy, Philanthropist",
      "The Armored Avenger",
      "Mechanic",
      "Iron Knight"
    ],
    "portrait": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSIHwPf9IyD8QdQqO5s8SPOos7Iy5Mpqp1p9K0tDe15w&s=10",
    "backgroundImage": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Cybernetically Enhanced)",
    "affiliations": [
      "Avengers",
      "Stark Industries",
      "Illuminati",
      "MIT Alumni",
      "Department of Damage Control"
    ],
    "firstAppearance": "Iron Man (2008)",
    "occupation": "CEO & Industrialist, Chief Technical Officer, Avenger",
    "stats": {
      "power": 92,
      "intelligence": 100,
      "durability": 88,
      "speed": 85,
      "combat": 84
    },
    "localModel": "/models/iron_man.glb",
    "modelConfig": {
      "cameraOrbit": "0deg 75deg 4.4m",
      "cameraTarget": "0m 1.15m 0m",
      "fieldOfView": "41deg",
      "minCameraOrbit": "auto auto 1.5m",
      "maxCameraOrbit": "auto auto 8m",
      "autoplay": true
    },

    "slides": [
      {
        "title": "The Stark Industries Arc Forge",
        "subtitle": "Malibu Research & Development Facility",
        "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
        "tag": "ORIGIN REALM",
        "caption": "Where Tony synthesized the clean miniature palladium and vibranium arc reactor cores, revolutionizing clean global energy and personal armored defense."
      },
      {
        "title": "Nanotech Weapon Matrix (Mark 85)",
        "subtitle": "Bleeding-Edge Particle Crystallization",
        "image": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
        "tag": "WEAPONRY & GEAR",
        "caption": "Liquid-gold titanium nano-particles that can instantly morph into energy shields, repulsor blade gauntlets, and cosmic lightning refractors at will."
      },
      {
        "title": "The Battle of Earth (2023)",
        "subtitle": "The Ultimate Sacrificial Decimation",
        "image": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80",
        "tag": "ICONIC MILESTONE",
        "caption": "Wielding the synthesized Nano Gauntlet housing all six Infinity Stones, Stark uttered 'I am Iron Man' to disintegrate Thanos's intergalactic invasion fleet."
      }
    ],
    "weapons": [
      {
        "name": "Mark 85 Nano Gauntlet",
        "type": "Cosmic Channeler",
        "desc": "Able to safely house and wield all six Infinity Stones through nanotech distribution."
      },
      {
        "name": "Repulsor Cannons",
        "type": "Directed Energy",
        "desc": "High-density plasma beams emitted from the palms and chest unibeam."
      },
      {
        "name": "Micro-Missile Clusters",
        "type": "Ordnance",
        "desc": "Shoulder-mounted bunker-busting projectile salvos guided by F.R.I.D.A.Y."
      }
    ],
    "abilities": [
      "Omni-Disciplinary Engineering & Super-Genius Intellect",
      "Powered Exoskeleton Flight with Mach 8+ Supersonic Vectoring",
      "Nanotechnology Adaptive Armor Synthesis (Mark 50 & 85)",
      "Vibranium-Alloy Unibeam & Concentrated Repulsor Projection",
      "F.R.I.D.A.Y. Tactical Artificial Intelligence Integration"
    ],
    "weaknesses": [
      "Psychological Trauma, Insomnia, and Post-Wormhole PTSD",
      "Armor Power Cell Exhaustion under sustained orbital energy load",
      "Emotional vulnerability regarding Peter Parker, Morgan, and Pepper Potts"
    ],
    "biography": "Anthony Edward Stark was an American industrialist and engineer who transformed from a cynical arms manufacturer into Earth's foremost protector after surviving captivity through the invention of a powered exoskeleton. As the leader and benefactor of the Avengers, Stark defended the world from global catastrophes, Ultron, and interdimensional invaders, ultimately giving his life with the Infinity Stones to restore half of the cosmos.",
    "relationships": [
      {
        "name": "Pepper Potts",
        "relation": "Wife, Stark Industries CEO & Rescue Suit Pilot"
      },
      {
        "name": "James 'Rhodey' Rhodes",
        "relation": "Brother-in-Arms & Fellow Pilot (War Machine)"
      },
      {
        "name": "Peter Parker",
        "relation": "Protégé & Surrogate Son (Spider-Man)"
      },
      {
        "name": "Steve Rogers",
        "relation": "Comrade, Co-Founder & Ideological Counterpart"
      },
      {
        "name": "Morgan Stark",
        "relation": "Beloved Daughter"
      }
    ],
    "appearances": [
      {
        "id": "iron-man-1",
        "title": "Iron Man",
        "year": 2008,
        "type": "Movie"
      },
      {
        "id": "iron-man-2",
        "title": "Iron Man 2",
        "year": 2010,
        "type": "Movie"
      },
      {
        "id": "avengers-1",
        "title": "The Avengers",
        "year": 2012,
        "type": "Movie"
      },
      {
        "id": "iron-man-3",
        "title": "Iron Man 3",
        "year": 2013,
        "type": "Movie"
      },
      {
        "id": "captain-america-civil-war",
        "title": "Captain America: Civil War",
        "year": 2016,
        "type": "Movie"
      },
      {
        "id": "avengers-infinity-war",
        "title": "Avengers: Infinity War",
        "year": 2018,
        "type": "Movie"
      },
      {
        "id": "avengers-endgame",
        "title": "Avengers: Endgame",
        "year": 2019,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Studios LLC / Marvel Characters, Inc."
  },
  {
    "id": "darth-vader",
    "slug": "darth-vader-anakin-skywalker",
    "name": "Darth Vader",
    "realName": "Anakin Skywalker",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "aliases": [
      "The Chosen One",
      "Lord Vader",
      "Hero with No Fear",
      "Dark Lord of the Sith",
      "Supreme Commander"
    ],
    "portrait": "https://static.wikia.nocookie.net/battlefront/images/0/0a/Battlefront_Vader.jpg/revision/latest?cb=20151022170631",
    "backgroundImage": "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Cybernetic Sith Lord)",
    "affiliations": [
      "Sith Order",
      "Galactic Empire",
      "501st Legion",
      "Formerly Jedi High Council"
    ],
    "firstAppearance": "Star Wars: Episode IV - A New Hope (1977)",
    "occupation": "Supreme Commander of the Imperial Armed Forces, Sith Apprentice",
    "stats": {
      "power": 98,
      "intelligence": 90,
      "durability": 94,
      "speed": 78,
      "combat": 99
    },
    "slides": [
      {
        "title": "Fortress Vader on Mustafar",
        "subtitle": "The Volcanic Sith Sanctuary",
        "image": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1400&q=80",
        "tag": "CITADEL OF THE SITH",
        "caption": "Erected above the very lava falls where Anakin fell, this obsidian spire focuses the dark side of the Force for profound meditation and power channeling."
      },
      {
        "title": "Bridge of the Super Star Destroyer Executor",
        "subtitle": "Flagship of the Death Squadron",
        "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
        "tag": "IMPERIAL DOMINION",
        "caption": "From the command bridge of his 19-kilometer dreadnought, Vader orchestrated the crushing of rebel strongholds from Hoth to the Outer Rim."
      },
      {
        "title": "The Revelation on Cloud City (Bespin)",
        "subtitle": "The Fateful Dual with Luke Skywalker",
        "image": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80",
        "tag": "LEGENDARY DUEL",
        "caption": "Disarming Luke Skywalker upon the reactor gantry, Vader revealed the universe-shattering truth: 'No, I am your father.'"
      }
    ],
    "weapons": [
      {
        "name": "Bled Kyber Lightsaber",
        "type": "Plasma Melee",
        "desc": "Heavy dual-phase emitter with variable blade length tuned for devastating Form V overhead cleaves."
      },
      {
        "name": "TIE Advanced x1",
        "type": "Starfighter",
        "desc": "Customized hyperdrive-equipped fighter featuring bent solar arrays and dual heavy laser cannons."
      }
    ],
    "abilities": [
      "Peerless Midichlorian Potential & Dark Side Nexus",
      "Form V (Djem So) Master Swordsman & Kinetic Overpower",
      "Long-Range Force Choke & Molecular Force Crush",
      "Telekinetic Deflection & Blaster Bolt Absorption",
      "Instinctive Supernatural Starfighter Pilot Navigation"
    ],
    "weaknesses": [
      "Vulnerability to Force Lightning due to intricate cybernetics",
      "Continuous physical agony from pulmonary and dermal burn damage",
      "Lingering paternal love for Luke and Leia weakening Dark Side resolve"
    ],
    "biography": "Once the heroic Jedi Knight Anakin Skywalker believed to fulfill the ancient prophecy of the Chosen One, he fell to the dark side under the manipulation of Chancellor Palpatine. Severely maimed on Mustafar, he was encased in an obsidian life-support suit and emerged as Darth Vader, the dreaded fist of the Galactic Empire. For two decades he hunted surviving Jedi until his son Luke Skywalker reawakened his compassion.",
    "relationships": [
      {
        "name": "Luke Skywalker",
        "relation": "Son, Jedi Knight & Savior"
      },
      {
        "name": "Leia Organa",
        "relation": "Daughter, Princess of Alderaan & Rebel General"
      },
      {
        "name": "Padmé Amidala",
        "relation": "Late Wife, Queen and Senator of Naboo"
      },
      {
        "name": "Obi-Wan Kenobi",
        "relation": "Former Master, Mentor & Brother-in-Arms"
      },
      {
        "name": "Emperor Palpatine / Darth Sidious",
        "relation": "Sith Master & Galactic Sovereign"
      }
    ],
    "appearances": [
      {
        "id": "sw-ep3",
        "title": "Star Wars: Episode III - Revenge of the Sith",
        "year": 2005,
        "type": "Movie"
      },
      {
        "id": "sw-rogue-one",
        "title": "Rogue One: A Star Wars Story",
        "year": 2016,
        "type": "Movie"
      },
      {
        "id": "sw-ep4",
        "title": "Star Wars: Episode IV - A New Hope",
        "year": 1977,
        "type": "Movie"
      },
      {
        "id": "sw-ep5",
        "title": "Star Wars: Episode V - The Empire Strikes Back",
        "year": 1980,
        "type": "Movie"
      },
      {
        "id": "sw-ep6",
        "title": "Star Wars: Episode VI - Return of the Jedi",
        "year": 1983,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Lucasfilm Ltd. / Disney Enterprises"
  },
  {
    "id": "sung-jinwoo",
    "slug": "sung-jinwoo",
    "name": "Sung Jinwoo",
    "realName": "Sung Jinwoo (성진우)",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "aliases": [
      "The Weakest Hunter of All Mankind (Former)",
      "Shadow Monarch",
      "Monarch of Shadows",
      "Player of the System",
      "S-Rank Hunter"
    ],
    "portrait": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ1b-ZiWOUcIfHZvEeP8fFPr4TCbcmJ26cq4ZkOQrn8w&s=10",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Human / Greater Sovereign (Shadow Monarch)",
    "affiliations": [
      "Ahjin Guild",
      "Korean Hunters Association",
      "Shadow Army",
      "Formerly D-Rank Hunters"
    ],
    "firstAppearance": "Solo Leveling Chapter 1 (Webtoon)",
    "occupation": "Master of the Ahjin Guild, Sovereign of Death",
    "stats": {
      "power": 100,
      "intelligence": 94,
      "durability": 96,
      "speed": 100,
      "combat": 98
    },
    "slides": [
      {
        "title": "The Double Dungeon & The Cartenon Temple",
        "subtitle": "Birthplace of the Player System",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBijI-bu8IShgKNV69f2ALUn_XfND4qmgNz9v7RD1Q6nHQ0856gHvUCsqXRKuqA3Vgt2atCCQQpMSyuN3THl0zqIrLunGQ9L0uhCord0M&s=10",
        "tag": "SACRED AWAKENING",
        "caption": "Sacrificing himself to save his party before the smiling stone god statue, Jinwoo triggered the hidden 'Courage of the Weak' quest and received the System."
      },
      {
        "title": "The Shadow Army Sovereign Domain",
        "subtitle": "Army of Ten Million Immortal Shadows",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsprSOKqrtBgm0fDB9jK8FfEziT4aJ-4J_Dq_fYLfgdg&s=10",
        "tag": "SHADOW MONARCH DOMAIN",
        "caption": "Commanding the immortal legion led by Marshall Bellion, General Igris, and Beru, Jinwoo stores entire armies within his shadow realm."
      },
      {
        "title": "The War of the Monarchs",
        "subtitle": "Clash of Sovereign Extinction",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsprSOKqrtBgm0fDB9jK8FfEziT4aJ-4J_Dq_fYLfgdg&s=10",
        "tag": "MULTIVERSAL CLIMAX",
        "caption": "Embracing Ashborn's full sovereign heart, Jinwoo transcends human mortality to battle the Dragon Monarch Antares and save Earth from extinction."
      }
    ],
    "weapons": [
      {
        "name": "Kamish's Wrath",
        "type": "Dragon-Tooth Daggers",
        "desc": "Forged from the strongest fang of the Calamity Dragon Kamish; possesses supreme mana amplification."
      },
      {
        "name": "Demon King's Dagger",
        "type": "Twin Shortswords",
        "desc": "Dropped by Baran, Monarch of White Flames; unleashes White Lightning storms."
      }
    ],
    "abilities": [
      "Shadow Extraction & Shadow Preservation ('Arise')",
      "Ruler's Authority (Invisible Telekinetic Force Vectoring)",
      "Domain of the Monarch (100% Shadow Stat Buff Aura)",
      "Dragon's Fear (Area-of-Effect Paralysis & Soul Terror)",
      "Quicksilver & Bloodlust (Hypersonic Dagger Arts)"
    ],
    "weaknesses": [
      "Burden of protecting the human populace during planetary dimensional tears",
      "Limited temporal stamina when operating outside the System realm before full Sovereign awakening"
    ],
    "biography": "Starting out as an impoverished E-Rank hunter ridiculed as the 'Weakest Hunter of All Mankind', Sung Jinwoo survived a catastrophic dual dungeon trial by following three ancient commandments. Reborn as the sole 'Player' blessed with an exclusive leveling system, Jinwoo steadily climbed from mortal insignificance to inherit the cosmic mantle of Ashborn, the Primordial Monarch of Shadows, commanding an immortal army of extracted shadow warriors.",
    "relationships": [
      {
        "name": "Cha Hae-In",
        "relation": "Wife, S-Rank Hunter & Sword Guild Associate"
      },
      {
        "name": "Sung Jin-Ah",
        "relation": "Beloved Younger Sister"
      },
      {
        "name": "Yoo Jinho",
        "relation": "Vice Guild Master, Best Friend & Sworn Brother"
      },
      {
        "name": "Ashborn",
        "relation": "Predecessor & Primordial Monarch of Shadows"
      },
      {
        "name": "Igris & Beru",
        "relation": "Loyal Marshal & General of the Shadow Army"
      }
    ],
    "appearances": [
      {
        "id": "sl-s1",
        "title": "Solo Leveling Season 1",
        "year": 2024,
        "type": "Anime"
      },
      {
        "id": "sl-s2",
        "title": "Solo Leveling: Arise from the Shadow",
        "year": 2025,
        "type": "Anime"
      },
      {
        "id": "sl-webtoon",
        "title": "Solo Leveling Original Manhwa",
        "year": 2018,
        "type": "Manhwa"
      }
    ],
    "sourceAttribution": "D&C Media / Chugong / DUBU (REDICE STUDIO)"
  },
  {
    "id": "eren-yeager",
    "slug": "eren-yeager",
    "name": "Eren Yeager",
    "realName": "Eren Yeager (エレン・イェーガー)",
    "universeId": "attack-on-titan",
    "universeName": "Attack on Titan",
    "aliases": [
      "The Attack Titan",
      "The Founding Titan",
      "The War Hammer Titan",
      "Usurper",
      "Hope of Paradis"
    ],
    "portrait": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIOBY7c_FiS2dyZRPYpEZI3ZskbDwu5YVqhJjmhbEnjw&s=10",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Eldian Titan Shifter",
    "affiliations": [
      "Scout Regiment (Special Operations Squad)",
      "Yeagerists",
      "104th Training Corps"
    ],
    "firstAppearance": "Attack on Titan Chapter 1 (2009)",
    "occupation": "Scout Regiment Soldier, Sovereign Leader of the Yeagerists",
    "stats": {
      "power": 99,
      "intelligence": 86,
      "durability": 98,
      "speed": 88,
      "combat": 95
    },
    "slides": [
      {
        "title": "The Coordinate & The Paths",
        "subtitle": "Metaphysical Realm Beyond Space and Time",
        "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
        "tag": "FOUNDING TITAN DOMAIN",
        "caption": "Where the memories, souls, and bodies of all Subjects of Ymir converge at the radiant coordinate tree across past, present, and future."
      },
      {
        "title": "The Walls of Paradis: Shiganshina",
        "subtitle": "Hometown of the Boy Who Sought Freedom",
        "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80",
        "tag": "ORIGIN REALM",
        "caption": "The outer district of Wall Maria where Eren witnessed the fall of his mother to the Smiling Titan, swearing to exterminate all Titans from the world."
      },
      {
        "title": "The Rumbling Unleashed",
        "subtitle": "The March of the Wall Colossals",
        "image": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1400&q=80",
        "tag": "APOCALYPTIC TURNING POINT",
        "caption": "Freeing the Founder Ymir from 2,000 years of royal slavery, Eren unhardens the three walls to initiate the planetary Rumbling to ensure Paradis's survival."
      }
    ],
    "weapons": [
      {
        "name": "Ultrahard Steel Blades",
        "type": "Cutting Weapon",
        "desc": "Dual snap-blade swords designed to slice through Titan nape flesh."
      },
      {
        "name": "War Hammer Hardening Spikes",
        "type": "Titan Biomass Construct",
        "desc": "Instantaneous creation of crystalline pillars, spikes, and giant crossbows."
      }
    ],
    "abilities": [
      "Triple Titan Shifter Physiology (Attack, Founding, War Hammer)",
      "Temporal Memory Transference (Access to Past & Future Shifter Memories)",
      "Structural Hardening & Crystalline Armor Generation",
      "Command of the Colossal Wall Titans via the Founder's Will",
      "High-Speed Regenerative Biology and Consciousness Redirection"
    ],
    "weaknesses": [
      "Curse of Ymir (13-year lifespan limitation for Titan shifters)",
      "Nape Vulnerability (1 meter long, 10 cm wide cervical weakness)",
      "Crushing psychic toll from perceiving past, present, and future simultaneously"
    ],
    "biography": "Born in Shiganshina District on the isolated island of Paradis, Eren Yeager swore vengeance against the Titans after witnessing the catastrophic breach of Wall Maria. After discovering his own dormant ability to transform into the 15-meter Attack Titan, Eren became the military's greatest weapon. As the conspiracy of the outside world unfolded, Eren chose an uncompromising path, initiating the Rumbling to protect his homeland.",
    "relationships": [
      {
        "name": "Mikasa Ackerman",
        "relation": "Adoptive Sister & Devoted Protector"
      },
      {
        "name": "Armin Arlert",
        "relation": "Childhood Best Friend & Intellectual Counterweight"
      },
      {
        "name": "Zeke Yeager",
        "relation": "Half-Brother & Beast Titan Shifter"
      },
      {
        "name": "Levi Ackerman",
        "relation": "Captain & Squad Leader"
      },
      {
        "name": "Grisha Yeager",
        "relation": "Father & Inherited Titan Predecessor"
      }
    ],
    "appearances": [
      {
        "id": "aot-s1",
        "title": "Attack on Titan Season 1",
        "year": 2013,
        "type": "Anime"
      },
      {
        "id": "aot-s2",
        "title": "Attack on Titan Season 2",
        "year": 2017,
        "type": "Anime"
      },
      {
        "id": "aot-s3",
        "title": "Attack on Titan Season 3",
        "year": 2018,
        "type": "Anime"
      },
      {
        "id": "aot-final",
        "title": "Attack on Titan: The Final Season",
        "year": 2020,
        "type": "Anime"
      }
    ],
    "sourceAttribution": "Hajime Isayama / Kodansha / WIT Studio / MAPPA"
  },
  {
    "id": "monkey-d-luffy",
    "slug": "monkey-d-luffy",
    "name": "Monkey D. Luffy",
    "realName": "Monkey D. Luffy (モンキー・D・ルフィ)",
    "universeId": "one-piece",
    "universeName": "One Piece",
    "aliases": [
      "Straw Hat Luffy",
      "Fifth Emperor of the Sea",
      "Emperor of the Sea (Yonko)",
      "Sun God Nika",
      "Warrior of Liberation"
    ],
    "portrait": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80",
    "backgroundImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Mythical Zoan Devil Fruit Eater)",
    "affiliations": [
      "Straw Hat Pirates",
      "Straw Hat Grand Fleet",
      "Ninja-Pirate-Mink-Samurai Alliance",
      "Worst Generation"
    ],
    "firstAppearance": "One Piece Romance Dawn (Chapter 1, 1997)",
    "occupation": "Captain of the Straw Hat Pirates, Emperor of the Sea",
    "stats": {
      "power": 98,
      "intelligence": 75,
      "durability": 100,
      "speed": 96,
      "combat": 97
    },
    "slides": [
      {
        "title": "Sailing the Grand Line aboard the Thousand Sunny",
        "subtitle": "The Ship of the Future Pirate King",
        "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
        "tag": "MARITIME ADVENTURE",
        "caption": "Crafted from the legendary Treasure Tree Adam by Franky, the Thousand Sunny carries the crew through the New World toward Laugh Tale."
      },
      {
        "title": "Awakening of Gear 5: The Drums of Liberation",
        "subtitle": "Roof of Onigashima against Kaido",
        "image": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80",
        "tag": "GOD-TIER AWAKENING",
        "caption": "With his heartbeat echoing the legendary Drums of Liberation, Luffy transcends reality into Sun God Nika, turning lightning and ground into rubber."
      },
      {
        "title": "The Summit War of Marineford",
        "subtitle": "Infiltration of the Navy Headquarters",
        "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
        "tag": "DEFINING SAGA",
        "caption": "Falling from the sky into the clash between Whitebeard and the World Government, Luffy risked his life to rescue his sworn brother Portgas D. Ace."
      }
    ],
    "weapons": [
      {
        "name": "Nidai Kitetsu (Temporary)",
        "type": "Cursed Katana",
        "desc": "One of the 21 Great Grade Swords wielded playfully during the Wano Country opening."
      },
      {
        "name": "Straw Hat",
        "type": "Inherited Treasure",
        "desc": "A sacred keepsake passed from Gol D. Roger to Shanks, and finally to Luffy."
      }
    ],
    "abilities": [
      "Mythical Zoan Devil Fruit: Hito Hito no Mi, Model: Nika",
      "Gear Transformations (Gear 2nd, 3rd, 4th Bounce-Man/Snake-Man, Gear 5th)",
      "Advanced Conqueror's Haki Infusion (Haoshoku Haki)",
      "Advanced Armament & Observation Haki (Future Sight)",
      "Toon Force & Reality-Bending Rubberizing Transmutation"
    ],
    "weaknesses": [
      "Total Paralysis and energy drain upon contact with Seastone or seawater",
      "Extreme vulnerability to piercing and slashing weapons in standard rubber form",
      "Insatiable appetite causing rapid exhaustion if food is unavailable"
    ],
    "biography": "Raised in Foosha Village on Dawn Island, Monkey D. Luffy accidentally ate the Mythical Zoan Devil Fruit, turning his body into rubber. Inspired by his savior 'Red-Haired' Shanks, Luffy set to sea alone in a small dinghy to assemble a loyal crew and uncover the legendary treasure left behind by Gol D. Roger to become the freest man on the seas: the Pirate King.",
    "relationships": [
      {
        "name": "Roronoa Zoro",
        "relation": "First Mate, Swordsman & Right Hand"
      },
      {
        "name": "Portgas D. Ace",
        "relation": "Sworn Older Brother & Whitebeard Commander"
      },
      {
        "name": "Sabo",
        "relation": "Sworn Brother & Chief of Staff of the Revolutionary Army"
      },
      {
        "name": "Red-Haired Shanks",
        "relation": "Idol, Savior & Mentor"
      },
      {
        "name": "Monkey D. Dragon",
        "relation": "Father & Supreme Commander of the Revolutionary Army"
      }
    ],
    "appearances": [
      {
        "id": "op-anime",
        "title": "One Piece TV Anime Series",
        "year": 1999,
        "type": "Anime"
      },
      {
        "id": "op-film-red",
        "title": "One Piece Film: Red",
        "year": 2022,
        "type": "Movie"
      },
      {
        "id": "op-manga",
        "title": "One Piece Serialized Manga",
        "year": 1997,
        "type": "Manga"
      }
    ],
    "sourceAttribution": "Eiichiro Oda / Shueisha / Toei Animation"
  },
  {
    "id": "harry-potter",
    "slug": "harry-potter",
    "name": "Harry Potter",
    "realName": "Harry James Potter",
    "universeId": "wizarding-world",
    "universeName": "Wizarding World",
    "aliases": [
      "The Boy Who Lived",
      "The Chosen One",
      "Master of Death",
      "Head of the Auror Office",
      "Triwizard Champion"
    ],
    "portrait": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1000&q=80",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Half-Blood Wizard)",
    "affiliations": [
      "Order of the Phoenix",
      "Dumbledore's Army",
      "Gryffindor House",
      "Ministry of Magic Auror Office"
    ],
    "firstAppearance": "Harry Potter and the Philosopher's Stone (1997)",
    "occupation": "Head of Magical Law Enforcement, Auror",
    "stats": {
      "power": 88,
      "intelligence": 85,
      "durability": 89,
      "speed": 92,
      "combat": 91
    },
    "slides": [
      {
        "title": "Hogwarts Castle & The Great Hall",
        "subtitle": "Sanctuary of Magic and Seven Years of Lore",
        "image": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1400&q=80",
        "tag": "ORIGIN REALM",
        "caption": "The ancient Scottish highlands fortress where Harry found his first true home, studied defensive charms, and united Gryffindor house."
      },
      {
        "title": "The Deathly Hallows",
        "subtitle": "Cloak of Invisibility, Resurrection Stone, Elder Wand",
        "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
        "tag": "ANCIENT RELICS",
        "caption": "The three mythical artifacts of Death. Harry became the true Master of Death not by conquering it, but by accepting mortality for others."
      },
      {
        "title": "The Battle of Hogwarts (1998)",
        "subtitle": "The Final Confrontation in the Courtyard",
        "image": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1400&q=80",
        "tag": "HISTORIC CLIMAX",
        "caption": "Standing in the ruined castle courtyard at dawn, Harry cast his signature Expelliarmus against Voldemort's Killing Curse, ending the Second Wizarding War."
      }
    ],
    "weapons": [
      {
        "name": "Holly & Phoenix Feather Wand",
        "type": "Primary Wand",
        "desc": "11 inches, supple, containing a tail feather from Dumbledore's phoenix Fawkes; twin core to Voldemort's wand."
      },
      {
        "name": "Cloak of Invisibility",
        "type": "Deathly Hallow",
        "desc": "Flawless, never-fading woven cloak that conceals the wearer entirely from magical and mortal detection."
      },
      {
        "name": "Sword of Godric Gryffindor",
        "type": "Goblin-Wrought Relic",
        "desc": "Imbibed with basilisk venom, capable of destroying Voldemort's Horcruxes."
      }
    ],
    "abilities": [
      "Mastery of Defense Against the Dark Arts & Wand Dueling",
      "Corporeal Patronus Charm (Prancing Stag Projection)",
      "Unrivaled Aerial Broom Flight & Quidditch Seeker Instincts",
      "Parseltongue Serpent Telepathy (Formerly)",
      "Occulmency & Mental Connection Resistance"
    ],
    "weaknesses": [
      "Tendency toward impulsive heroism ('saving people thing')",
      "Mortal human physical constitution without magical defensive shields"
    ],
    "biography": "Orphaned as an infant after Lord Voldemort murdered his parents, Harry survived through his mother's ancient sacrificial protection, leaving him with a lightning bolt scar. On his eleventh birthday, he discovered his magical heritage and entered Hogwarts School of Witchcraft and Wizardry. Over seven tumultuous years, Harry uncovered the truth of the Deathly Hallows and Horcruxes, ultimately defeating Voldemort and bringing peace to the Wizarding World.",
    "relationships": [
      {
        "name": "Hermione Granger",
        "relation": "Closest Friend & Intellectual Anchor"
      },
      {
        "name": "Ron Weasley",
        "relation": "Best Friend & Sworn Brother"
      },
      {
        "name": "Ginny Weasley",
        "relation": "Wife & Professional Chaser"
      },
      {
        "name": "Albus Dumbledore",
        "relation": "Headmaster & Guiding Mentor"
      },
      {
        "name": "Sirius Black",
        "relation": "Godfather & Padfoot"
      }
    ],
    "appearances": [
      {
        "id": "hp-1",
        "title": "Harry Potter and the Sorcerer's Stone",
        "year": 2001,
        "type": "Movie"
      },
      {
        "id": "hp-3",
        "title": "Harry Potter and the Prisoner of Azkaban",
        "year": 2004,
        "type": "Movie"
      },
      {
        "id": "hp-7-2",
        "title": "Harry Potter and the Deathly Hallows - Part 2",
        "year": 2011,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "J.K. Rowling / Warner Bros. Entertainment Inc."
  },
  {
    "id": "doctor-strange",
    "slug": "doctor-strange-stephen-strange",
    "name": "Doctor Strange",
    "realName": "Dr. Stephen Vincent Strange",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "Master of the Mystic Arts",
      "Former Sorcerer Supreme",
      "Defender Strange"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b2/Doctor_Strange_MoM_Profile.jpeg/revision/latest?cb=20231021153337",
    "backgroundImage": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/8/8b/DrStrangePoster2.jpg/revision/latest/scale-to-width-down/810?cb=20160724020506",
    "species": "Human (Mystic Sorcerer)",
    "affiliations": [
      "Masters of the Mystic Arts",
      "Avengers",
      "Sanctum Sanctorum"
    ],
    "firstAppearance": "Doctor Strange (2016)",
    "occupation": "Master of the New York Sanctum, Former Neurosurgeon",
    "stats": {
      "power": 97,
      "intelligence": 96,
      "durability": 78,
      "speed": 84,
      "combat": 88
    },
    "slides": [
      {
        "title": "Kamar-Taj & Mystic Enlightenment",
        "subtitle": "Apprenticeship Under the Ancient One",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b2/Doctor_Strange_MoM_Profile.jpeg/revision/latest?cb=20231021153337",
        "tag": "MYSTIC ORIGIN",
        "caption": "After a devastating car crash ended his surgical career, Strange journeyed to Kathmandu and unlocked the Eldritch Light and Astral Dimension."
      },
      {
        "title": "Bargaining with Dormammu",
        "subtitle": "Time Loop Over the Dark Dimension",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/8/8b/DrStrangePoster2.jpg/revision/latest/scale-to-width-down/810?cb=20160724020506",
        "tag": "TIME STONE MASTERY",
        "caption": "Using the Eye of Agamotto, Strange trapped the ruler of the Dark Dimension in an endless temporal loop until Earth was spared."
      }
    ],
    "weapons": [
      {
        "name": "Cloak of Levitation",
        "type": "Sentient Mystic Relic",
        "desc": "Ancient relic granting autonomous flight, defensive shielding, and tactical combat assistance."
      },
      {
        "name": "Eye of Agamotto",
        "type": "Mystic Amulet",
        "desc": "Sanctum relic forged to safely house and channel the Time Stone."
      },
      {
        "name": "Sling Ring",
        "type": "Dimensional Conduit",
        "desc": "Two-fingered mystic ring opening glowing interdimensional and planetary portals."
      }
    ],
    "abilities": [
      "Eldritch Magic & Mandala Shield Conjuration",
      "Mirror Dimension & Astral Projection",
      "Interdimensional Portal Teleportation",
      "Photographic Eidetic Memory & Surgical Precision",
      "Multiversal Spellcasting & Winds of Watoomb"
    ],
    "weaknesses": [
      "Mortal human durability when caught off-guard without shields",
      "Arrogance and willingness to risk dangerous forbidden spells"
    ],
    "biography": "Once an arrogant world-renowned neurosurgeon, Stephen Strange lost the fine motor control of his hands in a violent accident. Seeking healing in Kamar-Taj, he became the greatest Master of the Mystic Arts, defending Earth against Dormammu, Thanos, and multiversal incursions.",
    "relationships": [
      {
        "name": "Wong",
        "relation": "Sorcerer Supreme & Trusted Confidant"
      },
      {
        "name": "The Ancient One",
        "relation": "Master & Predecessor"
      },
      {
        "name": "Christine Palmer",
        "relation": "Former Colleague & Loved One"
      },
      {
        "name": "Tony Stark",
        "relation": "Ally on Titan"
      }
    ],
    "appearances": [
      {
        "id": "doctor-strange-2016",
        "title": "Doctor Strange",
        "year": 2016,
        "type": "Movie"
      },
      {
        "id": "avengers-endgame",
        "title": "Avengers: Endgame",
        "year": 2019,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Studios / Marvel Comics"
  },
  {
    "id": "doctor-doom",
    "slug": "doctor-doom-victor-von-doom",
    "name": "Doctor Doom",
    "realName": "Victor von Doom",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "Monarch of Latveria",
      "God Emperor Doom",
      "The Armored Sorcerer",
      "Infamous Iron Man"
    ],
    "portrait": "https://static.wikia.nocookie.net/marveldatabase/images/8/8a/Victor_von_Doom_%28Earth-616%29_from_Captain_America_Vol_14_16_001.jpg/revision/latest?cb=20261102192638",
    "backgroundImage": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Cybernetic Sorcerer-Scientist)",
    "affiliations": [
      "Kingdom of Latveria",
      "Cabal",
      "Future Foundation (Former)"
    ],
    "firstAppearance": "The Fantastic Four #5 (1962)",
    "occupation": "Absolute Monarch of Latveria, Scientist & Sorcerer",
    "stats": {
      "power": 98,
      "intelligence": 100,
      "durability": 95,
      "speed": 82,
      "combat": 92
    },
    "slides": [
      {
        "title": "Castle Doom in Doomstadt",
        "subtitle": "Sovereign Throne of Latveria",
        "image": "https://static.wikia.nocookie.net/marveldatabase/images/8/8a/Victor_von_Doom_%28Earth-616%29_from_Captain_America_Vol_14_16_001.jpg/revision/latest?cb=20261102192638",
        "tag": "SOVEREIGN CITADEL",
        "caption": "From his fortified Latverian castle, Victor von Doom commands legions of Doombots and blends bleeding-edge robotics with dark arcane lore."
      },
      {
        "title": "Triumph and Torment",
        "subtitle": "Alliance with Doctor Strange",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b2/Doctor_Strange_MoM_Profile.jpeg/revision/latest?cb=20231021153337",
        "tag": "ARCANE RIVALRY",
        "caption": "Finishing second only to Stephen Strange in a mystical contest, Doom compelled the Sorcerer Supreme to descend into Mephisto's realm to free his mother's soul."
      }
    ],
    "weapons": [
      {
        "name": "Titanium Battle Armor",
        "type": "Nuclear-Powered Exoskeleton",
        "desc": "Arcane-reinforced armor housing force fields, concussion blasts, time-platform circuits, and splinter of the True Cross."
      },
      {
        "name": "Doombots",
        "type": "Autonomous Android Legion",
        "desc": "Perfect robotic doubles capable of acting as decoys, diplomats, and enforcers."
      }
    ],
    "abilities": [
      "Supreme Genius Intellect (Rivaling Reed Richards & Tony Stark)",
      "Grand Master of Black Arts & Mystic Sorcery",
      "Ovoid Mind Transfer Technique",
      "Time Platform & Multiversal Energy Siphoning",
      "Unbreakable Iron Will & Diplomatic Immunity"
    ],
    "weaknesses": [
      "Colossal ego and obsession with proving superiority over Reed Richards",
      "Refusal to acknowledge personal failure"
    ],
    "biography": "Born in a Romani camp in Latveria, Victor von Doom mastered both hyper-advanced science and ancient sorcery after an experiment scarred his face. Forging his iconic iron mask and green cloak, he overthrew Latveria's tyrant to rule as a feared yet fiercely protective sovereign, standing as one of Marvel's most formidable threats—capable of rivaling cosmic gods and Doctor Strange alike.",
    "relationships": [
      {
        "name": "Reed Richards",
        "relation": "Arch-Rival"
      },
      {
        "name": "Doctor Strange",
        "relation": "Arcane Rival & Occasional Ally"
      },
      {
        "name": "Valeria Richards",
        "relation": "Goddaughter"
      }
    ],
    "appearances": [
      {
        "id": "avengers-endgame",
        "title": "Avengers: Doomsday (Multiverse Saga)",
        "year": 2026,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Entertainment / Stan Lee & Jack Kirby"
  },
  {
    "id": "captain-america",
    "slug": "captain-america-steve-rogers",
    "name": "Captain America",
    "realName": "Steven Grant Rogers",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "The First Avenger",
      "Cap",
      "Nomad",
      "Man Out of Time"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/Captain_America_Infobox.jpg/revision/latest?cb=20261124063745",
    "backgroundImage": "https://images.unsplash.com/photo-1635863138275-d9b33299680b?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Super-Soldier)",
    "affiliations": [
      "Avengers",
      "S.H.I.E.L.D.",
      "Howling Commandos"
    ],
    "firstAppearance": "Captain America: The First Avenger (2011)",
    "occupation": "Field Commander of the Avengers, Former U.S. Army Captain",
    "stats": {
      "power": 84,
      "intelligence": 86,
      "durability": 88,
      "speed": 85,
      "combat": 98
    },
    "slides": [
      {
        "title": "Wielding Mjolnir at the Battle of Earth",
        "subtitle": "Worthy of the Thunder God's Hammer",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/Captain_America_Infobox.jpg/revision/latest?cb=20261124063745",
        "tag": "ICONIC MOMENT",
        "caption": "Standing alone before Thanos's army with a shattered shield, Steve Rogers summoned Mjolnir and uttered the battle cry: 'Avengers... Assemble.'"
      }
    ],
    "weapons": [
      {
        "name": "Vibranium Shield",
        "type": "Defensive & Thrown Disc",
        "desc": "Virtually indestructible Wakandan vibranium alloy shield absorbing all kinetic impact."
      }
    ],
    "abilities": [
      "Peak Super-Soldier Strength, Stamina & Reflexes",
      "Master Tactician & Battlefield Commander",
      "Expert Hand-to-Hand Martial Artist",
      "Accelerated Cellular Healing & Immunity to Intoxicants"
    ],
    "weaknesses": [
      "Mortal vulnerability to overwhelming cosmic attacks without shield",
      "Uncompromising loyalty to friends over institutional rules"
    ],
    "biography": "A frail young man from Brooklyn transformed by Dr. Abraham Erskine's Super-Soldier Serum during World War II, Steve Rogers sacrificed himself to stop HYDRA and awoke seventy years later in the 21st century to lead the Avengers.",
    "relationships": [
      {
        "name": "Tony Stark",
        "relation": "Co-Leader & Comrades-in-Arms"
      },
      {
        "name": "Bucky Barnes",
        "relation": "Lifelong Best Friend"
      },
      {
        "name": "Peggy Carter",
        "relation": "Wife & True Love"
      }
    ],
    "appearances": [
      {
        "id": "avengers-endgame",
        "title": "Avengers: Endgame",
        "year": 2019,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "thor",
    "slug": "thor-odinson",
    "name": "Thor Odinson",
    "realName": "Thor Odinson",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "God of Thunder",
      "Odinson",
      "King of Asgard",
      "Point Break"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2b/Thor_Infobox.jpg/revision/latest?cb=20261208131301",
    "backgroundImage": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80",
    "species": "Asgardian Deity",
    "affiliations": [
      "Avengers",
      "Asgard",
      "Guardians of the Galaxy (Former)"
    ],
    "firstAppearance": "Thor (2011)",
    "occupation": "Asgardian Warrior, Founding Avenger",
    "stats": {
      "power": 99,
      "intelligence": 78,
      "durability": 98,
      "speed": 90,
      "combat": 96
    },
    "slides": [
      {
        "title": "Arrival in Wakanda with Stormbreaker",
        "subtitle": "Bring Me Thanos!",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/2b/Thor_Infobox.jpg/revision/latest?cb=20261208131301",
        "tag": "GOD OF THUNDER",
        "caption": "Forging Stormbreaker in the dying star Nidavellir, Thor Bifrost-dropped into Wakanda and turned the tide of battle with raw lightning."
      }
    ],
    "weapons": [
      {
        "name": "Stormbreaker",
        "type": "Uru King's Battleaxe",
        "desc": "Dwarven axe capable of summoning the Bifrost and cleaving through a full Infinity Gauntlet blast."
      },
      {
        "name": "Mjolnir",
        "type": "Enchanted Uru Hammer",
        "desc": "Grants the power of Thor to whoever is worthy."
      }
    ],
    "abilities": [
      "Electrokinesis & Atmospheric Storm Manipulation",
      "Asgardian Godlike Strength & Longevity",
      "Bifrost Teleportation via Stormbreaker",
      "1,500+ Years of Battle-Hardened Combat Mastery"
    ],
    "weaknesses": [
      "Grief and survivor's guilt following the fall of Asgard",
      "Overconfidence in brute strength during early engagements"
    ],
    "biography": "The Asgardian God of Thunder and son of Odin, Thor learned humility during banishment to Earth and became one of the Avengers' mightiest champions, protecting the Nine Realms through Ragnarok and the Infinity War.",
    "relationships": [
      {
        "name": "Loki",
        "relation": "Adoptive Brother"
      },
      {
        "name": "Jane Foster",
        "relation": "Former Partner & Mighty Thor"
      },
      {
        "name": "Steve Rogers",
        "relation": "Worthy Ally"
      }
    ],
    "appearances": [
      {
        "id": "avengers-endgame",
        "title": "Avengers: Endgame",
        "year": 2019,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "scarlet-witch",
    "slug": "scarlet-witch-wanda-maximoff",
    "name": "Scarlet Witch",
    "realName": "Wanda Maximoff",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "The Scarlet Witch",
      "Harbinger of Chaos",
      "Nexus Being"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/60/Scarlet_Witch_Infobox.jpg/revision/latest?cb=20250203231704",
    "backgroundImage": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Chaos Magic Empowered)",
    "affiliations": [
      "Avengers (Former)",
      "Mount Wundagore"
    ],
    "firstAppearance": "Captain America: The Winter Soldier (2014)",
    "occupation": "Mythical Sorceress, Former Avenger",
    "stats": {
      "power": 100,
      "intelligence": 86,
      "durability": 82,
      "speed": 85,
      "combat": 84
    },
    "slides": [
      {
        "title": "The Westview Hex & Chaos Awakening",
        "subtitle": "Spontaneous Reality Creation",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/6/60/Scarlet_Witch_Infobox.jpg/revision/latest?cb=20250203231704",
        "tag": "CHAOS MAGIC",
        "caption": "Overcome with grief after losing Vision, Wanda unconsciously rewrote an entire town's reality and embraced her prophesied title as the Scarlet Witch."
      }
    ],
    "weapons": [
      {
        "name": "The Darkhold (Destroyed)",
        "type": "Cursed Grimoire",
        "desc": "Book of the Damned containing Dark Chaos Magic and Dreamwalking rituals."
      }
    ],
    "abilities": [
      "Chaos Magic & Spontaneous Reality Warping",
      "Telekinesis Strong Enough to Shatter Uru Metal",
      "Telepathic Mind Manipulation & Hex Casting",
      "Multiversal Dreamwalking"
    ],
    "weaknesses": [
      "Emotional instability triggered by profound loss",
      "Corruption by the Darkhold's dark influence"
    ],
    "biography": "Born in Sokovia with latent Chaos Magic amplified by the Mind Stone, Wanda Maximoff joined the Avengers before tragic losses pushed her to unlock the mythical powers of the Scarlet Witch, rewriting reality itself before sacrificing herself to destroy every Darkhold across the Multiverse.",
    "relationships": [
      {
        "name": "Vision",
        "relation": "Husband"
      },
      {
        "name": "Pietro Maximoff",
        "relation": "Twin Brother"
      },
      {
        "name": "Doctor Strange",
        "relation": "Mystic Adversary & Former Ally"
      }
    ],
    "appearances": [
      {
        "id": "avengers-endgame",
        "title": "Avengers: Endgame",
        "year": 2019,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "thanos",
    "slug": "thanos-mad-titan",
    "name": "Thanos",
    "realName": "Thanos of Titan",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "The Mad Titan",
      "Genghis Khan of the Universe",
      "Inevitable"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Thanos_Infobox.png/revision/latest?cb=20250119155740",
    "backgroundImage": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80",
    "species": "Titanian Eternal",
    "affiliations": [
      "Black Order",
      "Chitauri",
      "Outriders"
    ],
    "firstAppearance": "The Avengers (2012)",
    "occupation": "Galactic Warlord",
    "stats": {
      "power": 100,
      "intelligence": 95,
      "durability": 100,
      "speed": 84,
      "combat": 97
    },
    "slides": [
      {
        "title": "The Snap on Wakanda",
        "subtitle": "Completion of the Infinity Gauntlet",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/27/Thanos_Infobox.png/revision/latest?cb=20250119155740",
        "tag": "THE DECIMATION",
        "caption": "With all six Infinity Stones embedded in his Uru gauntlet, Thanos snapped his fingers to erase half of all life across the cosmos."
      }
    ],
    "weapons": [
      {
        "name": "Infinity Gauntlet",
        "type": "Dwarven Cosmic Harness",
        "desc": "Uru-metal gauntlet forged on Nidavellir to channel all six Infinity Stones."
      },
      {
        "name": "Double-Edged Sword",
        "type": "Heavy Titanian Blade",
        "desc": "Massive twin-bladed weapon capable of shattering Captain America's Vibranium shield."
      }
    ],
    "abilities": [
      "Overwhelming Titanian Strength (Surpassing the Hulk)",
      "Near-Invulnerable Physiology",
      "Master Galactic Strategist & Combat Tactician",
      "Infinity Stone Reality Dominance (with Gauntlet)"
    ],
    "weaknesses": [
      "Extreme physical recoil from using the full Infinity Gauntlet",
      "Fanatical Messiah complex blinding him to alternative solutions"
    ],
    "biography": "Haunted by the overpopulation collapse of his homeworld Titan, Thanos waged a relentless cosmic crusade to acquire the six Infinity Stones and wipe out half of all life in the universe, becoming the Avengers' deadliest adversary.",
    "relationships": [
      {
        "name": "Gamora",
        "relation": "Adoptive Daughter"
      },
      {
        "name": "Nebula",
        "relation": "Adoptive Daughter"
      },
      {
        "name": "Tony Stark",
        "relation": "Most Respected Rival"
      }
    ],
    "appearances": [
      {
        "id": "avengers-endgame",
        "title": "Avengers: Endgame",
        "year": 2019,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "loki",
    "slug": "loki-laufeyson",
    "name": "Loki Laufeyson",
    "realName": "Loki Laufeyson",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": [
      "God of Mischief",
      "God of Stories",
      "Prince of Asgard",
      "Variant L1130"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b5/Loki_Infobox.png/revision/latest?cb=20250203204518",
    "backgroundImage": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80",
    "species": "Frost Giant (Raised Asgardian)",
    "affiliations": [
      "Time Variance Authority",
      "Asgard"
    ],
    "firstAppearance": "Thor (2011)",
    "occupation": "Guardian of the Multiversal Yggdrasil Tree",
    "stats": {
      "power": 95,
      "intelligence": 94,
      "durability": 88,
      "speed": 84,
      "combat": 87
    },
    "slides": [
      {
        "title": "Ascension as the God of Stories",
        "subtitle": "Weaver of the Multiversal Loom",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/b/b5/Loki_Infobox.png/revision/latest?cb=20250203204518",
        "tag": "GLORIOUS PURPOSE",
        "caption": "Destroying the Temporal Loom, Loki grasped every dying timeline branch in his hands and reshaped them into the living Multiverse Tree at the End of Time."
      }
    ],
    "weapons": [
      {
        "name": "Twin Asgardian Daggers",
        "type": "Concealed Blades",
        "desc": "Signature dual blades paired with illusion duplicates."
      }
    ],
    "abilities": [
      "Time-Slipping & Temporal Chronokinesis",
      "Illusion Projection & Shapeshifting Sorcery",
      "Frost Giant Physical Resilience & Telekinesis",
      "Multiversal Timeline Sustenance"
    ],
    "weaknesses": [
      "Deep-seated desire for acceptance and belonging",
      "Solitude atop the Citadel at the End of Time"
    ],
    "biography": "Born a Frost Giant abandoned on Jotunheim and raised as Odin's son, Loki went from orchestrating the Chitauri invasion of New York to sacrificing himself at the TVA—ultimately ascending as the God of Stories who holds the entire Multiverse alive.",
    "relationships": [
      {
        "name": "Thor",
        "relation": "Adoptive Brother"
      },
      {
        "name": "Mobius M. Mobius",
        "relation": "Best Friend & TVA Partner"
      },
      {
        "name": "Sylvie",
        "relation": "Variant Counterpart"
      }
    ],
    "appearances": [
      {
        "id": "loki-series",
        "title": "Loki (Seasons 1 & 2)",
        "year": 2021,
        "type": "Series"
      }
    ],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "batman",
    "slug": "batman-bruce-wayne",
    "name": "Batman",
    "realName": "Bruce Wayne",
    "universeId": "dc-multiverse",
    "universeName": "DC Multiverse",
    "aliases": [
      "The Dark Knight",
      "The World's Greatest Detective",
      "The Caped Crusader"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvel_dc/images/9/9d/Batman_003.jpg/revision/latest?cb=20090114064958",
    "backgroundImage": "https://static.wikia.nocookie.net/batman/images/3/30/SpinMagAd.jpg/revision/latest?cb=20160216165714",
    "species": "Human",
    "affiliations": [
      "Justice League",
      "Bat-Family",
      "Wayne Enterprises"
    ],
    "firstAppearance": "Detective Comics #27 (1939)",
    "occupation": "Vigilante Protector of Gotham City, Billionaire Philanthropist",
    "stats": {
      "power": 72,
      "intelligence": 100,
      "durability": 80,
      "speed": 82,
      "combat": 99
    },
    "slides": [
      {
        "title": "Vigilante of Gotham's Skyline",
        "subtitle": "Symbol of Fear to Criminals",
        "image": "https://static.wikia.nocookie.net/marvel_dc/images/9/9d/Batman_003.jpg/revision/latest?cb=20090114064958",
        "tag": "DARK KNIGHT",
        "caption": "Patrolling Gotham's gargoyles from the Batcave, Bruce Wayne turns childhood trauma into relentless precision and tactical mastery."
      }
    ],
    "weapons": [
      {
        "name": "Batarangs & Utility Belt",
        "type": "Tactical Arsenal",
        "desc": "Custom grapnel guns, smoke pellets, EMP charges, and razor-edged throwing bat-shurikens."
      },
      {
        "name": "The Batmobile",
        "type": "Armored Interceptor",
        "desc": "Jet-powered pursuit vehicle outfitted with forensic uplinks and stealth plating."
      }
    ],
    "abilities": [
      "Mastery of 127+ Martial Arts Disciplines",
      "World's Greatest Forensic Detective & Strategist",
      "Peak Human Conditioning & Stealth Infiltration",
      "Contingency Planning Against Metahuman Threats"
    ],
    "weaknesses": [
      "Mortal human biology with no innate superpowers",
      "Strict moral code forbidding lethal force"
    ],
    "biography": "After witnessing the murder of his parents in Crime Alley, billionaire heir Bruce Wayne traveled the world to master every martial art, forensic science, and stealth discipline. Returning to Gotham as Batman, he became the cornerstone tactician of the Justice League.",
    "relationships": [
      {
        "name": "Alfred Pennyworth",
        "relation": "Surrogate Father & Butler"
      },
      {
        "name": "The Joker",
        "relation": "Arch-Nemesis"
      },
      {
        "name": "Superman",
        "relation": "Closest Ally & Justice League Co-Founder"
      }
    ],
    "appearances": [
      {
        "id": "the-dark-knight-2008",
        "title": "The Dark Knight",
        "year": 2008,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "DC Comics / Warner Bros."
  },
  {
    "id": "superman",
    "slug": "superman-clark-kent",
    "name": "Superman",
    "realName": "Kal-El / Clark Joseph Kent",
    "universeId": "dc-multiverse",
    "universeName": "DC Multiverse",
    "aliases": [
      "Man of Steel",
      "The Last Son of Krypton",
      "Man of Tomorrow"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvel_dc/images/1/14/Superman_0002.jpg/revision/latest?cb=20200524231003",
    "backgroundImage": "https://static.wikia.nocookie.net/marvel_dc/images/8/84/DC_Universe.jpg/revision/latest?cb=20070223192904",
    "species": "Kryptonian",
    "affiliations": [
      "Justice League",
      "Daily Planet",
      "House of El"
    ],
    "firstAppearance": "Action Comics #1 (1938)",
    "occupation": "Investigative Journalist, Protector of Earth",
    "stats": {
      "power": 100,
      "intelligence": 90,
      "durability": 100,
      "speed": 100,
      "combat": 89
    },
    "slides": [
      {
        "title": "Beacon of Hope Under a Yellow Sun",
        "subtitle": "Defender of Metropolis & Earth",
        "image": "https://static.wikia.nocookie.net/marvel_dc/images/1/14/Superman_0002.jpg/revision/latest?cb=20200524231003",
        "tag": "MAN OF STEEL",
        "caption": "Absorbing solar radiation from Earth's yellow sun, Kal-El wields godlike power tempered by his Kansas upbringing."
      }
    ],
    "weapons": [
      {
        "name": "Fortress of Solitude",
        "type": "Kryptonian Sanctuary",
        "desc": "Arctic crystal archive housing Kryptonian technology and knowledge."
      }
    ],
    "abilities": [
      "Solar-Charged Invulnerability & Limitless Strength",
      "Supersonic & Faster-Than-Light Flight",
      "Heat Vision, Freeze Breath & X-Ray Vision",
      "Super-Hearing & Micro-Vision"
    ],
    "weaknesses": [
      "Kryptonite Radiation",
      "Red Solar Radiation & Vulnerability to Magic"
    ],
    "biography": "Rocketed to Earth from the dying planet Krypton and raised by Jonathan and Martha Kent in Smallville, Kal-El became Superman—the enduring symbol of hope and co-founder of the Justice League.",
    "relationships": [
      {
        "name": "Lois Lane",
        "relation": "Wife & Daily Planet Reporter"
      },
      {
        "name": "Batman",
        "relation": "World's Finest Partner"
      },
      {
        "name": "Lex Luthor",
        "relation": "Arch-Nemesis"
      }
    ],
    "appearances": [
      {
        "id": "the-dark-knight-2008",
        "title": "Justice League Archives",
        "year": 1938,
        "type": "Comics"
      }
    ],
    "sourceAttribution": "DC Comics / Jerry Siegel & Joe Shuster"
  },
  {
    "id": "joker",
    "slug": "the-joker",
    "name": "The Joker",
    "realName": "Unknown",
    "universeId": "dc-multiverse",
    "universeName": "DC Multiverse",
    "aliases": [
      "Clown Prince of Crime",
      "The Jester of Genocide",
      "Mr. J"
    ],
    "portrait": "https://static.wikia.nocookie.net/marvel_dc/images/5/58/Joker_0003.jpg/revision/latest?cb=20140725171230",
    "backgroundImage": "https://static.wikia.nocookie.net/batman/images/3/30/SpinMagAd.jpg/revision/latest?cb=20160216165714",
    "species": "Human (Chemically Altered)",
    "affiliations": [
      "Injustice League",
      "Arkham Asylum Inmates"
    ],
    "firstAppearance": "Batman #1 (1940)",
    "occupation": "Criminal Mastermind & Agent of Chaos",
    "stats": {
      "power": 58,
      "intelligence": 96,
      "durability": 74,
      "speed": 68,
      "combat": 76
    },
    "slides": [
      {
        "title": "An Unstoppable Force Meets an Immovable Object",
        "subtitle": "Chaos Philosophy in Gotham",
        "image": "https://static.wikia.nocookie.net/marvel_dc/images/5/58/Joker_0003.jpg/revision/latest?cb=20140725171230",
        "tag": "ARCH-NEMESIS",
        "caption": "With no interest in wealth or territory, the Joker wages psychological war to prove anyone can snap after 'one bad day.'"
      }
    ],
    "weapons": [
      {
        "name": "Joker Venom",
        "type": "Chemical Toxin",
        "desc": "Lethal neurotoxin leaving victims frozen in a manic grin."
      },
      {
        "name": "Trick Arsenal",
        "type": "Weaponized Props",
        "desc": "Acid-spraying lapel flowers, razor playing cards, and joy-buzzer electrocuters."
      }
    ],
    "abilities": [
      "Genius-Level Chemical Engineering & Trap Design",
      "Unpredictable Psychological Warfare",
      "Immunity to Most Conventional Toxins & Fear Gas",
      "High Pain Tolerance"
    ],
    "weaknesses": [
      "Complete obsession with Batman",
      "Unstable narcissism"
    ],
    "biography": "Emerging from a fateful vat of Ace Chemicals, the Joker became Gotham's ultimate agent of anarchy. His eternal ideological clash with Batman defines the dark soul of the DC Multiverse.",
    "relationships": [
      {
        "name": "Batman",
        "relation": "Eternal Adversary"
      },
      {
        "name": "Harley Quinn",
        "relation": "Former Accomplice"
      }
    ],
    "appearances": [
      {
        "id": "the-dark-knight-2008",
        "title": "The Dark Knight",
        "year": 2008,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "DC Comics / Warner Bros."
  },
  {
    "id": "luke-skywalker",
    "slug": "luke-skywalker",
    "name": "Luke Skywalker",
    "realName": "Luke Skywalker",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "aliases": [
      "Red Five",
      "Master Skywalker",
      "Son of the Suns"
    ],
    "portrait": "https://static.wikia.nocookie.net/starwars/images/3/3d/LukeSkywalker.png/revision/latest?cb=20241221010122",
    "backgroundImage": "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Force-Sensitive)",
    "affiliations": [
      "Jedi Order",
      "Rebel Alliance",
      "Rogue Squadron"
    ],
    "firstAppearance": "Star Wars: Episode IV - A New Hope (1977)",
    "occupation": "Jedi Master, Rebel Commander",
    "stats": {
      "power": 96,
      "intelligence": 86,
      "durability": 84,
      "speed": 88,
      "combat": 95
    },
    "slides": [
      {
        "title": "Redemption Above Endor",
        "subtitle": "I am a Jedi, like my father before me.",
        "image": "https://static.wikia.nocookie.net/starwars/images/3/3d/LukeSkywalker.png/revision/latest?cb=20241221010122",
        "tag": "JEDI MASTER",
        "caption": "Throwing aside his green lightsaber, Luke refused the dark side and awakened the light still flickering inside Anakin Skywalker."
      }
    ],
    "weapons": [
      {
        "name": "Green Kyber Lightsaber",
        "type": "Jedi Weapon",
        "desc": "Custom lightsaber forged by Luke following his defeat on Cloud City."
      }
    ],
    "abilities": [
      "Immense Skywalker Force Potential",
      "Form V Lightsaber Mastery",
      "Force Projection Across Galactic Distances",
      "Ace X-Wing Starfighter Pilot"
    ],
    "weaknesses": [
      "Cybernetic right hand vulnerable to Force Lightning",
      "Deep emotional burden for the Jedi legacy"
    ],
    "biography": "A farmboy from Tatooine thrust into galactic rebellion, Luke Skywalker trained under Obi-Wan Kenobi and Yoda to defeat the Galactic Empire, redeem Darth Vader, and rebuild the Jedi Order.",
    "relationships": [
      {
        "name": "Darth Vader",
        "relation": "Father"
      },
      {
        "name": "Leia Organa",
        "relation": "Twin Sister"
      },
      {
        "name": "Obi-Wan Kenobi",
        "relation": "Mentor"
      }
    ],
    "appearances": [
      {
        "id": "sw-ep5",
        "title": "Star Wars: The Empire Strikes Back",
        "year": 1980,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Lucasfilm Ltd."
  },
  {
    "id": "obi-wan-kenobi",
    "slug": "obi-wan-kenobi",
    "name": "Obi-Wan Kenobi",
    "realName": "Obi-Wan Kenobi",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "aliases": [
      "Ben Kenobi",
      "The Negotiator",
      "General Kenobi"
    ],
    "portrait": "https://static.wikia.nocookie.net/starwars/images/4/4e/ObiWanHS-SWE.jpg/revision/latest?cb=20111115052816",
    "backgroundImage": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Force-Sensitive)",
    "affiliations": [
      "Jedi Order",
      "Jedi High Council",
      "Galactic Republic"
    ],
    "firstAppearance": "Star Wars: Episode IV - A New Hope (1977)",
    "occupation": "Jedi High Council Master & Clone Wars General",
    "stats": {
      "power": 92,
      "intelligence": 94,
      "durability": 84,
      "speed": 86,
      "combat": 97
    },
    "slides": [
      {
        "title": "Master of Form III: Soresu",
        "subtitle": "Unbreakable Defensive Bastion",
        "image": "https://static.wikia.nocookie.net/starwars/images/4/4e/ObiWanHS-SWE.jpg/revision/latest?cb=20111115052816",
        "tag": "JEDI COUNCIL",
        "caption": "Renowned as the Jedi Order's greatest defensive duelist, Kenobi defeated General Grievous and halted Anakin Skywalker on Mustafar."
      }
    ],
    "weapons": [
      {
        "name": "Blue Lightsaber",
        "type": "Jedi Weapon",
        "desc": "Precision-balanced hilt tuned for impenetrable Form III defense."
      }
    ],
    "abilities": [
      "Supreme Mastery of Form III (Soresu) Lightsaber Defense",
      "Jedi Mind Trick & Diplomatic Persuasion",
      "High-Level Force Telekinesis & Force Spirit Ascension"
    ],
    "weaknesses": [
      "Grief over the fall of his Padawan Anakin Skywalker",
      "Aging human physiology during Tatooine exile"
    ],
    "biography": "Padawan of Qui-Gon Jinn and mentor to both Anakin and Luke Skywalker, Obi-Wan Kenobi served as a legendary Jedi General during the Clone Wars before watching over Luke from Tatooine's sands.",
    "relationships": [
      {
        "name": "Darth Vader",
        "relation": "Former Padawan & Brother"
      },
      {
        "name": "Luke Skywalker",
        "relation": "Protégé"
      }
    ],
    "appearances": [
      {
        "id": "sw-ep5",
        "title": "Star Wars: The Empire Strikes Back",
        "year": 1980,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Lucasfilm Ltd."
  },
  {
    "id": "emperor-palpatine",
    "slug": "emperor-palpatine-darth-sidious",
    "name": "Emperor Palpatine",
    "realName": "Sheev Palpatine / Darth Sidious",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "aliases": [
      "Darth Sidious",
      "Dark Lord of the Sith",
      "The Emperor"
    ],
    "portrait": "https://static.wikia.nocookie.net/starwars/images/e/e2/Palpatine-CEUEEd.png/revision/latest?cb=20250105171652",
    "backgroundImage": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Sith Lord)",
    "affiliations": [
      "Sith Order",
      "Galactic Empire",
      "Sith Eternal"
    ],
    "firstAppearance": "Star Wars: Episode V - The Empire Strikes Back (1980)",
    "occupation": "Galactic Emperor, Dark Lord of the Sith",
    "stats": {
      "power": 100,
      "intelligence": 100,
      "durability": 80,
      "speed": 88,
      "combat": 94
    },
    "slides": [
      {
        "title": "Architect of Order 66",
        "subtitle": "Fall of the Galactic Republic",
        "image": "https://static.wikia.nocookie.net/starwars/images/e/e2/Palpatine-CEUEEd.png/revision/latest?cb=20250105171652",
        "tag": "SITH MASTERMIND",
        "caption": "Playing both sides of the Clone Wars, Sidious annihilated the Jedi Order in a single night and crowned himself Galactic Emperor."
      }
    ],
    "weapons": [
      {
        "name": "Electrum-Plated Sith Lightsabers",
        "type": "Dual Crimson Blades",
        "desc": "Phrik-alloy hilts concealed within his senator sleeves."
      }
    ],
    "abilities": [
      "Cataclysmic Force Lightning Storms",
      "Mastery of All Seven Lightsaber Forms",
      "Galaxy-Wide Political Manipulation & Sith Alchemy"
    ],
    "weaknesses": [
      "Arrogance and blind trust in his mastery over apprentices",
      "Physically frail cloned/aged vessel"
    ],
    "biography": "Secretly the Dark Lord Darth Sidious, Sheev Palpatine manipulated the Galactic Senate and engineered the Clone Wars to destroy the Jedi Order, corrupt Anakin Skywalker into Darth Vader, and rule the galaxy with absolute tyranny.",
    "relationships": [
      {
        "name": "Darth Vader",
        "relation": "Sith Apprentice"
      }
    ],
    "appearances": [
      {
        "id": "sw-ep5",
        "title": "Star Wars: The Empire Strikes Back",
        "year": 1980,
        "type": "Movie"
      }
    ],
    "sourceAttribution": "Lucasfilm Ltd."
  },
  {
    "id": "cha-hae-in",
    "slug": "cha-hae-in",
    "name": "Cha Hae-In",
    "realName": "Cha Hae-In (차해인)",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "aliases": [
      "The Dancer",
      "Vice-Master of the Hunters Guild",
      "S-Rank Swordswoman"
    ],
    "portrait": "https://static.wikia.nocookie.net/solo-leveling/images/9/91/Cha_Hae-In.png/revision/latest?cb=20240119133508",
    "backgroundImage": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (S-Rank Awakened Hunter)",
    "affiliations": [
      "Hunters Guild",
      "Ahjin Guild (Associate)"
    ],
    "firstAppearance": "Solo Leveling Chapter 55",
    "occupation": "S-Rank Fighter & Vice-Guild Master",
    "stats": {
      "power": 88,
      "intelligence": 84,
      "durability": 82,
      "speed": 94,
      "combat": 93
    },
    "slides": [
      {
        "title": "Sword Dance of Light",
        "subtitle": "Korea's Premier S-Rank Fighter",
        "image": "https://static.wikia.nocookie.net/solo-leveling/images/9/91/Cha_Hae-In.png/revision/latest?cb=20240119133508",
        "tag": "S-RANK HUNTER",
        "caption": "Sensitive to the foul odor of mana, Hae-In discovered Sung Jinwoo was the only hunter whose aura smelled clean and pure."
      }
    ],
    "weapons": [
      {
        "name": "Black Sword",
        "type": "S-Rank Magic Blade",
        "desc": "Forged from high-tier magic beast materials to endure Sword of Light strikes."
      }
    ],
    "abilities": [
      "Sword Dance (Hypersonic Rhythmic Slashes)",
      "Sword of Light (Mana-Infused Cleave)",
      "Mana Smell Sensory Perception"
    ],
    "weaknesses": [
      "Sensory overload from dense monster mana without a handkerchief",
      "Outclassed by Monarch-level entities"
    ],
    "biography": "The strongest female S-Rank hunter in South Korea and Vice-Master of the Hunters Guild, Cha Hae-In fought in the Jeju Island raid before eventually marrying Sung Jinwoo.",
    "relationships": [
      {
        "name": "Sung Jinwoo",
        "relation": "Husband & Sovereign"
      }
    ],
    "appearances": [
      {
        "id": "sl-manhwa",
        "title": "Solo Leveling (Webtoon)",
        "year": 2018,
        "type": "Manhwa"
      }
    ],
    "sourceAttribution": "Chugong / DUBU (Redice Studio)"
  },
  {
    "id": "igris",
    "slug": "igris-blood-red-commander",
    "name": "Igris",
    "realName": "Blood-Red Commander Igris",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "aliases": [
      "Blood-Red Commander",
      "Marshal Grade Shadow",
      "Knight of the Red Throne"
    ],
    "portrait": "https://static.wikia.nocookie.net/solo-leveling/images/d/d7/Igris22.jpeg/revision/latest?cb=20250130123238",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Shadow Soldier (Marshal Grade)",
    "affiliations": [
      "Shadow Army",
      "Ashborn's Guard (Former)"
    ],
    "firstAppearance": "Solo Leveling Chapter 38",
    "occupation": "Marshal of the Shadow Army",
    "stats": {
      "power": 96,
      "intelligence": 88,
      "durability": 94,
      "speed": 96,
      "combat": 98
    },
    "slides": [
      {
        "title": "Guardian of the Job-Change Throne",
        "subtitle": "The First Great Shadow Extraction",
        "image": "https://static.wikia.nocookie.net/solo-leveling/images/d/d7/Igris22.jpeg/revision/latest?cb=20250130123238",
        "tag": "SHADOW MARSHAL",
        "caption": "Originally Ashborn's loyal knight tasked with testing Jinwoo, Igris knelt when Jinwoo uttered 'Arise' on his final attempt."
      }
    ],
    "weapons": [
      {
        "name": "Demon King's Longsword",
        "type": "Lightning Greatsword",
        "desc": "Bestowed by Jinwoo, unleashing devastating crimson and white lightning arcs."
      }
    ],
    "abilities": [
      "Peerless Knightly Swordsmanship",
      "Telekinetic Ruler's Authority",
      "Immortal Shadow Regeneration"
    ],
    "weaknesses": [
      "Bound to the Shadow Monarch's total mana reserves"
    ],
    "biography": "Once a legendary knight serving Ashborn, Igris guarded the empty throne in Jinwoo's Job Change Quest before becoming his most chivalrous and trusted Shadow Marshal.",
    "relationships": [
      {
        "name": "Sung Jinwoo",
        "relation": "Liege & Shadow Monarch"
      },
      {
        "name": "Beru",
        "relation": "Fellow Shadow Marshal"
      }
    ],
    "appearances": [
      {
        "id": "sl-manhwa",
        "title": "Solo Leveling (Webtoon)",
        "year": 2018,
        "type": "Manhwa"
      }
    ],
    "sourceAttribution": "Chugong / DUBU (Redice Studio)"
  },
  {
    "id": "beru",
    "slug": "beru-ant-king",
    "name": "Beru",
    "realName": "The Ant King (베르)",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "aliases": [
      "Ant King of Jeju Island",
      "Marshal Grade Shadow",
      "My Liege's Devotee"
    ],
    "portrait": "https://static.wikia.nocookie.net/solo-leveling/images/1/1b/Beru0.jpg/revision/latest?cb=20250130140143",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Shadow Soldier (Marshal Grade Magic Beast)",
    "affiliations": [
      "Shadow Army"
    ],
    "firstAppearance": "Solo Leveling Chapter 97",
    "occupation": "Marshal of the Shadow Army",
    "stats": {
      "power": 98,
      "intelligence": 86,
      "durability": 95,
      "speed": 99,
      "combat": 96
    },
    "slides": [
      {
        "title": "Terror of the 4th Jeju Island Raid",
        "subtitle": "From Apex Predator to Loyal Marshal",
        "image": "https://static.wikia.nocookie.net/solo-leveling/images/1/1b/Beru0.jpg/revision/latest?cb=20250130140143",
        "tag": "JEJU CALAMITY",
        "caption": "After single-handedly slaughtering Japan's S-Rank hunters, Beru was humbled by Jinwoo and reborn as an intensely dramatic, hyper-loyal shadow marshal."
      }
    ],
    "weapons": [
      {
        "name": "Shadow Carapace & Claws",
        "type": "Natural Exoskeleton",
        "desc": "Razor-sharp claws capable of shredding S-Rank armor."
      }
    ],
    "abilities": [
      "Gluttony (Absorbing Skills & Memories by Consumption)",
      "Healing Magic & Poison Generation",
      "Supersonic Flight & Size Alteration"
    ],
    "weaknesses": [
      "Overly theatrical devotion to historical K-dramas and Sung Jinwoo"
    ],
    "biography": "Born as the ultimate weapon of the Jeju Island Ant Queen, Beru devastated an S-Rank coalition before being slain and extracted by Sung Jinwoo—becoming one of the Shadow Army's strongest Marshals.",
    "relationships": [
      {
        "name": "Sung Jinwoo",
        "relation": "Beloved Liege"
      },
      {
        "name": "Igris",
        "relation": "Fellow Shadow Marshal"
      }
    ],
    "appearances": [
      {
        "id": "sl-manhwa",
        "title": "Solo Leveling (Webtoon)",
        "year": 2018,
        "type": "Manhwa"
      }
    ],
    "sourceAttribution": "Chugong / DUBU (Redice Studio)"
  },
  {
    "id": "levi-ackerman",
    "slug": "levi-ackerman",
    "name": "Levi Ackerman",
    "realName": "Levi Ackerman (リヴァイ・アッカーマン)",
    "universeId": "attack-on-titan",
    "universeName": "Attack on Titan",
    "aliases": [
      "Humanity's Strongest Soldier",
      "Captain Levi",
      "Clean Freak"
    ],
    "portrait": "https://static.wikia.nocookie.net/shingekinokyojin/images/9/94/Levi_Ackerman_character_image.png/revision/latest?cb=20210410135001",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Ackerman Bloodline)",
    "affiliations": [
      "Survey Corps (Special Operations Squad)"
    ],
    "firstAppearance": "Attack on Titan Chapter 9",
    "occupation": "Captain of the Survey Corps",
    "stats": {
      "power": 91,
      "intelligence": 90,
      "durability": 88,
      "speed": 99,
      "combat": 100
    },
    "slides": [
      {
        "title": "The Spinning Slash in Shiganshina",
        "subtitle": "Dismantling the Beast Titan",
        "image": "https://static.wikia.nocookie.net/shingekinokyojin/images/9/94/Levi_Ackerman_character_image.png/revision/latest?cb=20210410135001",
        "tag": "SURVEY CORPS CAPTAIN",
        "caption": "Fulfilling Commander Erwin's final charge, Levi carved through an entire line of Titans to tear Zeke Yeager out of the Beast Titan's nape in seconds."
      }
    ],
    "weapons": [
      {
        "name": "ODM Gear & Ultrahard Blades",
        "type": "Omni-Directional Mobility",
        "desc": "Wielded with reverse-grip rotational slashing technique."
      }
    ],
    "abilities": [
      "Awakened Ackerman Superhuman Combat Instincts",
      "Unmatched ODM Aerial Maneuverability",
      "Ice-Cold Tactical Composure Under Siege"
    ],
    "weaknesses": [
      "Severe injuries suffered during the Thunder Spear explosion",
      "Grief over losing countless comrades"
    ],
    "biography": "Raised in Paradis's lawless Underground District by Kenny the Ripper, Levi joined Erwin Smith's Survey Corps and earned the title 'Humanity's Strongest Soldier' through unmatched Titan-slaying prowess.",
    "relationships": [
      {
        "name": "Erwin Smith",
        "relation": "Commander & Sworn Friend"
      },
      {
        "name": "Mikasa Ackerman",
        "relation": "Distant Ackerman Relative & Squadmate"
      },
      {
        "name": "Eren Yeager",
        "relation": "Former Ward"
      }
    ],
    "appearances": [
      {
        "id": "aot-anime",
        "title": "Attack on Titan",
        "year": 2013,
        "type": "Anime"
      }
    ],
    "sourceAttribution": "Hajime Isayama / Kodansha"
  },
  {
    "id": "mikasa-ackerman",
    "slug": "mikasa-ackerman",
    "name": "Mikasa Ackerman",
    "realName": "Mikasa Ackerman (ミカサ・アッカーマン)",
    "universeId": "attack-on-titan",
    "universeName": "Attack on Titan",
    "aliases": [
      "104th Top Graduate",
      "Heir of Hizuru"
    ],
    "portrait": "https://static.wikia.nocookie.net/shingekinokyojin/images/f/f7/Mikasa_Ackerman_character_image.png/revision/latest?cb=20210410131531",
    "backgroundImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Ackerman / Azumabito)",
    "affiliations": [
      "Survey Corps",
      "104th Training Corps"
    ],
    "firstAppearance": "Attack on Titan Chapter 1",
    "occupation": "Elite Scout Regiment Officer",
    "stats": {
      "power": 89,
      "intelligence": 84,
      "durability": 88,
      "speed": 96,
      "combat": 98
    },
    "slides": [
      {
        "title": "Ackerman Awakening",
        "subtitle": "This world is cruel, yet so beautiful.",
        "image": "https://static.wikia.nocookie.net/shingekinokyojin/images/f/f7/Mikasa_Ackerman_character_image.png/revision/latest?cb=20210410131531",
        "tag": "ELITE SCOUT",
        "caption": "Wrapped in the crimson scarf Eren gave her, Mikasa stood at the forefront of the Survey Corps and ultimately ended the Titan curse."
      }
    ],
    "weapons": [
      {
        "name": "ODM Gear & Thunder Spears",
        "type": "Anti-Titan Gear",
        "desc": "Dual steel blades paired with armor-piercing explosive lances."
      }
    ],
    "abilities": [
      "Ackerman Bloodline Superhuman Strength & Agility",
      "Mastery of ODM Gear & Thunder Spears",
      "Relentless Battlefield Focus"
    ],
    "weaknesses": [
      "Emotional conflict over Eren Yeager's path during the Rumbling"
    ],
    "biography": "Rescued by Eren Yeager as a child, Mikasa awakened her Ackerman heritage and graduated top of the 104th Cadet Corps, becoming one of Paradis's greatest warriors.",
    "relationships": [
      {
        "name": "Eren Yeager",
        "relation": "Adoptive Brother & Lifelong Love"
      },
      {
        "name": "Armin Arlert",
        "relation": "Childhood Friend"
      },
      {
        "name": "Levi Ackerman",
        "relation": "Captain & Clan Kin"
      }
    ],
    "appearances": [
      {
        "id": "aot-anime",
        "title": "Attack on Titan",
        "year": 2013,
        "type": "Anime"
      }
    ],
    "sourceAttribution": "Hajime Isayama / Kodansha"
  },
  {
    "id": "roronoa-zoro",
    "slug": "roronoa-zoro",
    "name": "Roronoa Zoro",
    "realName": "Roronoa Zoro (ロロノア・ゾロ)",
    "universeId": "one-piece",
    "universeName": "One Piece",
    "aliases": [
      "Pirate Hunter Zoro",
      "King of Hell",
      "Right Hand of the Pirate King"
    ],
    "portrait": "https://static.wikia.nocookie.net/onepiece/images/5/52/Roronoa_Zoro_Anime_Post_Timeskip_Infobox.png/revision/latest?cb=20241029161719",
    "backgroundImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    "species": "Human",
    "affiliations": [
      "Straw Hat Pirates",
      "Worst Generation"
    ],
    "firstAppearance": "One Piece Chapter 3",
    "occupation": "Swordsman & First Mate of the Straw Hat Pirates",
    "stats": {
      "power": 96,
      "intelligence": 78,
      "durability": 98,
      "speed": 92,
      "combat": 99
    },
    "slides": [
      {
        "title": "Nothing Happened at Thriller Bark",
        "subtitle": "Unwavering Loyalty to Luffy",
        "image": "https://static.wikia.nocookie.net/onepiece/images/5/52/Roronoa_Zoro_Anime_Post_Timeskip_Infobox.png/revision/latest?cb=20241029161719",
        "tag": "THREE-SWORD STYLE",
        "caption": "Absorbing all of Luffy's accumulated pain from Bartholomew Kuma, Zoro stood bloodied and unbroken on his feet."
      }
    ],
    "weapons": [
      {
        "name": "Wado Ichimonji, Enma & Sandai Kitetsu",
        "type": "Three Great Katanas",
        "desc": "Master-forged blades including Kozuki Oden's legendary Enma."
      }
    ],
    "abilities": [
      "Santoryu (Three-Sword Style) & Nine-Sword Asura Form",
      "Advanced Conqueror's & Armament Haki Infusion",
      "Superhuman Pain Endurance"
    ],
    "weaknesses": [
      "Comically atrocious sense of direction"
    ],
    "biography": "The first recruit of Monkey D. Luffy's crew, Roronoa Zoro trained under Dracule Mihawk to fulfill his childhood promise to Kuina and claim the title of World's Greatest Swordsman.",
    "relationships": [
      {
        "name": "Monkey D. Luffy",
        "relation": "Captain & Sworn Friend"
      },
      {
        "name": "Dracule Mihawk",
        "relation": "Mentor & Ultimate Rival"
      }
    ],
    "appearances": [
      {
        "id": "op-anime",
        "title": "One Piece",
        "year": 1999,
        "type": "Anime"
      }
    ],
    "sourceAttribution": "Eiichiro Oda / Shueisha"
  },
  {
    "id": "red-haired-shanks",
    "slug": "red-haired-shanks",
    "name": "Red-Haired Shanks",
    "realName": "Shanks (シャンクス)",
    "universeId": "one-piece",
    "universeName": "One Piece",
    "aliases": [
      "Red-Haired Shanks",
      "Killer of Observation Haki",
      "Emperor of the Sea"
    ],
    "portrait": "https://static.wikia.nocookie.net/onepiece/images/6/66/Shanks_Anime_Infobox.png/revision/latest?cb=20240829145447",
    "backgroundImage": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80",
    "species": "Human",
    "affiliations": [
      "Red Hair Pirates",
      "Four Emperors",
      "Roger Pirates (Former)"
    ],
    "firstAppearance": "One Piece Chapter 1",
    "occupation": "Captain of the Red Hair Pirates, Yonko",
    "stats": {
      "power": 99,
      "intelligence": 93,
      "durability": 90,
      "speed": 96,
      "combat": 98
    },
    "slides": [
      {
        "title": "Divine Departure (Kamusari)",
        "subtitle": "Inheritor of Gol D. Roger's Technique",
        "image": "https://static.wikia.nocookie.net/onepiece/images/6/66/Shanks_Anime_Infobox.png/revision/latest?cb=20240829145447",
        "tag": "YONKO",
        "caption": "Shattering the Kid Pirates in a single Conqueror's Haki slash, Shanks proved why he commands unmatched respect across the New World."
      }
    ],
    "weapons": [
      {
        "name": "Gryphon",
        "type": "Saber",
        "desc": "Preferred blade capable of clashing evenly with Whitebeard's bisento."
      }
    ],
    "abilities": [
      "Supreme Conqueror's Haki (Overwhelming Admirals from Miles Away)",
      "Observation Haki Killing & Future Sight",
      "Master Swordsmanship"
    ],
    "weaknesses": [
      "Missing left arm sacrificed to save young Luffy"
    ],
    "biography": "A former apprentice aboard Gol D. Roger's Oro Jackson, Shanks inspired Monkey D. Luffy to set sail and entrusted him with his prized straw hat before rising as one of the Four Emperors of the New World.",
    "relationships": [
      {
        "name": "Monkey D. Luffy",
        "relation": "Protégé & Idol"
      },
      {
        "name": "Gol D. Roger",
        "relation": "Late Captain"
      }
    ],
    "appearances": [
      {
        "id": "op-anime",
        "title": "One Piece",
        "year": 1999,
        "type": "Anime"
      }
    ],
    "sourceAttribution": "Eiichiro Oda / Shueisha"
  },
  {
    "id": "albus-dumbledore",
    "slug": "albus-dumbledore",
    "name": "Albus Dumbledore",
    "realName": "Albus Percival Wulfric Brian Dumbledore",
    "universeId": "wizarding-world",
    "universeName": "Wizarding World",
    "aliases": [
      "Headmaster of Hogwarts",
      "Chief Warlock of the Wizengamot",
      "Supreme Mugwump"
    ],
    "portrait": "https://static.wikia.nocookie.net/harrypotter/images/8/8c/Albus_Dumbledore_-_Richard_Harris_profile.jpg/revision/latest?cb=20180510170158",
    "backgroundImage": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Half-Blood Wizard)",
    "affiliations": [
      "Hogwarts School of Witchcraft and Wizardry",
      "Order of the Phoenix"
    ],
    "firstAppearance": "Harry Potter and the Philosopher's Stone (1997)",
    "occupation": "Headmaster of Hogwarts",
    "stats": {
      "power": 98,
      "intelligence": 100,
      "durability": 78,
      "speed": 84,
      "combat": 95
    },
    "slides": [
      {
        "title": "Master of the Elder Wand",
        "subtitle": "Defeating Gellert Grindelwald (1945)",
        "image": "https://static.wikia.nocookie.net/harrypotter/images/8/8c/Albus_Dumbledore_-_Richard_Harris_profile.jpg/revision/latest?cb=20180510170158",
        "tag": "GRAND SORCERER",
        "caption": "Widely regarded as the greatest wizard of the modern age, Dumbledore defended Hogwarts and orchestrated the downfall of Voldemort's Horcruxes."
      }
    ],
    "weapons": [
      {
        "name": "The Elder Wand",
        "type": "Deathly Hallow",
        "desc": "The unbeatable wand won from Gellert Grindelwald in 1945."
      }
    ],
    "abilities": [
      "Mastery of Transfiguration, Charms & Wandless Magic",
      "Master Legilimens & Occlumens",
      "Grand Strategy Across Two Wizarding Wars"
    ],
    "weaknesses": [
      "Mortal age and lingering curse from Marvolo Gaunt's ring"
    ],
    "biography": "Founder of the Order of the Phoenix and beloved Headmaster of Hogwarts, Albus Dumbledore guided Harry Potter from infancy and laid the intricate plan to destroy Lord Voldemort's immortality.",
    "relationships": [
      {
        "name": "Harry Potter",
        "relation": "Mentor & Protector"
      },
      {
        "name": "Lord Voldemort",
        "relation": "Former Student & Nemesis"
      }
    ],
    "appearances": [
      {
        "id": "hp-book1",
        "title": "Harry Potter and the Philosopher's Stone",
        "year": 1997,
        "type": "Book"
      }
    ],
    "sourceAttribution": "J.K. Rowling / Warner Bros."
  },
  {
    "id": "lord-voldemort",
    "slug": "lord-voldemort-tom-riddle",
    "name": "Lord Voldemort",
    "realName": "Tom Marvolo Riddle",
    "universeId": "wizarding-world",
    "universeName": "Wizarding World",
    "aliases": [
      "He-Who-Must-Not-Be-Named",
      "The Dark Lord",
      "Heir of Slytherin"
    ],
    "portrait": "https://static.wikia.nocookie.net/harrypotter/images/9/97/Voldemort_Headshot_DHF1.png/revision/latest?cb=20161203031453",
    "backgroundImage": "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80",
    "species": "Human (Horcrux-Fractured Wizard)",
    "affiliations": [
      "Death Eaters",
      "Slytherin House (Former)"
    ],
    "firstAppearance": "Harry Potter and the Philosopher's Stone (1997)",
    "occupation": "Supreme Leader of the Death Eaters",
    "stats": {
      "power": 98,
      "intelligence": 96,
      "durability": 84,
      "speed": 85,
      "combat": 94
    },
    "slides": [
      {
        "title": "The Quest for Immortality",
        "subtitle": "Creator of Seven Horcruxes",
        "image": "https://static.wikia.nocookie.net/harrypotter/images/9/97/Voldemort_Headshot_DHF1.png/revision/latest?cb=20161203031453",
        "tag": "THE DARK LORD",
        "caption": "Splitting his soul across seven dark vessels, Tom Riddle cast a shadow of terror over Wizarding Britain for decades."
      }
    ],
    "weapons": [
      {
        "name": "Yew & Phoenix Feather Wand",
        "type": "13.5 Inch Wand",
        "desc": "Twin core to Harry Potter's wand; feared across Europe."
      }
    ],
    "abilities": [
      "Unmatched Dark Arts Mastery & Unforgivable Curses",
      "Unsupported Flight & Parseltongue",
      "Horcrux Soul-Anchor Immortality"
    ],
    "weaknesses": [
      "Inability to comprehend love and sacrificial magic",
      "Dependence on surviving Horcruxes"
    ],
    "biography": "Once a brilliant Slytherin prodigy at Hogwarts, Tom Riddle became Lord Voldemort—splitting his soul into Horcruxes to conquer death until Harry Potter and the Order of the Phoenix destroyed his anchors and defeated him.",
    "relationships": [
      {
        "name": "Harry Potter",
        "relation": "Prophesied Nemesis"
      },
      {
        "name": "Albus Dumbledore",
        "relation": "Most Feared Opponent"
      }
    ],
    "appearances": [
      {
        "id": "hp-book1",
        "title": "Harry Potter and the Philosopher's Stone",
        "year": 1997,
        "type": "Book"
      }
    ],
    "sourceAttribution": "J.K. Rowling / Warner Bros."
  },
  {
    "id": "fang-yuan",
    "slug": "fang-yuan-reverend-insanity",
    "name": "Fang Yuan",
    "realName": "Gu Yue Fang Yuan (古月方源)",
    "universeId": "reverend-insanity",
    "universeName": "Reverend Insanity (Gu World)",
    "aliases": [
      "Great Love Immortal Venerable",
      "Heaven Refining Demon Venerable",
      "Little Beast King",
      "Liu Guan Yi"
    ],
    "portrait": "https://static.wikia.nocookie.net/reverend-insanity/images/2/23/Fang_Yuan_2.png/revision/latest/scale-to-width-down/800?cb=20260630200735",
    "backgroundImage": "https://static.wikia.nocookie.net/reverend-insanity/images/a/a4/Spring_Autumn_Cicada.png/revision/latest/scale-to-width-down/1200?cb=20260703191039",
    "species": "Otherworldly Demon / Rank 9 Gu Venerable",
    "affiliations": [
      "Great Love Alliance",
      "Shadow Sect (Leader)",
      "Heaven and Earth Great Love Alliance"
    ],
    "firstAppearance": "Reverend Insanity Chapter 1",
    "occupation": "Rank 9 Refinement Path Venerable",
    "stats": {
      "power": 100,
      "intelligence": 100,
      "durability": 97,
      "speed": 96,
      "combat": 98
    },
    "slides": [
      {
        "title": "Rebirth via Spring Autumn Cicada",
        "subtitle": "500 Years of Ruthless Experience",
        "image": "https://static.wikia.nocookie.net/reverend-insanity/images/2/23/Fang_Yuan_2.png/revision/latest/scale-to-width-down/800?cb=20260630200735",
        "tag": "DEMON VENERABLE",
        "caption": "Cornered by righteous sects after 500 years of struggle, Fang Yuan detonated Spring Autumn Cicada to return to his youth on Qing Mao Mountain."
      },
      {
        "title": "Shattering Fate Gu",
        "subtitle": "The Fate War at Heavenly Court",
        "image": "https://static.wikia.nocookie.net/reverend-insanity/images/a/a4/Spring_Autumn_Cicada.png/revision/latest/scale-to-width-down/1200?cb=20260703191039",
        "tag": "HISTORIC TURNING POINT",
        "caption": "Carrying the inheritance of Red Lotus and Spectral Soul, Fang Yuan destroyed Fate Gu and ascended as Rank 9 Heaven Refining Demon Venerable."
      }
    ],
    "weapons": [
      {
        "name": "Spring Autumn Cicada",
        "type": "Rank 6–7 Time Path Immortal Gu",
        "desc": "Mystical Gu enabling consciousness to swim upstream against the River of Time."
      },
      {
        "name": "Sovereign Immortal Fetus Gu",
        "type": "Rank 9 Body-Refining Gu",
        "desc": "Grants a non-conflicting Sovereign Immortal Aperture capable of cultivating all paths."
      }
    ],
    "abilities": [
      "Grandmaster & Supreme Grandmaster Attainment Across Multiple Gu Paths",
      "Sovereign Immortal Body (Zero Dao Mark Conflict)",
      "Reverse Flow Protection Seal & Myriad Self Killer Move",
      "Unshakeable Pragmatism & 500 Years of Scheming Wisdom"
    ],
    "weaknesses": [
      "Constant tribulations and hostility from every superpower in the Five Regions",
      "Heaven's Will actively orchestrating calamities against his existence"
    ],
    "biography": "A transmigrator from Earth who endured 500 brutal years in the Gu World before regressing with the Spring Autumn Cicada, Fang Yuan discarded all sentiment, morality, and vanity in pursuit of one singular goal: eternal life. Through sheer cunning and willpower, he shattered Fate Gu and ascended to Rank 9 Venerable.",
    "relationships": [
      {
        "name": "Bai Ning Bing",
        "relation": "Treacherous Partner & Worthy Adversary"
      },
      {
        "name": "Red Lotus Demon Venerable",
        "relation": "Inheritor Benefactor"
      }
    ],
    "appearances": [
      {
        "id": "reverend-insanity-novel",
        "title": "Reverend Insanity (Gu Zhen Ren)",
        "year": 2012,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Gu Zhen Ren / Qidian"
  },
  {
    "id": "bai-ning-bing",
    "slug": "bai-ning-bing",
    "name": "Bai Ning Bing",
    "realName": "Bai Ning Bing (白凝冰)",
    "universeId": "reverend-insanity",
    "universeName": "Reverend Insanity (Gu World)",
    "aliases": [
      "Northern Dark Ice Soul Physique",
      "White Dragon General",
      "Bai Clan Genius"
    ],
    "portrait": "https://static.wikia.nocookie.net/reverend-insanity/images/b/b9/Bainingbingmcrenzu.jpeg/revision/latest/scale-to-width-down/800?cb=20250410131910",
    "backgroundImage": "https://static.wikia.nocookie.net/reverend-insanity/images/6/6c/GgICV_rWAAAqxVZ.jpg/revision/latest/scale-to-width-down/800?cb=20250101003141",
    "species": "Human / Dragonman (Rank 7 Gu Immortal)",
    "affiliations": [
      "Shadow Sect",
      "Bai Clan (Former)"
    ],
    "firstAppearance": "Reverend Insanity Chapter 76",
    "occupation": "Ice & Snow Path Gu Immortal",
    "stats": {
      "power": 88,
      "intelligence": 89,
      "durability": 86,
      "speed": 91,
      "combat": 93
    },
    "slides": [
      {
        "title": "The Ten Extreme Physiques",
        "subtitle": "Northern Dark Ice Soul",
        "image": "https://static.wikia.nocookie.net/reverend-insanity/images/b/b9/Bainingbingmcrenzu.jpeg/revision/latest/scale-to-width-down/800?cb=20250410131910",
        "tag": "EXTREME PHYSIQUE",
        "caption": "Indifferent to life and death, Bai Ning Bing seeks only thrilling excitement—turning betrayal into an art form against Fang Yuan."
      }
    ],
    "weapons": [
      {
        "name": "Ice Blade & Frost Immortal Gu",
        "type": "Ice Path Gu",
        "desc": "Conjures razor-sharp absolute zero ice constructs."
      }
    ],
    "abilities": [
      "Northern Dark Ice Soul Aperture Explosion",
      "Bai Xiang Killer Move (Immortal Ice Transformation)",
      "Dragonman Transformation & Battle Instincts"
    ],
    "weaknesses": [
      "Reckless thirst for dangerous battles",
      "Yin-Yang Rotation Gu dependency"
    ],
    "biography": "Born with the legendary Northern Dark Ice Soul Physique on Qing Mao Mountain, Bai Ning Bing became Fang Yuan's deadliest companion—betraying him at Three Kings Inheritance before eventually crossing paths again as an Immortal.",
    "relationships": [
      {
        "name": "Fang Yuan",
        "relation": "Rival, Betrayer & Unlikely Ally"
      }
    ],
    "appearances": [
      {
        "id": "reverend-insanity-novel",
        "title": "Reverend Insanity (Gu Zhen Ren)",
        "year": 2012,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Gu Zhen Ren / Qidian"
  },
  {
    "id": "red-lotus-demon-venerable",
    "slug": "red-lotus-demon-venerable",
    "name": "Red Lotus Demon Venerable",
    "realName": "Hong Lian (红莲)",
    "universeId": "reverend-insanity",
    "universeName": "Reverend Insanity (Gu World)",
    "aliases": [
      "The Mysterious Demon Venerable",
      "Creator of Spring Autumn Cicada",
      "Time Path Supreme"
    ],
    "portrait": "https://static.wikia.nocookie.net/reverend-insanity/images/2/20/Red_Lotus.png/revision/latest/scale-to-width-down/800?cb=20260705175322",
    "backgroundImage": "https://static.wikia.nocookie.net/reverend-insanity/images/a/a4/Spring_Autumn_Cicada.png/revision/latest/scale-to-width-down/1200?cb=20260703191039",
    "species": "Rank 9 Gu Venerable",
    "affiliations": [
      "Heavenly Court (Former Crown Prince)",
      "Time Path"
    ],
    "firstAppearance": "Reverend Insanity (River of Time)",
    "occupation": "Rank 9 Time Path Demon Venerable",
    "stats": {
      "power": 100,
      "intelligence": 99,
      "durability": 98,
      "speed": 99,
      "combat": 98
    },
    "slides": [
      {
        "title": "Defying Fate Across a Million Rebirths",
        "subtitle": "The Crimson Lotus Tattoo",
        "image": "https://static.wikia.nocookie.net/reverend-insanity/images/2/20/Red_Lotus.png/revision/latest/scale-to-width-down/800?cb=20260705175322",
        "tag": "RANK 9 VENERABLE",
        "caption": "Trapped by Fate Gu's decree that his beloved wife must die, Hong Lian refined Spring Autumn Cicada and looped time countless times until he cracked Fate itself."
      }
    ],
    "weapons": [
      {
        "name": "Spring Autumn Cicada",
        "type": "Vital Time Path Gu",
        "desc": "Refined by Red Lotus to defy Fate and bequeathed to Fang Yuan a million years later."
      }
    ],
    "abilities": [
      "Supreme Grandmaster Time Path Mastery",
      "River of Time True Inheritance Manipulation",
      "Love Gu & Fate-Damaging Strikes"
    ],
    "weaknesses": [
      "Unable to personally destroy Fate Gu completely as a native of the Gu World"
    ],
    "biography": "Once groomed as Heavenly Court's righteous heir, Hong Lian rebelled when Fate Gu demanded the death of his wife Liu Shu Xian. Becoming Red Lotus Demon Venerable, he damaged Fate Gu and laid a million-year scheme for Fang Yuan to finish its destruction.",
    "relationships": [
      {
        "name": "Fang Yuan",
        "relation": "Chosen Otherworldly Chess Piece & Inheritor"
      }
    ],
    "appearances": [
      {
        "id": "reverend-insanity-novel",
        "title": "Reverend Insanity (Gu Zhen Ren)",
        "year": 2012,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Gu Zhen Ren / Qidian"
  },
  {
    "id": "klein-moretti",
    "slug": "klein-moretti-the-fool",
    "name": "Klein Moretti",
    "realName": "Zhou Mingrui / Klein Moretti",
    "universeId": "lord-of-the-mysteries",
    "universeName": "Lord of the Mysteries",
    "aliases": [
      "Mr. Fool",
      "Gehrman Sparrow",
      "Sherlock Moriarty",
      "Merlin Hermes",
      "Lord of the Mysteries"
    ],
    "portrait": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/4/4c/Klein_Moretti_Official.jpg/revision/latest?cb=20201017102316",
    "backgroundImage": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/a0/PathsoftheDivine_SefirahCastle.png/revision/latest?cb=20221109173553",
    "species": "True Deity (Sequence 0 Fool / Great Old One Candidate)",
    "affiliations": [
      "The Tarot Club",
      "Nighthawks (Former)",
      "Church of the Fool"
    ],
    "firstAppearance": "Lord of the Mysteries Chapter 1",
    "occupation": "Founder of the Tarot Club, Ruler Above the Gray Fog",
    "stats": {
      "power": 100,
      "intelligence": 99,
      "durability": 96,
      "speed": 98,
      "combat": 96
    },
    "slides": [
      {
        "title": "Presiding Above the Gray Fog",
        "subtitle": "Sefirah Castle & The Tarot Club",
        "image": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/4/4c/Klein_Moretti_Official.jpg/revision/latest?cb=20201017102316",
        "tag": "MR. FOOL",
        "caption": "Seated at the head of a long bronze table shrouded in gray fog, Klein assumes the persona of an ancient slumbering deity guiding the Tarot Club."
      },
      {
        "title": "The Fool's Gambit",
        "subtitle": "Apotheosis Ritual Against Amon",
        "image": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/a0/PathsoftheDivine_SefirahCastle.png/revision/latest?cb=20221109173553",
        "tag": "SEQUENCE 0",
        "caption": "Fooling history, fate, and the Angel of Time himself, Klein ascended to Sequence 0 Fool and entered slumber to fuse with the Celestial Worthy."
      }
    ],
    "weapons": [
      {
        "name": "Sea God Scepter & Creeping Hunger",
        "type": "Sealed Artifacts",
        "desc": "Grade 1 & Demigod-tier mystical artifacts granting lightning storms and stolen Beyonder powers."
      },
      {
        "name": "Staff of the Stars",
        "type": "Grade 0 Sealed Artifact",
        "desc": "Crystal cane capable of replicating any Beyonder power and teleporting across realms."
      }
    ],
    "abilities": [
      "Seer Pathway Mastery (Divination, Marionettes, Historical Projections)",
      "Miracle Invocation & Grafting Reality",
      "Fooling Authority (Fooling Time, Fate & Minds)",
      "Sefirah Castle Control (Door, Error & Fool Authority)"
    ],
    "weaknesses": [
      "Constant struggle against the Celestial Worthy's awakening will",
      "Severe risk of losing humanity at higher Sequences"
    ],
    "biography": "A modern-day youth named Zhou Mingrui who performed a luck-enhancement ritual only to awaken in the corpse of Tingen scholar Klein Moretti. Discovering Sefirah Castle above the gray fog, he created the Tarot Club as 'Mr. Fool' and rose from a Sequence 9 Seer to a True Deity.",
    "relationships": [
      {
        "name": "Audrey Hall",
        "relation": "Miss Justice (Tarot Club Member)"
      },
      {
        "name": "Amon",
        "relation": "Arch-Enemy (Blasphemer)"
      }
    ],
    "appearances": [
      {
        "id": "lotm-novel",
        "title": "Lord of the Mysteries",
        "year": 2018,
        "type": "Novel"
      },
      {
        "id": "lotm-coi-novel",
        "title": "Lord of the Mysteries 2: Circle of Inevitability",
        "year": 2023,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Cuttlefish That Loves Diving / Qidian"
  },
  {
    "id": "audrey-hall",
    "slug": "audrey-hall-miss-justice",
    "name": "Audrey Hall",
    "realName": "Audrey Hall",
    "universeId": "lord-of-the-mysteries",
    "universeName": "Lord of the Mysteries",
    "aliases": [
      "Miss Justice",
      "Gem of Backlund",
      "Manipulator"
    ],
    "portrait": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/ad/Audrey_Hall_Official.jpg/revision/latest?cb=20210306083654",
    "backgroundImage": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/a0/PathsoftheDivine_SefirahCastle.png/revision/latest?cb=20221109173553",
    "species": "Human (Sequence 3 Dreamweaver Beyonder)",
    "affiliations": [
      "The Tarot Club",
      "Psychology Alchemists",
      "Earl Hall's Family"
    ],
    "firstAppearance": "Lord of the Mysteries Chapter 6",
    "occupation": "Loen Aristocrat, Psychiatrist & Angel-Pathway Beyonder",
    "stats": {
      "power": 86,
      "intelligence": 94,
      "durability": 78,
      "speed": 80,
      "combat": 82
    },
    "slides": [
      {
        "title": "Good Afternoon, Mr. Fool!",
        "subtitle": "First Member of the Tarot Club",
        "image": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/ad/Audrey_Hall_Official.jpg/revision/latest?cb=20210306083654",
        "tag": "MISS JUSTICE",
        "caption": "Summoned alongside Alger Wilson in the very first gathering, Audrey grew from a naive noble girl into a compassionate Demigod safeguarding Backlund."
      }
    ],
    "weapons": [
      {
        "name": "Lie (Sealed Artifact)",
        "type": "Mystical Necklace",
        "desc": "Allows seamless facial disguise and psychological concealment."
      }
    ],
    "abilities": [
      "Spectator Pathway Mind Reading & Hypnosis",
      "Psychological Cue Planting & Plague of Madness",
      "Dream Traversal & Incomplete Mythical Creature Dragon Form"
    ],
    "weaknesses": [
      "Mental strain from absorbing collective human traumas"
    ],
    "biography": "Known across Backlund's high society as a radiant noblewoman, Audrey Hall was accidentally pulled into Sefirah Castle as 'Miss Justice', rising along the Spectator pathway to become Klein Moretti's psychological anchor and trusted Tarot Club pillar.",
    "relationships": [
      {
        "name": "Klein Moretti",
        "relation": "Mr. Fool & Psychological Anchor"
      }
    ],
    "appearances": [
      {
        "id": "lotm-novel",
        "title": "Lord of the Mysteries",
        "year": 2018,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Cuttlefish That Loves Diving / Qidian"
  },
  {
    "id": "amon",
    "slug": "amon-angel-of-time",
    "name": "Amon",
    "realName": "Amon (阿蒙)",
    "universeId": "lord-of-the-mysteries",
    "universeName": "Lord of the Mysteries",
    "aliases": [
      "Angel of Time",
      "Blasphemer",
      "Sequence 0 Error",
      "King of Angels"
    ],
    "portrait": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/0/04/Amon_Official.jpg/revision/latest?cb=20230627084011",
    "backgroundImage": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/a/a0/PathsoftheDivine_SefirahCastle.png/revision/latest?cb=20221109173553",
    "species": "Mythical Creature (Worm of Time / Dual-Pathway True God)",
    "affiliations": [
      "Ancient Sun God's Lineage",
      "Rose Redemption"
    ],
    "firstAppearance": "Lord of the Mysteries (Derrick's Backstory)",
    "occupation": "Blasphemer & Predator of Fate",
    "stats": {
      "power": 100,
      "intelligence": 100,
      "durability": 98,
      "speed": 99,
      "combat": 97
    },
    "slides": [
      {
        "title": "The Crystal Monocle on the Right Eye",
        "subtitle": "Every Avatar is the True Body",
        "image": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/0/04/Amon_Official.jpg/revision/latest?cb=20230627084011",
        "tag": "BLASPHEMER",
        "caption": "With thousands of parasitized avatars scattered across continents, Amon's signature gesture of adjusting his monocle heralds stolen fate and terror."
      }
    ],
    "weapons": [
      {
        "name": "Crystal Monocle",
        "type": "Error Uniqueness Manifestation",
        "desc": "Iconic monocle worn over his right eye, embodying the Error Uniqueness."
      }
    ],
    "abilities": [
      "Theft of Thoughts, Lifespan, Fate, Identity & Anchors",
      "Parasitization & Millions of Simultaneous Avatars",
      "Bug / Error Exploitation in Reality & Divine Rules",
      "Dual Sequence 0 Authority (Error & Door)"
    ],
    "weaknesses": [
      "Lack of genuine human empathy or willingness to risk ultimate self-destruction compared to Klein"
    ],
    "biography": "Born from the Ancient Sun God as a King of Angels, Amon is a pure Mythical Creature driven by curiosity and predation. Wearing a crystal monocle over his right eye, he hunted Klein Moretti for Sefirah Castle in one of webnovel fiction's greatest battles of wits.",
    "relationships": [
      {
        "name": "Klein Moretti",
        "relation": "Ultimate Rival for Lord of the Mysteries"
      }
    ],
    "appearances": [
      {
        "id": "lotm-novel",
        "title": "Lord of the Mysteries",
        "year": 2018,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Cuttlefish That Loves Diving / Qidian"
  },
  {
    "id": "kim-dokja",
    "slug": "kim-dokja",
    "name": "Kim Dokja",
    "realName": "Kim Dokja (김독자)",
    "universeId": "omniscient-reader",
    "universeName": "Omniscient Reader's Viewpoint",
    "aliases": [
      "Demon King of Salvation",
      "Ugly King",
      "The Oldest Dream",
      "Sole Reader"
    ],
    "portrait": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/4/43/Kim_Dokja_Cover.jpg/revision/latest?cb=20220817132702",
    "backgroundImage": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/1/1d/Volume_3-newcover.jpg/revision/latest?cb=20230527065605",
    "species": "Human / Constellation (Demon King of Salvation)",
    "affiliations": [
      "Kim Dokja's Company",
      "Star Stream"
    ],
    "firstAppearance": "Omniscient Reader's Viewpoint Chapter 1",
    "occupation": "Incarnation, Nebula Leader & Constellation",
    "stats": {
      "power": 93,
      "intelligence": 100,
      "durability": 89,
      "speed": 91,
      "combat": 90
    },
    "slides": [
      {
        "title": "The Sole Reader of Ways of Survival",
        "subtitle": "Subway Line 3 Scenario Start",
        "image": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/4/43/Kim_Dokja_Cover.jpg/revision/latest?cb=20220817132702",
        "tag": "DEMON KING OF SALVATION",
        "caption": "Armed only with his complete memory of 3,149 chapters, Kim Dokja rewrote the apocalypse to save the characters who once saved him."
      }
    ],
    "weapons": [
      {
        "name": "Unbroken Faith",
        "type": "Star Relic Sword",
        "desc": "White-ethereal blade capable of channeling Star Stream attributes and Aura."
      }
    ],
    "abilities": [
      "Fourth Wall (Mental Immunity & Story Absorption)",
      "Omniscient Reader's Viewpoint (Character Attribute & Thought Reading)",
      "Bookmark (Replicating Registered Character Skills)",
      "Electrification & Giant Story Manifestation"
    ],
    "weaknesses": [
      "Compulsive self-sacrifice to protect his companions",
      "Physical strain from high-probability Star Stream backlash"
    ],
    "biography": "An ordinary office worker who read 'Three Ways to Survive in a Ruined World' for ten years until the day its final chapter arrived—and the novel became real. Without a sponsoring constellation, Kim Dokja rose as the Demon King of Salvation.",
    "relationships": [
      {
        "name": "Yoo Joonghyuk",
        "relation": "Life-and-Death Companion"
      },
      {
        "name": "Han Sooyoung",
        "relation": "Author & Ally"
      }
    ],
    "appearances": [
      {
        "id": "orv-manhwa",
        "title": "Omniscient Reader's Viewpoint",
        "year": 2020,
        "type": "Manhwa"
      },
      {
        "id": "orv-novel",
        "title": "Omniscient Reader's Viewpoint (Original Webnovel)",
        "year": 2018,
        "type": "Novel"
      }
    ],
    "sourceAttribution": "Sing Shong / Munpia / REDICE Studio"
  },
  {
    "id": "abhishek-tripathi",
    "slug": "abhishek-tripathi-sachiv-ji",
    "name": "Abhishek Tripathi (Sachiv Ji)",
    "realName": "Abhishek Tripathi",
    "universeId": "panchayat",
    "universeName": "Panchayat (Phulera)",
    "aliases": ["Sachiv Ji", "Secretary of Phulera"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Jitendra_Kumar_snapped_at_the_green_carpet_of_IIFA_Awards_2025_%28cropped%29.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/517/1293627.jpg",
    "species": "Human",
    "affiliations": ["Phulera Gram Panchayat"],
    "firstAppearance": "Panchayat Season 1 Episode 1 (2020)",
    "occupation": "Panchayat Secretary & CAT Aspirant",
    "stats": { "power": 52, "intelligence": 92, "durability": 74, "speed": 65, "combat": 58 },
    "slides": [
      {
        "title": "Arrival at Phulera Panchayat Office",
        "subtitle": "Engineering Graduate Turned Village Secretary",
        "image": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Jitendra_Kumar_snapped_at_the_green_carpet_of_IIFA_Awards_2025_%28cropped%29.jpg",
        "tag": "PHULERA ARCHIVE",
        "caption": "Trapped between CAT exam textbooks, power cuts, and village politics, Sachiv Ji slowly finds family in Phulera."
      }
    ],
    "weapons": [{ "name": "CAT Preparation Books & Office Keys", "type": "Everyday Gear", "desc": "His ticket out of Phulera—if village crises ever let him study." }],
    "abilities": ["Administrative Problem Solving", "Crisis De-escalation", "Loyal Friendship"],
    "weaknesses": ["Short temper with village absurdity", "Constant distraction from CAT prep"],
    "biography": "An engineering graduate stuck with a low-paying Panchayat Secretary job in remote Phulera, Abhishek Tripathi goes from wanting an immediate escape to risking his career to stand beside Pradhan Ji and his friends.",
    "relationships": [
      { "name": "Brij Bhushan Dubey (Pradhan Ji)", "relation": "Mentor & Village Head" },
      { "name": "Vikas Shukla", "relation": "Loyal Assistant" }
    ],
    "appearances": [{ "id": "panchayat-series", "title": "Panchayat", "year": 2020, "type": "Series" }],
    "sourceAttribution": "TVF / Amazon Prime Video"
  },
  {
    "id": "pradhan-ji",
    "slug": "brij-bhushan-dubey-pradhan-ji",
    "name": "Pradhan Ji (Brij Bhushan Dubey)",
    "realName": "Brij Bhushan Dubey",
    "universeId": "panchayat",
    "universeName": "Panchayat (Phulera)",
    "aliases": ["Pradhan Ji", "Pradhan-Pati"],
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Raghuvir_Yadav.jpg/960px-Raghuvir_Yadav.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/517/1293627.jpg",
    "species": "Human",
    "affiliations": ["Phulera Gram Panchayat"],
    "firstAppearance": "Panchayat Season 1 Episode 1 (2020)",
    "occupation": "De Facto Village Head of Phulera",
    "stats": { "power": 50, "intelligence": 85, "durability": 78, "speed": 55, "combat": 52 },
    "slides": [
      {
        "title": "Evening Chai & Lauki Diplomacy",
        "subtitle": "Heart of Phulera's Governance",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Raghuvir_Yadav.jpg/960px-Raghuvir_Yadav.jpg",
        "tag": "VILLAGE ELDER",
        "caption": "Gifting bottle gourds and mediating every squabble, Pradhan Ji treats Sachiv Ji like his own son."
      }
    ],
    "weapons": [{ "name": "Bottle Gourd (Lauki) & Village Influence", "type": "Diplomacy", "desc": "Unstoppable goodwill gesture across Phulera." }],
    "abilities": ["Grassroots Diplomacy", "Political Survival Instinct", "Community Leadership"],
    "weaknesses": ["Over-protective of family reputation", "Rivalry with MLA and Banrakas"],
    "biography": "Officially the husband of elected Pradhan Manju Devi, Brij Bhushan Dubey runs Phulera's day-to-day governance with warmth, folksy wit, and fierce loyalty to his inner circle.",
    "relationships": [
      { "name": "Manju Devi", "relation": "Wife & Official Pradhan" },
      { "name": "Abhishek Tripathi", "relation": "Surrogate Son & Secretary" }
    ],
    "appearances": [{ "id": "panchayat-series", "title": "Panchayat", "year": 2020, "type": "Series" }],
    "sourceAttribution": "TVF / Amazon Prime Video"
  },
  {
    "id": "manju-devi",
    "slug": "manju-devi-panchayat",
    "name": "Manju Devi",
    "realName": "Manju Devi Dubey",
    "universeId": "panchayat",
    "universeName": "Panchayat (Phulera)",
    "aliases": ["Pradhan Sahiba"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/3/31/Neena_Gupta.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/517/1293627.jpg",
    "species": "Human",
    "affiliations": ["Phulera Gram Panchayat"],
    "firstAppearance": "Panchayat Season 1 Episode 1 (2020)",
    "occupation": "Elected Gram Pradhan of Phulera",
    "stats": { "power": 48, "intelligence": 88, "durability": 76, "speed": 52, "combat": 45 },
    "slides": [
      {
        "title": "Stepping Into True Authority",
        "subtitle": "From Proxy Pradhan to Fearless Leader",
        "image": "https://upload.wikimedia.org/wikipedia/commons/3/31/Neena_Gupta.jpg",
        "tag": "GRAM PRADHAN",
        "caption": "When Phulera faces the MLA's intimidation, Manju Devi claims her rightful authority and silences bullies with calm dignity."
      }
    ],
    "weapons": [{ "name": "Official Pradhan Seal", "type": "Civic Authority", "desc": "The constitutional stamp of Phulera village." }],
    "abilities": ["Sharp Household & Political Intuition", "Fearless Confrontation", "Moral Grounding"],
    "weaknesses": ["Initially sidelined from official meetings"],
    "biography": "Initially content letting her husband manage village affairs, Manju Devi gradually steps into her role as the real elected Pradhan of Phulera—standing tall even against corrupt legislators.",
    "relationships": [{ "name": "Pradhan Ji", "relation": "Husband" }],
    "appearances": [{ "id": "panchayat-series", "title": "Panchayat", "year": 2020, "type": "Series" }],
    "sourceAttribution": "TVF / Amazon Prime Video"
  },
  {
    "id": "vikas-shukla",
    "slug": "vikas-shukla-panchayat",
    "name": "Vikas Shukla",
    "realName": "Vikas Shukla",
    "universeId": "panchayat",
    "universeName": "Panchayat (Phulera)",
    "aliases": ["Vikas", "Office Sahayak"],
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Chandan_roy%2C_panchayat%2C_choona.jpg/960px-Chandan_roy%2C_panchayat%2C_choona.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/517/1293627.jpg",
    "species": "Human",
    "affiliations": ["Phulera Gram Panchayat"],
    "firstAppearance": "Panchayat Season 1 Episode 1 (2020)",
    "occupation": "Panchayat Office Assistant",
    "stats": { "power": 46, "intelligence": 78, "durability": 72, "speed": 64, "combat": 45 },
    "slides": [
      {
        "title": "Backbone of the Panchayat Office",
        "subtitle": "Always Ready with Chai & Village Intel",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Chandan_roy%2C_panchayat%2C_choona.jpg/960px-Chandan_roy%2C_panchayat%2C_choona.jpg",
        "tag": "LOYAL ALLY",
        "caption": "From organizing solar lights to backing up Sachiv Ji in every crisis, Vikas keeps Phulera running."
      }
    ],
    "weapons": [{ "name": "Register & Bicycle", "type": "Village Logistics", "desc": "Unmatched local knowledge of every household in Phulera." }],
    "abilities": ["Village Network Intelligence", "Unwavering Loyalty", "Logistical Support"],
    "weaknesses": ["Easily worried during crises"],
    "biography": "Kind-hearted and endlessly resourceful, Vikas serves as the Panchayat office assistant and Sachiv Ji's closest local friend in Phulera.",
    "relationships": [{ "name": "Abhishek Tripathi", "relation": "Boss & Best Friend" }],
    "appearances": [{ "id": "panchayat-series", "title": "Panchayat", "year": 2020, "type": "Series" }],
    "sourceAttribution": "TVF / Amazon Prime Video"
  },
  {
    "id": "sardar-khan",
    "slug": "sardar-khan-wasseypur",
    "name": "Sardar Khan",
    "realName": "Sardar Khan",
    "universeId": "gangs-of-wasseypur",
    "universeName": "Gangs of Wasseypur",
    "aliases": ["Don of Wasseypur", "Son of Shahid Khan"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "backgroundImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "species": "Human",
    "affiliations": ["Khan Clan of Wasseypur"],
    "firstAppearance": "Gangs of Wasseypur – Part 1 (2012)",
    "occupation": "Coal Scrap Baron & Wasseypur Crime Boss",
    "stats": { "power": 78, "intelligence": 86, "durability": 88, "speed": 70, "combat": 85 },
    "slides": [
      {
        "title": "The Shaved-Head Oath of Vengeance",
        "subtitle": "Taking Over Dhanbad's Coal Trade",
        "image": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
        "tag": "WASSEYPUR DON",
        "caption": "Swearing never to grow his hair until he kills Ramadhir Singh, Sardar Khan turns Wasseypur into his personal fortress."
      }
    ],
    "weapons": [{ "name": "Desi Katta & Cleaver", "type": "Street Arsenal", "desc": "Close-quarters firearms and blades used across Dhanbad's alleys." }],
    "abilities": ["Ruthless Intimidation", "Underworld Empire Building", "Fearless Street Combat"],
    "weaknesses": ["Impulsive temper and reckless personal life"],
    "biography": "Witnessing his father Shahid Khan's murder as a boy, Sardar Khan grew into a terrifyingly charismatic outlaw who built an empire in Wasseypur solely to bring down Ramadhir Singh.",
    "relationships": [
      { "name": "Faizal Khan", "relation": "Son & Successor" },
      { "name": "Nagma Khatoon", "relation": "First Wife" },
      { "name": "Ramadhir Singh", "relation": "Sworn Enemy" }
    ],
    "appearances": [{ "id": "gow-film", "title": "Gangs of Wasseypur (Parts 1 & 2)", "year": 2012, "type": "Movie" }],
    "sourceAttribution": "Anurag Kashyap / Viacom18"
  },
  {
    "id": "faizal-khan",
    "slug": "faizal-khan-wasseypur",
    "name": "Faizal Khan",
    "realName": "Faizal Khan",
    "universeId": "gangs-of-wasseypur",
    "universeName": "Gangs of Wasseypur",
    "aliases": ["Baap ka, Dada ka, Bhai ka—Sabka Badla Lega Tera Faizal"],
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Nawazuddin_Siddiqui_at_IFFK_2021_4_%28cropped%29.jpg/960px-Nawazuddin_Siddiqui_at_IFFK_2021_4_%28cropped%29.jpg",
    "backgroundImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "species": "Human",
    "affiliations": ["Khan Clan of Wasseypur"],
    "firstAppearance": "Gangs of Wasseypur – Part 1 (2012)",
    "occupation": "Supreme Crime Boss of Wasseypur",
    "stats": { "power": 82, "intelligence": 90, "durability": 82, "speed": 74, "combat": 89 },
    "slides": [
      {
        "title": "The Vengeance of Three Generations",
        "subtitle": "Rise of the Quiet Assassin",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Nawazuddin_Siddiqui_at_IFFK_2021_4_%28cropped%29.jpg/960px-Nawazuddin_Siddiqui_at_IFFK_2021_4_%28cropped%29.jpg",
        "tag": "PART 2 PROTAGONIST",
        "caption": "Once dismissed as a quiet Bollywood-obsessed daydreamer, Faizal transforms after Sardar's death into a cold strategist who wipes out his rivals."
      }
    ],
    "weapons": [{ "name": "Dual Automatic Pistols & Heavy Arms", "type": "Firearms", "desc": "Unleashed in the iconic final hospital ambush against Ramadhir Singh." }],
    "abilities": ["Cold-Blooded Strategic Planning", "Marksmanship", "Quiet Psychological Restraint"],
    "weaknesses": ["Cycle of violence leaving no safe exit"],
    "biography": "The shy son of Sardar Khan and Nagma Khatoon, Faizal inherited the blood feud after his father and brother Danish were killed—executing a methodical campaign of vengeance that culminated in Ramadhir Singh's downfall.",
    "relationships": [
      { "name": "Sardar Khan", "relation": "Father" },
      { "name": "Ramadhir Singh", "relation": "Target of Vengeance" }
    ],
    "appearances": [{ "id": "gow-film", "title": "Gangs of Wasseypur (Parts 1 & 2)", "year": 2012, "type": "Movie" }],
    "sourceAttribution": "Anurag Kashyap / Viacom18"
  },
  {
    "id": "ramadhir-singh",
    "slug": "ramadhir-singh-wasseypur",
    "name": "Ramadhir Singh",
    "realName": "Ramadhir Singh",
    "universeId": "gangs-of-wasseypur",
    "universeName": "Gangs of Wasseypur",
    "aliases": ["Politician & Coal Kingpin", "Beta Tumse Na Ho Payega"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/6/62/Photo_Of_Tigmanshu_Dhulia_From_The_DVD_launch_of_%27Paan_Singh_Tomar%27.jpg",
    "backgroundImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "species": "Human",
    "affiliations": ["Ramadhir Singh Syndicate", "Dhanbad Politics"],
    "firstAppearance": "Gangs of Wasseypur – Part 1 (2012)",
    "occupation": "Coal Baron & Politician",
    "stats": { "power": 68, "intelligence": 95, "durability": 75, "speed": 55, "combat": 62 },
    "slides": [
      {
        "title": "Master of Dhanbad Politics",
        "subtitle": "Jab Tak Hindustan Mein Cinema Hai...",
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/62/Photo_Of_Tigmanshu_Dhulia_From_The_DVD_launch_of_%27Paan_Singh_Tomar%27.jpg",
        "tag": "MAIN ANTAGONIST",
        "caption": "Playing rivals against one another for decades, Ramadhir Singh controlled mines, unions, and elections from behind a calm smile."
      }
    ],
    "weapons": [{ "name": "Political Patronage & Hired Assassins", "type": "Influence", "desc": "Orchestrated hits across three generations of the Khan clan." }],
    "abilities": ["Machiavellian Manipulation", "Political Leverage", "Long-Game Strategizing"],
    "weaknesses": ["Underestimating Faizal Khan's ruthless transformation"],
    "biography": "A cunning coal contractor turned politician, Ramadhir Singh ordered Shahid Khan's assassination in the 1940s—sparking a multi-generational war with Sardar and Faizal Khan.",
    "relationships": [
      { "name": "Sardar Khan", "relation": "Arch-Rival" },
      { "name": "Faizal Khan", "relation": "Nemesis" }
    ],
    "appearances": [{ "id": "gow-film", "title": "Gangs of Wasseypur (Parts 1 & 2)", "year": 2012, "type": "Movie" }],
    "sourceAttribution": "Anurag Kashyap / Viacom18"
  },
  {
    "id": "nagma-khatoon",
    "slug": "nagma-khatoon-wasseypur",
    "name": "Nagma Khatoon",
    "realName": "Nagma Khatoon",
    "universeId": "gangs-of-wasseypur",
    "universeName": "Gangs of Wasseypur",
    "aliases": ["Matriarch of Wasseypur"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Richa_Chadda_promotes_Amazon_web_series.jpg",
    "backgroundImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "species": "Human",
    "affiliations": ["Khan Clan of Wasseypur"],
    "firstAppearance": "Gangs of Wasseypur – Part 1 (2012)",
    "occupation": "Matriarch of the Khan Household",
    "stats": { "power": 58, "intelligence": 86, "durability": 84, "speed": 58, "combat": 55 },
    "slides": [
      {
        "title": "Fierce Voice of the Khan Household",
        "subtitle": "Standing Unbroken Across Decades",
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Richa_Chadda_promotes_Amazon_web_series.jpg",
        "tag": "MATRIARCH",
        "caption": "Sharp-tongued and fearless even when standing up to Sardar Khan himself, Nagma anchored the family across decades of bloodshed."
      }
    ],
    "weapons": [{ "name": "Unflinching Authority", "type": "Moral Force", "desc": "Commanding respect across Wasseypur's toughest gangsters." }],
    "abilities": ["Fierce Family Protection", "Sharp Wit", "Survival Resilience"],
    "weaknesses": ["Enduring endless grief from the gang war"],
    "biography": "Married to Sardar Khan during his rise in Wasseypur, Nagma Khatoon raised Danish and Faizal amid constant gunfire, becoming the emotional spine of the entire saga.",
    "relationships": [
      { "name": "Sardar Khan", "relation": "Husband" },
      { "name": "Faizal Khan", "relation": "Son" }
    ],
    "appearances": [{ "id": "gow-film", "title": "Gangs of Wasseypur (Parts 1 & 2)", "year": 2012, "type": "Movie" }],
    "sourceAttribution": "Anurag Kashyap / Viacom18"
  },
  {
    "id": "shahid-khan",
    "slug": "shahid-khan-wasseypur",
    "name": "Shahid Khan",
    "realName": "Shahid Khan",
    "universeId": "gangs-of-wasseypur",
    "universeName": "Gangs of Wasseypur",
    "aliases": ["The Original Outlaw"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Jaideep_Ahlawat_at_the_pink_carpet_of_Bollywood_Hungama_OTT_India_Fest_2023_award_ceremony_%28cropped%29.jpg",
    "backgroundImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "species": "Human",
    "affiliations": ["Khan Clan of Wasseypur"],
    "firstAppearance": "Gangs of Wasseypur – Part 1 (2012)",
    "occupation": "Train Robber & Coal Mine Enforcer",
    "stats": { "power": 78, "intelligence": 76, "durability": 80, "speed": 74, "combat": 82 },
    "slides": [
      {
        "title": "The Spark of the Blood Feud",
        "subtitle": "Wasseypur 1941",
        "image": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Jaideep_Ahlawat_at_the_pink_carpet_of_Bollywood_Hungama_OTT_India_Fest_2023_award_ceremony_%28cropped%29.jpg",
        "tag": "FOUNDING GENERATION",
        "caption": "Banished after robbing British trains under Sultana Daku's name, Shahid's betrayal by Ramadhir Singh set the entire saga in motion."
      }
    ],
    "weapons": [{ "name": "Rifle & Train-Raiding Blades", "type": "Classic Firearms", "desc": "Used during colonial-era rail heists." }],
    "abilities": ["Bold Outlawry", "Close Combat Strength"],
    "weaknesses": ["Trusting Ramadhir Singh's false loyalty"],
    "biography": "Father of Sardar Khan and grandfather of Faizal, Shahid Khan's audacious raids and tragic assassination triggered the three-generation war for Wasseypur.",
    "relationships": [{ "name": "Sardar Khan", "relation": "Son" }],
    "appearances": [{ "id": "gow-film", "title": "Gangs of Wasseypur (Parts 1 & 2)", "year": 2012, "type": "Movie" }],
    "sourceAttribution": "Anurag Kashyap / Viacom18"
  },
  {
    "id": "kaleen-bhaiya",
    "slug": "kaleen-bhaiya-mirzapur",
    "name": "Kaleen Bhaiya",
    "realName": "Akhandanand Tripathi",
    "universeId": "mirzapur",
    "universeName": "Mirzapur",
    "aliases": ["King of Mirzapur", "Bahubali of Purvanchal"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/5/50/Pankaj_Tripathi_World_Premiere_Newton_Zoopalast_Berlinale_2017_06.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/619/1549499.jpg",
    "species": "Human",
    "affiliations": ["Tripathi Empire"],
    "firstAppearance": "Mirzapur Season 1 Episode 1 (2018)",
    "occupation": "Carpet Magnate & Underworld Kingpin",
    "stats": { "power": 76, "intelligence": 96, "durability": 82, "speed": 64, "combat": 78 },
    "slides": [
      {
        "title": "Darr Ki Yahi Dikkat Hai...",
        "subtitle": "Soft-Spoken Terror of Mirzapur",
        "image": "https://upload.wikimedia.org/wikipedia/commons/5/50/Pankaj_Tripathi_World_Premiere_Newton_Zoopalast_Berlinale_2017_06.jpg",
        "tag": "KINGPIN",
        "caption": "Behind a serene voice and respectable carpet trade, Akhandanand Tripathi commands absolute fear across Purvanchal."
      }
    ],
    "weapons": [{ "name": "Tripathi Katta Network", "type": "Arms Syndicate", "desc": "Illegal country-made pistols and opium distribution." }],
    "abilities": ["Ice-Cold Political & Mafia Strategy", "Unmatched Composure", "Patronage Control"],
    "weaknesses": ["Munna's reckless volatility threatening his throne"],
    "biography": "The undisputed Bahubali of Mirzapur, Akhandanand 'Kaleen' Tripathi masks an empire of illicit firearms and opium behind his ancestral carpet business—ruling through calculated restraint rather than loud bravado.",
    "relationships": [
      { "name": "Munna Tripathi", "relation": "Son & Volatile Heir" },
      { "name": "Guddu Pandit", "relation": "Former Enforcer Turned Rival" }
    ],
    "appearances": [{ "id": "mirzapur-series", "title": "Mirzapur", "year": 2018, "type": "Series" }],
    "sourceAttribution": "Excel Entertainment / Amazon Prime Video"
  },
  {
    "id": "guddu-pandit",
    "slug": "guddu-pandit-mirzapur",
    "name": "Guddu Pandit",
    "realName": "Govind 'Guddu' Pandit",
    "universeId": "mirzapur",
    "universeName": "Mirzapur",
    "aliases": ["Guddu Bhaiya", "Mirzapur's Enforcer"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Ali_Fazal_graces_the_World_Premiere_of_%E2%80%98Victoria_and_Abdul%E2%80%99.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/619/1549499.jpg",
    "species": "Human",
    "affiliations": ["Pandit & Golu Alliance", "Tripathi Empire (Former)"],
    "firstAppearance": "Mirzapur Season 1 Episode 1 (2018)",
    "occupation": "Gangster & Ruler of Mirzapur",
    "stats": { "power": 86, "intelligence": 78, "durability": 89, "speed": 78, "combat": 92 },
    "slides": [
      {
        "title": "Claiming the Throne of Mirzapur",
        "subtitle": "Relentless Wrath After Tragedy",
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Ali_Fazal_graces_the_World_Premiere_of_%E2%80%98Victoria_and_Abdul%E2%80%99.jpg",
        "tag": "BAHUBALI",
        "caption": "Surviving the wedding massacre that cost him his brother Bablu and wife Sweety, Guddu returns to seize Mirzapur by force."
      }
    ],
    "weapons": [{ "name": "Shotgun & Heavy Firearms", "type": "Artillery", "desc": "Brutal firepower wielded during the siege on Tripathi mansion." }],
    "abilities": ["Peak Physical Strength & Bodybuilding Power", "Fearless Brawling", "Unbreakable Vengeance Drive"],
    "weaknesses": ["Explosive anger clouding political judgment"],
    "biography": "An aspiring Mr. Purvanchal bodybuilder pulled into Kaleen Bhaiya's cartel alongside his brainy brother Bablu, Guddu Pandit became a relentless force of vengeance after Munna's betrayal.",
    "relationships": [
      { "name": "Golu Gupta", "relation": "Partner in Crime" },
      { "name": "Kaleen Bhaiya", "relation": "Former Boss & Rival" }
    ],
    "appearances": [{ "id": "mirzapur-series", "title": "Mirzapur", "year": 2018, "type": "Series" }],
    "sourceAttribution": "Excel Entertainment / Amazon Prime Video"
  },
  {
    "id": "munna-tripathi",
    "slug": "munna-bhaiya-mirzapur",
    "name": "Munna Bhaiya",
    "realName": "Phoolchand 'Munna' Tripathi",
    "universeId": "mirzapur",
    "universeName": "Mirzapur",
    "aliases": ["Munna Bhaiya", "King of Mirzapur (Self-Proclaimed)"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/8/80/Divyenndu_snapped_promoting_Agni_%28cropped%29.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/619/1549499.jpg",
    "species": "Human",
    "affiliations": ["Tripathi Empire"],
    "firstAppearance": "Mirzapur Season 1 Episode 1 (2018)",
    "occupation": "Heir to the Tripathi Empire",
    "stats": { "power": 74, "intelligence": 75, "durability": 78, "speed": 72, "combat": 80 },
    "slides": [
      {
        "title": "Hum Amar Hain",
        "subtitle": "Unpredictable Prince of Purvanchal",
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/80/Divyenndu_snapped_promoting_Agni_%28cropped%29.jpg",
        "tag": "TRAGIC HEIR",
        "caption": "Desperate for his father's validation, Munna's volatile ego sparked the civil war that tore Mirzapur apart."
      }
    ],
    "weapons": [{ "name": "Gold-Plated Pistol", "type": "Sidearm", "desc": "Signature firearm drawn at the slightest provocation." }],
    "abilities": ["Ruthess Ambush Tactics", "Political Campaigning", "Fearless Recklessness"],
    "weaknesses": ["Deep insecurity and craving for Kaleen Bhaiya's approval"],
    "biography": "The spoiled, volatile son of Kaleen Bhaiya, Munna Tripathi longed to inherit Mirzapur's throne—his jealousy of the Pandit brothers igniting a bloody feud that consumed his own life.",
    "relationships": [{ "name": "Kaleen Bhaiya", "relation": "Father" }],
    "appearances": [{ "id": "mirzapur-series", "title": "Mirzapur", "year": 2018, "type": "Series" }],
    "sourceAttribution": "Excel Entertainment / Amazon Prime Video"
  },
  {
    "id": "golu-gupta",
    "slug": "golu-gupta-mirzapur",
    "name": "Golu Gupta",
    "realName": "Gajgamini 'Golu' Gupta",
    "universeId": "mirzapur",
    "universeName": "Mirzapur",
    "aliases": ["Bade Malik", "Mastermind of the Pandit Alliance"],
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Shweta_Tripathi_at_her_wedding_bash_%2806%29_%28cropped%29.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/619/1549499.jpg",
    "species": "Human",
    "affiliations": ["Pandit & Golu Alliance"],
    "firstAppearance": "Mirzapur Season 1 Episode 1 (2018)",
    "occupation": "Crime Strategist & Underworld Leader",
    "stats": { "power": 66, "intelligence": 94, "durability": 74, "speed": 70, "combat": 76 },
    "slides": [
      {
        "title": "From Bookish Student to Underworld Tactician",
        "subtitle": "Avenging Sweety & Bablu",
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Shweta_Tripathi_at_her_wedding_bash_%2806%29_%28cropped%29.jpg",
        "tag": "STRATEGIST",
        "caption": "Cutting her hair and picking up arms after losing her sister and Bablu, Golu becomes the sharpest mind behind Guddu's rise."
      }
    ],
    "weapons": [{ "name": "Concealed Pistol & Supply Logistics", "type": "Firearm & Intel", "desc": "Tactical weapon paired with opium trade reorganization." }],
    "abilities": ["Cold Strategic Planning", "Supply-Chain Mastery", "Fearless Negotiation"],
    "weaknesses": ["Small physical stature in direct brawls"],
    "biography": "Initially a quiet college intellectual in Mirzapur, Golu Gupta transformed into a ruthless crime strategist after Munna murdered her sister Sweety and Bablu Pandit.",
    "relationships": [{ "name": "Guddu Pandit", "relation": "Co-Leader & Ally" }],
    "appearances": [{ "id": "mirzapur-series", "title": "Mirzapur", "year": 2018, "type": "Series" }],
    "sourceAttribution": "Excel Entertainment / Amazon Prime Video"
  },
  {
    "id": "the-professor",
    "slug": "the-professor-money-heist",
    "name": "The Professor",
    "realName": "Sergio Marquina",
    "universeId": "money-heist",
    "universeName": "Money Heist (La Casa de Papel)",
    "aliases": ["El Profesor", "Salvador Martín", "Mastermind of La Banda"],
    "portrait": "https://static.wikia.nocookie.net/money-heist/images/3/3c/The_Professor_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141651",
    "backgroundImage": "https://static.wikia.nocookie.net/money-heist/images/8/8b/Royal_Mint_title.jpg/revision/latest?cb=20190906085132",
    "species": "Human",
    "affiliations": ["The Resistance (La Banda)"],
    "firstAppearance": "Money Heist Part 1 Episode 1 (2017)",
    "occupation": "Heist Architect & Command Strategist",
    "stats": { "power": 62, "intelligence": 100, "durability": 74, "speed": 68, "combat": 76 },
    "slides": [
      {
        "title": "Plan Chernobyl & The Royal Mint",
        "subtitle": "Ten Steps Ahead of Every Police Force",
        "image": "https://static.wikia.nocookie.net/money-heist/images/3/3c/The_Professor_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141651",
        "tag": "MASTERMIND",
        "caption": "From an unmarked hangar, Sergio anticipates every police move—turning public opinion and psychological warfare into his sharpest weapons."
      }
    ],
    "weapons": [{ "name": "Encrypted Hangar Network & Origami Cranes", "type": "Command Ops", "desc": "Full surveillance and contingency protocols for every scenario." }],
    "abilities": ["Grandmaster Contingency Planning", "Social Engineering & Negotiation", "Hand-to-Hand Self-Defense"],
    "weaknesses": ["Emotional attachment to Raquel Murillo (Lisbon) and his crew"],
    "biography": "A soft-spoken genius who spent years perfecting his late father's blueprint to rob the Royal Mint of Spain, Sergio Marquina assembled La Banda and outmaneuvered the Spanish state twice.",
    "relationships": [
      { "name": "Berlin", "relation": "Older Brother & Co-Architect" },
      { "name": "Tokyo", "relation": "Field Operative & Narrator" }
    ],
    "appearances": [{ "id": "money-heist-series", "title": "Money Heist (La Casa de Papel)", "year": 2017, "type": "Series" }],
    "sourceAttribution": "Vancouver Media / Netflix"
  },
  {
    "id": "tokyo-money-heist",
    "slug": "tokyo-money-heist",
    "name": "Tokyo",
    "realName": "Silene Oliveira",
    "universeId": "money-heist",
    "universeName": "Money Heist (La Casa de Papel)",
    "aliases": ["Tokio", "The Guardian Angel"],
    "portrait": "https://static.wikia.nocookie.net/money-heist/images/9/93/Tokyo_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141633",
    "backgroundImage": "https://static.wikia.nocookie.net/money-heist/images/8/8b/Royal_Mint_title.jpg/revision/latest?cb=20190906085132",
    "species": "Human",
    "affiliations": ["The Resistance (La Banda)"],
    "firstAppearance": "Money Heist Part 1 Episode 1 (2017)",
    "occupation": "Heist Operative & Narrator",
    "stats": { "power": 74, "intelligence": 78, "durability": 82, "speed": 88, "combat": 90 },
    "slides": [
      {
        "title": "Fierce Heart of La Banda",
        "subtitle": "Final Stand in the Bank of Spain",
        "image": "https://static.wikia.nocookie.net/money-heist/images/9/93/Tokyo_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141633",
        "tag": "OPERATIVE",
        "caption": "Explosive under pressure yet fiercely loyal, Tokyo sacrificed herself to eliminate Gandía's elite commandos and save her crew."
      }
    ],
    "weapons": [{ "name": "M16 Assault Rifle & Grenade Harness", "type": "Tactical Firearms", "desc": "Wielded on the front lines inside both the Mint and Bank of Spain." }],
    "abilities": ["High-Risk Assault Combat", "Motorcycle Escape Driving", "Fearless Nerve Under Fire"],
    "weaknesses": ["Impulsiveness when emotions run high"],
    "biography": "A wanted fugitive recruited by The Professor, Silene Oliveira became Tokyo—the passionate narrator and frontline fighter of La Banda whose courage defined the Bank of Spain siege.",
    "relationships": [
      { "name": "The Professor", "relation": "Guardian & Mentor" },
      { "name": "Nairobi", "relation": "Best Friend" }
    ],
    "appearances": [{ "id": "money-heist-series", "title": "Money Heist (La Casa de Papel)", "year": 2017, "type": "Series" }],
    "sourceAttribution": "Vancouver Media / Netflix"
  },
  {
    "id": "berlin-money-heist",
    "slug": "berlin-money-heist",
    "name": "Berlin",
    "realName": "Andrés de Fonollosa",
    "universeId": "money-heist",
    "universeName": "Money Heist (La Casa de Papel)",
    "aliases": ["Berlín", "Commander of the Royal Mint"],
    "portrait": "https://static.wikia.nocookie.net/money-heist/images/5/52/Berlin_character_poster_-_Berlin.jpg/revision/latest?cb=20260521084708",
    "backgroundImage": "https://static.wikia.nocookie.net/money-heist/images/8/8b/Royal_Mint_title.jpg/revision/latest?cb=20190906085132",
    "species": "Human",
    "affiliations": ["The Resistance (La Banda)"],
    "firstAppearance": "Money Heist Part 1 Episode 1 (2017)",
    "occupation": "Jewel Thief & Mint Field Commander",
    "stats": { "power": 72, "intelligence": 94, "durability": 78, "speed": 74, "combat": 84 },
    "slides": [
      {
        "title": "Bella Ciao — The Last Stand",
        "subtitle": "Sacrifice at the Escape Tunnel",
        "image": "https://static.wikia.nocookie.net/money-heist/images/5/52/Berlin_character_poster_-_Berlin.jpg/revision/latest?cb=20260521084708",
        "tag": "FIELD COMMANDER",
        "caption": "Holding off tactical police behind a heavy machine gun, Berlin gave his crew the minutes needed to escape the Royal Mint."
      }
    ],
    "weapons": [{ "name": "Browning Machine Gun & Custom Sidearm", "type": "Heavy Firearms", "desc": "Used during his theatrical final stand." }],
    "abilities": ["Elegant Command & Psychological Dominance", "Art & Vault Architecture Expertise", "Calm Under Siege"],
    "weaknesses": ["Terminal Helmer's myopathy & narcissistic flair"],
    "biography": "The Professor's suave, theatrical older brother, Andrés de Fonollosa designed the Bank of Spain gold extraction plan and commanded the Royal Mint heist with chilling elegance before sacrificing himself for the crew.",
    "relationships": [{ "name": "The Professor", "relation": "Younger Brother" }],
    "appearances": [{ "id": "money-heist-series", "title": "Money Heist (La Casa de Papel)", "year": 2017, "type": "Series" }],
    "sourceAttribution": "Vancouver Media / Netflix"
  },
  {
    "id": "nairobi-money-heist",
    "slug": "nairobi-money-heist",
    "name": "Nairobi",
    "realName": "Ágata Jiménez",
    "universeId": "money-heist",
    "universeName": "Money Heist (La Casa de Papel)",
    "aliases": ["Queen of Quality Control", "Empieza el Matriarcado"],
    "portrait": "https://static.wikia.nocookie.net/money-heist/images/c/ca/Nairobi_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141631",
    "backgroundImage": "https://static.wikia.nocookie.net/money-heist/images/8/8b/Royal_Mint_title.jpg/revision/latest?cb=20190906085132",
    "species": "Human",
    "affiliations": ["The Resistance (La Banda)"],
    "firstAppearance": "Money Heist Part 1 Episode 1 (2017)",
    "occupation": "Master Counterfeiter & Gold Foundry Chief",
    "stats": { "power": 64, "intelligence": 89, "durability": 76, "speed": 74, "combat": 76 },
    "slides": [
      {
        "title": "Empieza el Matriarcado",
        "subtitle": "Running the Presses & Gold Smelting",
        "image": "https://static.wikia.nocookie.net/money-heist/images/c/ca/Nairobi_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141631",
        "tag": "MATRIARCH",
        "caption": "With infectious charisma and unmatched counterfeiting precision, Nairobi kept morale high inside both the Mint and the Bank of Spain."
      }
    ],
    "weapons": [{ "name": "Currency Printing Plates & Smelting Forges", "type": "Technical Mastery", "desc": "Turned the Royal Mint and Bank of Spain into unstoppable production lines." }],
    "abilities": ["Expert Currency Counterfeiting & Metallurgy", "Inspirational Leadership", "Hostage Motivation"],
    "weaknesses": ["Longing to reunite with her young son Axel"],
    "biography": "A brilliant counterfeiter driven by the dream of reclaiming her son, Nairobi served as the soul of La Banda—organizing both the €984M printing operation and the Bank of Spain gold melt.",
    "relationships": [
      { "name": "Tokyo", "relation": "Closest Friend" },
      { "name": "The Professor", "relation": "Commander" }
    ],
    "appearances": [{ "id": "money-heist-series", "title": "Money Heist (La Casa de Papel)", "year": 2017, "type": "Series" }],
    "sourceAttribution": "Vancouver Media / Netflix"
  },
  {
    "id": "denver-money-heist",
    "slug": "denver-money-heist",
    "name": "Denver",
    "realName": "Daniel Ramos",
    "universeId": "money-heist",
    "universeName": "Money Heist (La Casa de Papel)",
    "aliases": ["Daniel Ramos", "Iconic Laugh"],
    "portrait": "https://static.wikia.nocookie.net/money-heist/images/9/98/Denver_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141643",
    "backgroundImage": "https://static.wikia.nocookie.net/money-heist/images/8/8b/Royal_Mint_title.jpg/revision/latest?cb=20190906085132",
    "species": "Human",
    "affiliations": ["The Resistance (La Banda)"],
    "firstAppearance": "Money Heist Part 1 Episode 1 (2017)",
    "occupation": "Enforcer & Frontline Operative",
    "stats": { "power": 78, "intelligence": 72, "durability": 84, "speed": 80, "combat": 86 },
    "slides": [
      {
        "title": "Fierce Heart & Unmistakable Laugh",
        "subtitle": "Defender of La Banda",
        "image": "https://static.wikia.nocookie.net/money-heist/images/9/98/Denver_-_part_5_volume_2_poster.jpg/revision/latest?cb=20211210141643",
        "tag": "ENFORCER",
        "caption": "Brought into the Mint heist alongside his father Moscow, Denver proved to be one of the crew's bravest protectors."
      }
    ],
    "weapons": [{ "name": "Assault Rifle & Riot Shield", "type": "Tactical Gear", "desc": "Used to hold corridors against police breaches." }],
    "abilities": ["Street Brawling & Close-Quarters Firefights", "Fierce Loyalty"],
    "weaknesses": ["Hot-headed reactions in tense standoffs"],
    "biography": "Recruited alongside his father Moscow, Denver brought raw heart, street toughness, and fierce devotion to Monica Gaztambide (Stockholm) through both historic Spanish heists.",
    "relationships": [{ "name": "The Professor", "relation": "Commander" }],
    "appearances": [{ "id": "money-heist-series", "title": "Money Heist (La Casa de Papel)", "year": 2017, "type": "Series" }],
    "sourceAttribution": "Vancouver Media / Netflix"
  },
  {
    "id": "sartaj-singh",
    "slug": "sartaj-singh-sacred-games",
    "name": "Inspector Sartaj Singh",
    "realName": "Sartaj Singh",
    "universeId": "sacred-games",
    "universeName": "Sacred Games",
    "aliases": ["Sartaj", "Son of Dilbagh Singh"],
    "portrait": "https://static.wikia.nocookie.net/sacredgames/images/f/f8/Sartaaj2.jpg/revision/latest?cb=20180714054050",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/204/511629.jpg",
    "species": "Human",
    "affiliations": ["Mumbai Police"],
    "firstAppearance": "Sacred Games Season 1 Episode 1 (2018)",
    "occupation": "Senior Police Inspector",
    "stats": { "power": 64, "intelligence": 88, "durability": 80, "speed": 74, "combat": 82 },
    "slides": [
      {
        "title": "The 25-Day Countdown",
        "subtitle": "Racing to Save Mumbai",
        "image": "https://static.wikia.nocookie.net/sacredgames/images/f/f8/Sartaaj2.jpg/revision/latest?cb=20180714054050",
        "tag": "MUMBAI POLICE",
        "caption": "Refusing to bow to systemic corruption, Sartaj follows Ganesh Gaitonde's final clues into Guruji's apocalyptic conspiracy."
      }
    ],
    "weapons": [{ "name": "Service Revolver", "type": "Police Sidearm", "desc": "Standard-issue Mumbai Police sidearm." }],
    "abilities": ["Relentless Detective Instincts", "Moral Integrity Under Pressure", "Urban Pursuit Combat"],
    "weaknesses": ["Isolation within a corrupt department"],
    "biography": "An honest Mumbai Police inspector haunted by a fractured marriage and corrupt superiors, Sartaj Singh is thrust into a 25-day race to save the city after Ganesh Gaitonde's cryptic final phone call.",
    "relationships": [{ "name": "Ganesh Gaitonde", "relation": "Informant & Foil" }],
    "appearances": [{ "id": "sacred-games-series", "title": "Sacred Games", "year": 2018, "type": "Series" }],
    "sourceAttribution": "Phantom Films / Netflix"
  },
  {
    "id": "ganesh-gaitonde",
    "slug": "ganesh-gaitonde-sacred-games",
    "name": "Ganesh Gaitonde",
    "realName": "Ganesh Eknath Gaitonde",
    "universeId": "sacred-games",
    "universeName": "Sacred Games",
    "aliases": ["Apunich Bhagwan Hai", "King of Gopalmath"],
    "portrait": "https://static.tvmaze.com/uploads/images/original_untouched/160/401390.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/204/511629.jpg",
    "species": "Human",
    "affiliations": ["G-Company", "Ashram (Former)"],
    "firstAppearance": "Sacred Games Season 1 Episode 1 (2018)",
    "occupation": "Underworld Kingpin",
    "stats": { "power": 74, "intelligence": 90, "durability": 82, "speed": 72, "combat": 84 },
    "slides": [
      {
        "title": "Kabhi Kabhi Lagta Hai Apunich Bhagwan Hai",
        "subtitle": "Rise & Fall of G-Company",
        "image": "https://static.tvmaze.com/uploads/images/original_untouched/160/401390.jpg",
        "tag": "G-COMPANY",
        "caption": "Carving an empire out of Gopalmath, Gaitonde survived betrayals, gang wars, and political pawns—until learning the truth of Guruji's plan."
      }
    ],
    "weapons": [{ "name": "Gold-Trimmed Firearms & Syndicate", "type": "Crime Empire", "desc": "Controlled smuggling, real estate, and politics across Mumbai." }],
    "abilities": ["Ruthless Ambition", "Underworld Survival", "Psychological Intimidation"],
    "weaknesses": ["Paranoia and manipulation by Guruji"],
    "biography": "Born into poverty, Ganesh Gaitonde conquered Mumbai's underworld through sheer ferocity—only to discover he had been a pawn in a global apocalypse plot and entrust Sartaj Singh with saving the city.",
    "relationships": [{ "name": "Inspector Sartaj Singh", "relation": "Chosen Savior" }],
    "appearances": [{ "id": "sacred-games-series", "title": "Sacred Games", "year": 2018, "type": "Series" }],
    "sourceAttribution": "Phantom Films / Netflix"
  },
  {
    "id": "harshad-mehta",
    "slug": "harshad-mehta-scam-1992",
    "name": "Harshad Mehta",
    "realName": "Harshad Shantilal Mehta",
    "universeId": "scam-1992",
    "universeName": "Scam 1992: The Harshad Mehta Story",
    "aliases": ["The Big Bull", "Amitabh Bachchan of the Stock Market"],
    "portrait": "https://static.tvmaze.com/uploads/images/original_untouched/582/1456184.jpg",
    "backgroundImage": "https://static.tvmaze.com/uploads/images/original_untouched/521/1304758.jpg",
    "species": "Human",
    "affiliations": ["GrowMore Research & Asset Management", "Bombay Stock Exchange"],
    "firstAppearance": "Scam 1992 Episode 1 (2020)",
    "occupation": "Stockbroker & Market Mover",
    "stats": { "power": 54, "intelligence": 98, "durability": 72, "speed": 76, "combat": 50 },
    "slides": [
      {
        "title": "Risk Hai Toh Ishq Hai",
        "subtitle": "The Big Bull of Dalal Street",
        "image": "https://static.tvmaze.com/uploads/images/original_untouched/582/1456184.jpg",
        "tag": "DALAL STREET",
        "caption": "Exploiting Ready Forward deals and Bank Receipts, Harshad Mehta sent the Bombay Stock Exchange soaring before the 1992 crash."
      }
    ],
    "weapons": [{ "name": "Bank Receipts (BR) & Market Liquidity", "type": "Financial Leverage", "desc": "Channeled thousands of crores across India's banking system into equities." }],
    "abilities": ["Financial Loophole Mastery", "Magnetic Persuasion", "High-Stakes Market Instincts"],
    "weaknesses": ["Hubris and inability to stop once the bubble peaked"],
    "biography": "Starting from a cramped chawl in Bombay, Harshad Mehta rose to become India's most famous stockbroker—challenging the Bear Cartel and reshaping Dalal Street before Sucheta Dalal exposed the ₹5,000 crore securities scam.",
    "relationships": [{ "name": "Sucheta Dalal", "relation": "Investigative Adversary" }],
    "appearances": [{ "id": "scam-1992-series", "title": "Scam 1992: The Harshad Mehta Story", "year": 2020, "type": "Series" }],
    "sourceAttribution": "Applause Entertainment / SonyLIV"
  },
  {
    "id": "hulk",
    "slug": "hulk-bruce-banner",
    "name": "The Hulk",
    "realName": "Dr. Robert Bruce Banner",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": ["Smart Hulk", "The Green Goliath", "Strongest Avenger"],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/29/Hulk_Infobox.jpg/revision/latest?cb=20260925124237",
    "backgroundImage": "https://images.unsplash.com/photo-1635863138275-d9b33299680b?auto=format&fit=crop&w=1400&q=80",
    "species": "Human (Gamma Mutate)",
    "affiliations": ["Avengers", "S.H.I.E.L.D."],
    "firstAppearance": "The Incredible Hulk (2008)",
    "occupation": "Nuclear Physicist, Bio-Engineer & Avenger",
    "stats": { "power": 100, "intelligence": 97, "durability": 99, "speed": 84, "combat": 90 },
    "slides": [
      {
        "title": "The Reverse Snap (2023)",
        "subtitle": "Restoring Half of All Living Things",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/29/Hulk_Infobox.jpg/revision/latest?cb=20260925124237",
        "tag": "FOUNDING AVENGER",
        "caption": "Merging Banner's intellect with Hulk's gamma resilience, he was the only Avenger able to survive snapping the Nano Gauntlet to bring everyone back."
      }
    ],
    "weapons": [{ "name": "Gamma-Infused Fists", "type": "Raw Force", "desc": "Capable of halting a Chitauri Leviathan in a single punch." }],
    "abilities": ["Limitless Gamma Strength", "Seven PhDs in Nuclear & Bio-Physics", "Accelerated Regeneration"],
    "weaknesses": ["Severe gamma radiation strain from wielding all six Infinity Stones"],
    "biography": "Exposed to massive gamma radiation during a super-soldier experiment, nuclear genius Bruce Banner became the Hulk—eventually merging mind and muscle as Smart Hulk to restore the vanished half of the universe.",
    "relationships": [
      { "name": "Tony Stark", "relation": "Science Bro & Co-Creator of Vision" },
      { "name": "Natasha Romanoff", "relation": "Closest Confidante" }
    ],
    "appearances": [{ "id": "avengers-endgame", "title": "Avengers: Endgame", "year": 2019, "type": "Movie" }],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "black-widow",
    "slug": "black-widow-natasha-romanoff",
    "name": "Black Widow",
    "realName": "Natalia Alianovna Romanova",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "aliases": ["Natasha Romanoff", "Master Assassin"],
    "portrait": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3f/Black_Widow_Infobox.jpg/revision/latest?cb=20261121021129",
    "backgroundImage": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80",
    "species": "Human (Red Room Trained)",
    "affiliations": ["Avengers", "S.H.I.E.L.D."],
    "firstAppearance": "Iron Man 2 (2010)",
    "occupation": "Master Spy & Avenger Commander",
    "stats": { "power": 72, "intelligence": 91, "durability": 78, "speed": 88, "combat": 98 },
    "slides": [
      {
        "title": "Sacrifice on Vormir",
        "subtitle": "Whatever It Takes",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3f/Black_Widow_Infobox.jpg/revision/latest?cb=20261121021129",
        "tag": "FOUNDING AVENGER",
        "caption": "Holding the Avengers together through the five-year Blip, Natasha gave her life on Vormir so Clint Barton could bring back the Soul Stone."
      }
    ],
    "weapons": [{ "name": "Widow's Bite & Batons", "type": "Espionage Gear", "desc": "Electro-shock wrist gauntlets and collapsible shock batons." }],
    "abilities": ["Grandmaster Martial Arts & Espionage", "Expert Marksmanship & Interrogation", "Crisis Leadership"],
    "weaknesses": ["Mortal human physiology without super-serum"],
    "biography": "Raised in the Soviet Red Room program, Natasha Romanoff defected to S.H.I.E.L.D. with Clint Barton and became an indispensable founding Avenger—ultimately sacrificing herself on Vormir to save half of existence.",
    "relationships": [
      { "name": "Steve Rogers", "relation": "Closest Ally" },
      { "name": "Clint Barton", "relation": "Best Friend" }
    ],
    "appearances": [{ "id": "avengers-endgame", "title": "Avengers: Endgame", "year": 2019, "type": "Movie" }],
    "sourceAttribution": "Marvel Studios LLC"
  },
  {
    "id": "wonder-woman",
    "slug": "wonder-woman-diana-prince",
    "name": "Wonder Woman",
    "realName": "Princess Diana of Themyscira",
    "universeId": "dc-multiverse",
    "universeName": "DC Multiverse",
    "aliases": ["Diana Prince", "Amazon Princess", "God of Truth"],
    "portrait": "https://static.wikia.nocookie.net/marvel_dc/images/c/c4/Wonder_Woman_0003.jpg/revision/latest?cb=20200602032723",
    "backgroundImage": "https://static.wikia.nocookie.net/marvel_dc/images/8/84/DC_Universe.jpg/revision/latest?cb=20070223192904",
    "species": "Amazon / Demigoddess",
    "affiliations": ["Justice League", "Amazons of Themyscira"],
    "firstAppearance": "All Star Comics #8 (1941)",
    "occupation": "Warrior Ambassador & Justice League Co-Founder",
    "stats": { "power": 98, "intelligence": 90, "durability": 97, "speed": 95, "combat": 100 },
    "slides": [
      {
        "title": "Champion of Themyscira",
        "subtitle": "Trinity of the DC Multiverse",
        "image": "https://static.wikia.nocookie.net/marvel_dc/images/c/c4/Wonder_Woman_0003.jpg/revision/latest?cb=20200602032723",
        "tag": "JUSTICE LEAGUE",
        "caption": "Standing beside Superman and Batman, Diana wields divine Amazonian weaponry and centuries of combat mastery in defense of peace."
      }
    ],
    "weapons": [
      { "name": "Lasso of Truth", "type": "Divine Artifact", "desc": "Unbreakable golden lasso compelling anyone bound by it to speak absolute truth." },
      { "name": "Bracelets of Submission", "type": "Aegis Armor", "desc": "Indestructible gauntlets capable of deflecting energy blasts and divine lightning." }
    ],
    "abilities": ["Demigod Strength & Flight", "Unrivaled Sword, Shield & Lasso Combat", "Immortal Amazonian Reflexes"],
    "weaknesses": ["Piercing weapons when unarmored"],
    "biography": "Raised on the hidden paradise island of Themyscira, Princess Diana ventured into the mortal world as Wonder Woman—becoming an emblem of truth, compassion, and unmatched warrior skill in the Justice League.",
    "relationships": [
      { "name": "Batman", "relation": "Justice League Co-Founder" },
      { "name": "Superman", "relation": "Justice League Co-Founder" }
    ],
    "appearances": [{ "id": "the-dark-knight-2008", "title": "DC Justice League Archives", "year": 1941, "type": "Comics" }],
    "sourceAttribution": "DC Comics"
  },
  {
    "id": "hermione-granger",
    "slug": "hermione-granger",
    "name": "Hermione Granger",
    "realName": "Hermione Jean Granger",
    "universeId": "wizarding-world",
    "universeName": "Wizarding World",
    "aliases": ["Brightest Witch of Her Age", "Minister for Magic"],
    "portrait": "https://static.wikia.nocookie.net/harrypotter/images/3/34/Hermione_Granger.jpg/revision/latest?cb=20251206062840",
    "backgroundImage": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1400&q=80",
    "species": "Human (Muggle-Born Witch)",
    "affiliations": ["Order of the Phoenix", "Dumbledore's Army", "Ministry of Magic"],
    "firstAppearance": "Harry Potter and the Philosopher's Stone (1997)",
    "occupation": "Minister for Magic",
    "stats": { "power": 88, "intelligence": 100, "durability": 78, "speed": 82, "combat": 87 },
    "slides": [
      {
        "title": "Heart & Brains of the Golden Trio",
        "subtitle": "From Hogwarts Scholar to Minister for Magic",
        "image": "https://static.wikia.nocookie.net/harrypotter/images/3/34/Hermione_Granger.jpg/revision/latest?cb=20251206062840",
        "tag": "GOLDEN TRIO",
        "caption": "Through encyclopedic magical knowledge, quick-thinking charms, and fierce courage, Hermione saved Harry and Ron countless times."
      }
    ],
    "weapons": [{ "name": "Vine Wood & Dragon Heartstring Wand", "type": "Primary Wand", "desc": "10¾ inches; exceptionally responsive to complex spellwork." }],
    "abilities": ["Encyclopedic Spell & Potion Mastery", "Nonverbal Magic & Protean Charm", "Strategic Quick-Thinking"],
    "weaknesses": ["Perfectionism and anxiety under academic failure"],
    "biography": "A Muggle-born prodigy sorted into Gryffindor, Hermione Granger stood beside Harry Potter from the Philosopher's Stone to the Battle of Hogwarts—later rising to become Minister for Magic.",
    "relationships": [
      { "name": "Harry Potter", "relation": "Best Friend" },
      { "name": "Ron Weasley", "relation": "Husband" }
    ],
    "appearances": [{ "id": "hp-book1", "title": "Harry Potter and the Philosopher's Stone", "year": 1997, "type": "Book" }],
    "sourceAttribution": "J.K. Rowling / Warner Bros."
  },
  {
    "id": "severus-snape",
    "slug": "severus-snape",
    "name": "Severus Snape",
    "realName": "Severus Snape",
    "universeId": "wizarding-world",
    "universeName": "Wizarding World",
    "aliases": ["The Half-Blood Prince", "Double Agent"],
    "portrait": "https://static.wikia.nocookie.net/harrypotter/images/a/a3/Severus_Snape.jpg/revision/latest?cb=20150307193047",
    "backgroundImage": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1400&q=80",
    "species": "Human (Half-Blood Wizard)",
    "affiliations": ["Order of the Phoenix", "Hogwarts Staff", "Death Eaters (Double Agent)"],
    "firstAppearance": "Harry Potter and the Philosopher's Stone (1997)",
    "occupation": "Potions Master & Headmaster of Hogwarts",
    "stats": { "power": 92, "intelligence": 97, "durability": 80, "speed": 84, "combat": 93 },
    "slides": [
      {
        "title": "Always — The Prince's Tale",
        "subtitle": "The Bravest Double Agent of the Wizarding War",
        "image": "https://static.wikia.nocookie.net/harrypotter/images/a/a3/Severus_Snape.jpg/revision/latest?cb=20150307193047",
        "tag": "HALF-BLOOD PRINCE",
        "caption": "Deceiving the Dark Lord himself for seventeen years through Occlumency, Snape secretly protected Lily Potter's son until his final breath."
      }
    ],
    "weapons": [{ "name": "Sectumsempra & Custom Potions Textbook", "type": "Dark & Defensive Arts", "desc": "Original curses and improved potion recipes invented in his youth." }],
    "abilities": ["Grandmaster Occlumency (Fooling Voldemort)", "Potion Brewing & Spell Invention", "Unsupported Flight"],
    "weaknesses": ["Deeply buried grief and bitterness from his past"],
    "biography": "Reviled by students as Hogwarts's stern Potions Master, Severus Snape risked everything as Dumbledore's secret double agent inside Voldemort's inner circle—motivated 'Always' by his love for Lily Evans.",
    "relationships": [
      { "name": "Albus Dumbledore", "relation": "Secret Confidant" },
      { "name": "Harry Potter", "relation": "Secretly Protected Ward" }
    ],
    "appearances": [{ "id": "hp-book1", "title": "Harry Potter and the Philosopher's Stone", "year": 1997, "type": "Book" }],
    "sourceAttribution": "J.K. Rowling / Warner Bros."
  },
  {
    "id": "yoo-joonghyuk",
    "slug": "yoo-joonghyuk-orv",
    "name": "Yoo Joonghyuk",
    "realName": "Yoo Joonghyuk (유중혁)",
    "universeId": "omniscient-reader",
    "universeName": "Omniscient Reader's Viewpoint",
    "aliases": ["The Regressor", "Supreme King", "Punisher"],
    "portrait": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/0/02/Yjh_novel_prof.png/revision/latest?cb=20261010014117",
    "backgroundImage": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/1/1d/Volume_3-newcover.jpg/revision/latest?cb=20230527065605",
    "species": "Human (Regressor Incarnation)",
    "affiliations": ["Kim Dokja's Company"],
    "firstAppearance": "Omniscient Reader's Viewpoint Chapter 1",
    "occupation": "Protagonist of Ways of Survival & Companion",
    "stats": { "power": 98, "intelligence": 89, "durability": 96, "speed": 97, "combat": 100 },
    "slides": [
      {
        "title": "The 1,863-Turn Regressor",
        "subtitle": "Breaking the Heaven Shaking Sword",
        "image": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/0/02/Yjh_novel_prof.png/revision/latest?cb=20261010014117",
        "tag": "SUPREME KING",
        "caption": "Carrying the weight of countless failed timelines, Yoo Joonghyuk finds an unexpected anchor in Kim Dokja during his 3rd regression."
      }
    ],
    "weapons": [{ "name": "Black Heavenly Demon Sword", "type": "Star Relic", "desc": "Devastating black blade channeling Breaking the Sky Swordsmanship." }],
    "abilities": ["Regression Stigma", "Sage's Eye & Breaking the Sky Swordsmanship", "Transcendent Stage Combat"],
    "weaknesses": ["Regression depression and carrying every worldline's grief alone"],
    "biography": "The stoic, battle-hardened protagonist of 'Three Ways to Survive in a Ruined World', Yoo Joonghyuk regressed across hundreds of lifetimes until Kim Dokja altered his third turn forever.",
    "relationships": [{ "name": "Kim Dokja", "relation": "Life-and-Death Companion" }],
    "appearances": [
      { "id": "orv-manhwa", "title": "Omniscient Reader's Viewpoint", "year": 2020, "type": "Manhwa" },
      { "id": "orv-novel", "title": "Omniscient Reader's Viewpoint (Original Webnovel)", "year": 2018, "type": "Novel" }
    ],
    "sourceAttribution": "Sing Shong / Munpia / REDICE Studio"
  }
];

// =============================================================================
// SECTION 5: MEDIA & ENTERTAINMENT DATABASE (mediaData)
// What this does:
//   • Master array containing all cinema, TV series, anime, manga, manhwa,
//     webnovels, books, and cyberfiction works across all indexed universes.
// Where it's used:
//   • MediaDiscoveryPage.jsx, MediaDetailPage.jsx, CyberfictionPage.jsx, SearchModal.jsx
//
// WHAT EACH PROPERTY IN A MEDIA OBJECT IS FOR:
// ─────────────────────────────────────────────────────────────────────────────
//   • "id" & "slug": Unique ID and URL slug for "/media/:slug".
//   • "type":        Format code matching `mediaCategories.id` ("movie", "anime", "manga").
//   • "category":    Human-readable display category (e.g. "Cinema & Movies", "Manhwa").
//   • "universeId":  Foreign key linking this film or book to its fictional universe.
//   • "releaseYear": Year the work premiered or was published.
//   • "genres":      Genre tags used by filter bars (e.g. ["Action", "Sci-Fi", "Cyberpunk"]).
//   • "synopsis":    Plot summary describing the story arc.
//   • "coverImage":  The poster, volume cover, or key visual.
//   • "viewingOrder": WHAT VIEWING ORDER IS FOR:
//                    Tells the user the exact recommended chronological order to
//                    watch/read the universe (e.g. "Phase 1 - Film 1" or "Arc 2 - Volume 5").
//   • "characterIds": Array linking character profiles that star in this work.
//   • "featured":    Boolean determining if this title appears in discovery spotlights.
// =============================================================================
export const mediaData = [
  {
    "id": "iron-man-1",
    "slug": "iron-man-2008",
    "title": "Iron Man",
    "type": "movie",
    "category": "Cinema & Movies",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "releaseYear": 2008,
    "releaseDate": "May 2, 2008",
    "director": "Jon Favreau",
    "runtime": "126 min",
    "genres": [
      "Action",
      "Sci-Fi",
      "Superhero"
    ],
    "coverImage": "https://images.unsplash.com/photo-1635863138275-d9b33299680b?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "After being captured by terrorists in Afghanistan, billionaire industrialist Tony Stark constructs a high-tech suit of armor to escape and vows to use his technology to protect the innocent as the armored superhero Iron Man.",
    "characterIds": [
      "iron-man"
    ],
    "viewingOrder": "Phase 1 - Film 1",
    "externalUrl": "https://www.marvel.com/movies/iron-man",
    "sourceAttribution": "Marvel Studios / Paramount Pictures",
    "featured": true
  },
  {
    "id": "avengers-endgame",
    "slug": "avengers-endgame-2019",
    "title": "Avengers: Endgame",
    "type": "movie",
    "category": "Cinema & Movies",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "releaseYear": 2019,
    "releaseDate": "April 26, 2019",
    "director": "Anthony Russo, Joe Russo",
    "runtime": "181 min",
    "genres": [
      "Action",
      "Adventure",
      "Sci-Fi",
      "Drama"
    ],
    "coverImage": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more to reverse Thanos's actions and restore balance to the universe.",
    "characterIds": [
      "iron-man",
      "captain-america",
      "thor",
      "doctor-strange",
      "scarlet-witch",
      "thanos",
      "spider-man",
      "hulk",
      "black-widow"
    ],
    "externalUrl": "https://www.marvel.com/movies/avengers-endgame",
    "sourceAttribution": "Marvel Studios / Walt Disney Studios",
    "featured": true
  },
  {
    "id": "sw-ep5",
    "slug": "star-wars-the-empire-strikes-back",
    "title": "Star Wars: The Empire Strikes Back",
    "type": "movie",
    "category": "Cinema & Movies",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "releaseYear": 1980,
    "releaseDate": "May 21, 1980",
    "director": "Irvin Kershner",
    "runtime": "124 min",
    "genres": [
      "Action",
      "Adventure",
      "Fantasy",
      "Sci-Fi"
    ],
    "coverImage": "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "After the Rebels are overpowered by the Empire, Luke Skywalker begins his Jedi training with Yoda, while his friends are pursued across the galaxy by Darth Vader and bounty hunter Boba Fett.",
    "characterIds": [
      "darth-vader"
    ],
    "viewingOrder": "Episode V (Original Trilogy)",
    "externalUrl": "https://www.starwars.com/films/star-wars-episode-v-the-empire-strikes-back",
    "sourceAttribution": "Lucasfilm Ltd. / 20th Century Fox",
    "featured": true
  },
  {
    "id": "loki-series",
    "slug": "loki-series",
    "title": "Loki (Seasons 1 & 2)",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "releaseYear": 2021,
    "releaseDate": "June 9, 2021",
    "creator": "Michael Waldron",
    "episodes": "12 Episodes",
    "genres": [
      "Sci-Fi",
      "Fantasy",
      "Time Travel",
      "Mystery"
    ],
    "coverImage": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "The mercurial villain Loki resumes his role as the God of Mischief in a new series that takes place after the events of Avengers: Endgame, confronting the Time Variance Authority and the multiverse loom.",
    "characterIds": [
      "loki"
    ],
    "externalUrl": "https://www.marvel.com/tv-shows/loki/2",
    "sourceAttribution": "Marvel Studios"
  },
  {
    "id": "mandalorian-series",
    "slug": "the-mandalorian",
    "title": "The Mandalorian",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "releaseYear": 2019,
    "releaseDate": "November 12, 2019",
    "creator": "Jon Favreau",
    "episodes": "24 Episodes (3 Seasons)",
    "genres": [
      "Space Western",
      "Action",
      "Adventure"
    ],
    "coverImage": "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic, who adopts an infant Force-sensitive foundling named Grogu.",
    "characterIds": [
      "darth-vader"
    ],
    "viewingOrder": "New Republic Era (9 ABY)",
    "externalUrl": "https://www.starwars.com/series/the-mandalorian",
    "sourceAttribution": "Lucasfilm Ltd. / Disney+"
  },
  {
    "id": "aot-anime",
    "slug": "attack-on-titan-anime",
    "title": "Attack on Titan (Shingeki no Kyojin)",
    "type": "anime",
    "category": "Anime",
    "universeId": "attack-on-titan",
    "universeName": "Attack on Titan",
    "releaseYear": 2013,
    "releaseDate": "April 7, 2013",
    "director": "Tetsurō Araki / Yuichiro Hayashi",
    "episodes": "89 Episodes + OVAs",
    "genres": [
      "Dark Fantasy",
      "Action",
      "Military",
      "Mystery"
    ],
    "coverImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "After his hometown is destroyed and his mother is killed by Titans, Eren Yeager vows to cleanse the earth of the giant humanoids that have brought humanity to the brink of extinction.",
    "characterIds": [
      "eren-yeager"
    ],
    "viewingOrder": "Seasons 1-4 Complete",
    "externalUrl": "https://shingeki.tv/",
    "sourceAttribution": "Wit Studio / MAPPA / Kodansha",
    "featured": true
  },
  {
    "id": "sl-anime",
    "slug": "solo-leveling-anime",
    "title": "Solo Leveling (Ore dake Level Up na Ken)",
    "type": "anime",
    "category": "Anime",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "releaseYear": 2024,
    "releaseDate": "January 7, 2024",
    "director": "Shunsuke Nakashige",
    "episodes": "24+ Episodes",
    "genres": [
      "Action",
      "Fantasy",
      "Supernatural"
    ],
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBijI-bu8IShgKNV69f2ALUn_XfND4qmgNz9v7RD1Q6nHQ0856gHvUCsqXRKuqA3Vgt2atCCQQpMSyuN3THl0zqIrLunGQ9L0uhCord0M&s=10",
    "synopsis": "In a world where hunters must battle deadly monsters to protect humanity, Sung Jinwoo struggles as the weakest hunter until a secret quest gives him the unique ability to level up infinitely.",
    "characterIds": [
      "sung-jinwoo"
    ],
    "viewingOrder": "Anime Adaptation",
    "externalUrl": "https://sololeveling-anime.net/",
    "sourceAttribution": "A-1 Pictures / Aniplex / Netmarble",
    "featured": true
  },
  {
    "id": "op-anime",
    "slug": "one-piece-anime",
    "title": "One Piece",
    "type": "anime",
    "category": "Anime",
    "universeId": "one-piece",
    "universeName": "One Piece",
    "releaseYear": 1999,
    "releaseDate": "October 20, 1999",
    "director": "Kōnosuke Uda, Munehisa Sakai, Tatsuya Nagamine",
    "episodes": "1100+ Episodes",
    "genres": [
      "Adventure",
      "Fantasy",
      "Action",
      "Comedy"
    ],
    "coverImage": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "Monkey D. Luffy sails with his crew of Straw Hat Pirates through the Grand Line to find the legendary treasure One Piece and become the Pirate King.",
    "characterIds": [
      "monkey-d-luffy"
    ],
    "viewingOrder": "East Blue to Egghead Island",
    "externalUrl": "https://one-piece.com/",
    "sourceAttribution": "Toei Animation / Fuji TV / Eiichiro Oda"
  },
  {
    "id": "sl-manhwa",
    "slug": "solo-leveling-manhwa",
    "title": "Solo Leveling (Webtoon)",
    "type": "manhwa",
    "category": "Manhwa",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "releaseYear": 2018,
    "releaseDate": "March 4, 2018",
    "author": "Chugong, DUBU (Redice Studio)",
    "chapters": "200 Chapters (Complete)",
    "genres": [
      "Action",
      "Fantasy",
      "Game System",
      "Supernatural"
    ],
    "coverImage": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "The global phenomenon webtoon illustrating Sung Jinwoo's meteoric ascent from an E-Rank laughingstock into the supreme sovereign commanding millions of shadows.",
    "characterIds": [
      "sung-jinwoo"
    ],
    "viewingOrder": "Season 1, Season 2 & Side Stories",
    "externalUrl": "https://page.kakao.com/content/50866481",
    "sourceAttribution": "KakaoPage / D&C Media / Redice Studio",
    "featured": true
  },
  {
    "id": "orv-manhwa",
    "slug": "omniscient-readers-viewpoint",
    "title": "Omniscient Reader's Viewpoint",
    "type": "manhwa",
    "category": "Manhwa",
    "universeId": "omniscient-reader",
    "universeName": "Omniscient Reader's Viewpoint",
    "releaseYear": 2020,
    "releaseDate": "May 26, 2020",
    "author": "Sing Shong, Sleepy-C (Redice Studio)",
    "chapters": "210+ Chapters (Ongoing)",
    "genres": [
      "Apocalyptic Fantasy",
      "Action",
      "Psychological",
      "Metafiction"
    ],
    "coverImage": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/4/43/Kim_Dokja_Cover.jpg/revision/latest?cb=20220817132702",
    "synopsis": "Kim Dokja is the sole reader of an obscure 3,149-chapter webnovel titled 'Three Ways to Survive in an Apocalyptic World'. When the novel suddenly becomes reality, Dokja must use his exclusive knowledge to survive the brutal scenarios.",
    "characterIds": [
      "kim-dokja",
      "yoo-joonghyuk"
    ],
    "externalUrl": "https://comic.naver.com/webtoon/list?titleId=747269",
    "sourceAttribution": "Naver Webtoon / Redice Studio"
  },
  {
    "id": "aot-manga",
    "slug": "attack-on-titan-manga",
    "title": "Attack on Titan (Manga)",
    "type": "manga",
    "category": "Manga",
    "universeId": "attack-on-titan",
    "universeName": "Attack on Titan",
    "releaseYear": 2009,
    "releaseDate": "September 9, 2009",
    "author": "Hajime Isayama",
    "chapters": "139 Chapters (34 Volumes)",
    "genres": [
      "Dark Fantasy",
      "Military Fiction",
      "Post-Apocalyptic"
    ],
    "coverImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "The complete, groundbreaking original manga serialized in Bessatsu Shōnen Magazine tracing the geopolitical conflict between Paradis and the world.",
    "characterIds": [
      "eren-yeager"
    ],
    "viewingOrder": "Volumes 1 - 34",
    "externalUrl": "https://shonenmagazine.com/special_shingeki",
    "sourceAttribution": "Kodansha Comics"
  },
  {
    "id": "hp-book1",
    "slug": "harry-potter-and-the-philosophers-stone",
    "title": "Harry Potter and the Philosopher's Stone",
    "type": "book",
    "category": "Books & Literature",
    "universeId": "wizarding-world",
    "universeName": "Wizarding World",
    "releaseYear": 1997,
    "releaseDate": "June 26, 1997",
    "author": "J.K. Rowling",
    "pages": "223 pages",
    "genres": [
      "Fantasy",
      "Young Adult",
      "Mystery"
    ],
    "coverImage": "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive, whisking him away into a magical world of wizards, spells, and ancient mysteries.",
    "characterIds": [
      "harry-potter"
    ],
    "viewingOrder": "Book 1 of 7",
    "externalUrl": "https://www.wizardingworld.com/",
    "sourceAttribution": "Bloomsbury Publishing / Scholastic",
    "featured": true
  },
  {
    "id": "sl-novel",
    "slug": "solo-leveling-webnovel",
    "title": "Solo Leveling (Original Webnovel)",
    "type": "novel",
    "category": "Novels & Webnovels",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "releaseYear": 2016,
    "releaseDate": "July 25, 2016",
    "author": "Chugong",
    "chapters": "270 Chapters",
    "genres": [
      "Action",
      "Fantasy",
      "LitRPG",
      "Monarch Lore"
    ],
    "coverImage": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80",
    "synopsis": "The definitive prose edition containing the psychological depths of Sung Jinwoo's evolution, inner monologues of the Absolute Being, and the primordial war between Rulers and Monarchs.",
    "characterIds": [
      "sung-jinwoo"
    ],
    "viewingOrder": "Original Source Work",
    "externalUrl": "https://page.kakao.com/content/48787313",
    "sourceAttribution": "D&C Media (Papyrus imprint)"
  },
  {
    "id": "cyberfiction-metaverse-genesis",
    "slug": "cyberfiction-real-story-in-metaverse",
    "title": "Cyberfiction: The Real Story in the Metaverse",
    "type": "cyberfiction",
    "category": "Cyberfiction",
    "universeId": "cyberfiction",
    "universeName": "Cyberfiction Metaverse",
    "releaseYear": 2024,
    "releaseDate": "March 2024",
    "author": "Cyberfiction Collective",
    "runtime": "Interactive 300-Frame Experience",
    "genres": [
      "Cyberfiction",
      "Metaverse",
      "Virtual Reality",
      "Sci-Fi",
      "Web3"
    ],
    "coverImage": resolveAsset("cyberfiction/male0001.png"),
    "synopsis": "Cyberfiction aims to be a decentralized community that can create new values and profits through play in the virtual world. Make a story, take a chance, build and own, and maintain good humanity in the not-too-distant future.",
    "characterIds": [],
    "viewingOrder": "Core Genesis Narrative",
    "externalUrl": "/cyberfiction",
    "sourceAttribution": "Cyberfiction Project",
    "featured": true
  },
  {
    "id": "cyberfield-playground-zero",
    "slug": "cyberfield-playground-zero",
    "title": "Cyberfield: Playground Zero",
    "type": "cyberfiction",
    "category": "Cyberfiction",
    "universeId": "cyberfiction",
    "universeName": "Cyberfiction Metaverse",
    "releaseYear": 2025,
    "releaseDate": "January 2025",
    "author": "Neural Nexus Studios",
    "runtime": "Digital Chronicle",
    "genres": [
      "Cyberfiction",
      "Cyberpunk",
      "Metaverse",
      "Futurism"
    ],
    "coverImage": resolveAsset("cyberfiction/male0150.png"),
    "synopsis": "Throw away age, gender, region, and status. Don't compete, don't fight, cooperate and share with each other. Cyberfield is our playground — an expansive collective reality where human dreamers co-exist with artificial minds.",
    "characterIds": [],
    "viewingOrder": "Playground Chronicle 1",
    "externalUrl": "/cyberfiction",
    "sourceAttribution": "Cyberfiction Autonomous Labs",
    "featured": true
  },
  {
    "id": "neuromancer-cyber-saga",
    "slug": "neuromancer-matrix-chronicles",
    "title": "Neuromancer & The Matrix Protocol",
    "type": "cyberfiction",
    "category": "Cyberfiction",
    "universeId": "cyberfiction",
    "universeName": "Cyberfiction Metaverse",
    "releaseYear": 2024,
    "releaseDate": "October 2024",
    "author": "Cyberspace Archivists",
    "runtime": "Serialized Cyberspace Arc",
    "genres": [
      "Cyberfiction",
      "Cyberpunk",
      "Artificial Intelligence",
      "Decker Lore"
    ],
    "coverImage": resolveAsset("cyberfiction/male0280.png"),
    "synopsis": "A tribute to the origins of cyberfiction literature: consensual hallucinations experienced daily by billions of legitimate operators in every nation. Graphical representations of data abstracted from the banks of every computer in the human system.",
    "characterIds": [],
    "viewingOrder": "Historical Cyber Matrix",
    "externalUrl": "/cyberfiction",
    "sourceAttribution": "Loreverse Digital Archives",
    "featured": true
  },
  {
    "id": "reverend-insanity-novel",
    "slug": "reverend-insanity-novel",
    "title": "Reverend Insanity (Gu Zhen Ren)",
    "type": "novel",
    "category": "Novels & Webnovels",
    "universeId": "reverend-insanity",
    "universeName": "Reverend Insanity (Gu World)",
    "releaseYear": 2012,
    "releaseDate": "December 12, 2012",
    "author": "Gu Zhen Ren (蛊真人)",
    "chapters": "2,334 Chapters",
    "genres": [
      "Xianxia",
      "Dark Fantasy",
      "Regression",
      "Philosophical"
    ],
    "coverImage": "https://static.wikia.nocookie.net/reverend-insanity/images/6/6c/GgICV_rWAAAqxVZ.jpg/revision/latest/scale-to-width-down/800?cb=20250101003141",
    "synopsis": "After living 500 brutal years in the Gu World, demonic Gu Master Fang Yuan activates the Spring Autumn Cicada and regresses back to his 15-year-old self—wielding centuries of scheming, refined Gu lore, and ruthless resolve in pursuit of true immortality.",
    "characterIds": [
      "fang-yuan",
      "bai-ning-bing",
      "red-lotus-demon-venerable"
    ],
    "viewingOrder": "Chapters 1 – 2,334 (Six Books)",
    "externalUrl": "https://reverend-insanity.fandom.com/wiki/Reverend_Insanity",
    "sourceAttribution": "Gu Zhen Ren / Qidian",
    "featured": true
  },
  {
    "id": "lotm-novel",
    "slug": "lord-of-the-mysteries-novel",
    "title": "Lord of the Mysteries",
    "type": "novel",
    "category": "Novels & Webnovels",
    "universeId": "lord-of-the-mysteries",
    "universeName": "Lord of the Mysteries",
    "releaseYear": 2018,
    "releaseDate": "April 1, 2018",
    "author": "Cuttlefish That Loves Diving",
    "chapters": "1,432 Chapters (Complete)",
    "genres": [
      "Steampunk",
      "Lovecraftian Mystery",
      "Occult Fantasy",
      "Progression"
    ],
    "coverImage": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/5/5d/LOMEnglishWebNovelCover.jpg/revision/latest?cb=20210721223354",
    "synopsis": "Amid steam engines, dreadnoughts, and crimson moonlight, Zhou Mingrui awakens in a Victorian-era occult world as Klein Moretti—founding the secret Tarot Club above the gray fog while ascending the 22 Beyonder Pathways from Seer to True Deity.",
    "characterIds": [
      "klein-moretti",
      "audrey-hall",
      "amon"
    ],
    "viewingOrder": "Book 1 (Volumes 1 – 8: Clown to Fool)",
    "externalUrl": "https://lord-of-the-mystery.fandom.com/wiki/Lord_of_Mysteries_(Novel)",
    "sourceAttribution": "Cuttlefish That Loves Diving / Qidian",
    "featured": true
  },
  {
    "id": "lotm-coi-novel",
    "slug": "lord-of-the-mysteries-circle-of-inevitability",
    "title": "Lord of the Mysteries 2: Circle of Inevitability",
    "type": "novel",
    "category": "Novels & Webnovels",
    "universeId": "lord-of-the-mysteries",
    "universeName": "Lord of the Mysteries",
    "releaseYear": 2023,
    "releaseDate": "March 4, 2023",
    "author": "Cuttlefish That Loves Diving",
    "chapters": "1,180+ Chapters",
    "genres": [
      "Steampunk",
      "Cosmic Horror",
      "Mystery",
      "Sequel"
    ],
    "coverImage": "https://static.wikia.nocookie.net/lord-of-the-mystery/images/d/d1/LotM_EN.jpg/revision/latest?cb=20200124163108",
    "synopsis": "Set six years after The Fool's slumber as the Apocalypse draws near, Lumian Lee navigates Trier's conspiracies, Outer Deity cults, and the Tarot Club's silent preparation for cosmic war.",
    "characterIds": [
      "klein-moretti"
    ],
    "viewingOrder": "Book 2 (Post-1358 Fifth Epoch)",
    "externalUrl": "https://lord-of-the-mystery.fandom.com/wiki/Circle_of_Inevitability_(Novel)",
    "sourceAttribution": "Cuttlefish That Loves Diving / Qidian"
  },
  {
    "id": "orv-novel",
    "slug": "omniscient-readers-viewpoint-novel",
    "title": "Omniscient Reader's Viewpoint (Original Webnovel)",
    "type": "novel",
    "category": "Novels & Webnovels",
    "universeId": "omniscient-reader",
    "universeName": "Omniscient Reader's Viewpoint",
    "releaseYear": 2018,
    "releaseDate": "January 6, 2018",
    "author": "Sing Shong",
    "chapters": "551 Chapters (Complete)",
    "genres": [
      "Apocalyptic Fantasy",
      "Metafiction",
      "Action",
      "Mythology"
    ],
    "coverImage": "https://static.wikia.nocookie.net/omniscient-readers-viewpoint/images/1/1d/Volume_3-newcover.jpg/revision/latest?cb=20230527065605",
    "synopsis": "The complete original prose masterpiece following Kim Dokja, the sole reader of a 3,149-chapter apocalyptic webnovel, as constellations, scenarios, and stories collide into reality.",
    "characterIds": [
      "kim-dokja",
      "yoo-joonghyuk"
    ],
    "externalUrl": "https://omniscient-readers-viewpoint.fandom.com/wiki/Omniscient_Reader%27s_Viewpoint",
    "sourceAttribution": "Sing Shong / Munpia"
  },
  {
    "id": "doctor-strange-2016",
    "slug": "doctor-strange-2016",
    "title": "Doctor Strange",
    "type": "movie",
    "category": "Cinema & Movies",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "releaseYear": 2016,
    "releaseDate": "November 4, 2016",
    "director": "Scott Derrickson",
    "runtime": "115 min",
    "genres": [
      "Action",
      "Fantasy",
      "Superhero",
      "Mystic Arts"
    ],
    "coverImage": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/8/8b/DrStrangePoster2.jpg/revision/latest/scale-to-width-down/810?cb=20160724020506",
    "synopsis": "After a tragic accident ruins his hands, brilliant neurosurgeon Stephen Strange travels to Kamar-Taj and unlocks the hidden dimensions of the Mystic Arts to protect Earth from Dormammu.",
    "characterIds": [
      "doctor-strange"
    ],
    "viewingOrder": "Phase 3 - Film 2",
    "externalUrl": "https://www.marvel.com/movies/doctor-strange",
    "sourceAttribution": "Marvel Studios"
  },
  {
    "id": "the-dark-knight-2008",
    "slug": "the-dark-knight-2008",
    "title": "The Dark Knight",
    "type": "movie",
    "category": "Cinema & Movies",
    "universeId": "dc-multiverse",
    "universeName": "DC Multiverse",
    "releaseYear": 2008,
    "releaseDate": "July 18, 2008",
    "director": "Christopher Nolan",
    "runtime": "152 min",
    "genres": [
      "Action",
      "Crime",
      "Drama",
      "Superhero"
    ],
    "coverImage": "https://static.wikia.nocookie.net/batman/images/3/30/SpinMagAd.jpg/revision/latest?cb=20160216165714",
    "synopsis": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    "characterIds": [
      "batman",
      "joker"
    ],
    "viewingOrder": "Dark Knight Trilogy - Film 2",
    "externalUrl": "https://www.dc.com/",
    "sourceAttribution": "Warner Bros. Pictures / DC Entertainment",
    "featured": true
  },
  {
    "id": "panchayat-series",
    "slug": "panchayat-web-series",
    "title": "Panchayat",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "panchayat",
    "universeName": "Panchayat (Phulera)",
    "releaseYear": 2020,
    "releaseDate": "April 3, 2020",
    "creator": "Chandan Kumar / Deepak Kumar Mishra (TVF)",
    "episodes": "24 Episodes (3 Seasons)",
    "genres": ["Comedy", "Drama", "Indian Web Series", "Slice of Life"],
    "coverImage": "https://static.tvmaze.com/uploads/images/original_untouched/517/1293627.jpg",
    "synopsis": "Engineering graduate Abhishek Tripathi settles for a job as secretary of a gram panchayat in the remote village of Phulera, Uttar Pradesh—discovering warmth, friendship, and grassroots politics along the way.",
    "characterIds": ["abhishek-tripathi", "pradhan-ji", "manju-devi", "vikas-shukla"],
    "viewingOrder": "Seasons 1 – 3",
    "externalUrl": "https://www.primevideo.com/",
    "sourceAttribution": "The Viral Fever (TVF) / Amazon Prime Video",
    "featured": true
  },
  {
    "id": "gow-film",
    "slug": "gangs-of-wasseypur-saga",
    "title": "Gangs of Wasseypur (Parts 1 & 2)",
    "type": "movie",
    "category": "Cinema & Movies",
    "universeId": "gangs-of-wasseypur",
    "universeName": "Gangs of Wasseypur",
    "releaseYear": 2012,
    "releaseDate": "June 22, 2012",
    "director": "Anurag Kashyap",
    "runtime": "321 min (2 Parts)",
    "genres": ["Crime", "Action", "Drama", "Indian Cinema"],
    "coverImage": "https://upload.wikimedia.org/wikipedia/commons/7/75/Manoj_Bajpai_at_52nd_IFFI.jpg",
    "synopsis": "A clash between Sultan and Shahid Khan leads to the expulsion of Shahid's family from Wasseypur, igniting a deadly three-generation blood feud against politician Ramadhir Singh.",
    "characterIds": ["sardar-khan", "faizal-khan", "ramadhir-singh", "nagma-khatoon", "shahid-khan"],
    "viewingOrder": "Part 1 followed by Part 2",
    "externalUrl": "https://en.wikipedia.org/wiki/Gangs_of_Wasseypur",
    "sourceAttribution": "Viacom18 Motion Pictures / Anurag Kashyap Films",
    "featured": true
  },
  {
    "id": "mirzapur-series",
    "slug": "mirzapur-web-series",
    "title": "Mirzapur",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "mirzapur",
    "universeName": "Mirzapur",
    "releaseYear": 2018,
    "releaseDate": "November 16, 2018",
    "creator": "Karan Anshuman, Puneet Krishna",
    "episodes": "29 Episodes (3 Seasons)",
    "genres": ["Crime", "Thriller", "Action", "Indian Web Series"],
    "coverImage": "https://static.tvmaze.com/uploads/images/original_untouched/619/1549499.jpg",
    "synopsis": "A shocking incident at a wedding procession ignites a ruthless power struggle between carpet mafia don Kaleen Bhaiya, his volatile son Munna, and the Pandit brothers for the throne of Mirzapur.",
    "characterIds": ["kaleen-bhaiya", "guddu-pandit", "munna-tripathi", "golu-gupta"],
    "viewingOrder": "Seasons 1 – 3",
    "externalUrl": "https://www.primevideo.com/",
    "sourceAttribution": "Excel Entertainment / Amazon Prime Video",
    "featured": true
  },
  {
    "id": "money-heist-series",
    "slug": "money-heist-la-casa-de-papel",
    "title": "Money Heist (La Casa de Papel)",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "money-heist",
    "universeName": "Money Heist (La Casa de Papel)",
    "releaseYear": 2017,
    "releaseDate": "May 2, 2017",
    "creator": "Álex Pina",
    "episodes": "41 Episodes (5 Parts)",
    "genres": ["Heist", "Crime", "Thriller", "Drama"],
    "coverImage": "https://static.tvmaze.com/uploads/images/original_untouched/376/940830.jpg",
    "synopsis": "An enigmatic mastermind known as The Professor recruits eight specialists with nothing to lose to execute two audacious heists—the Royal Mint of Spain and the Bank of Spain.",
    "characterIds": ["the-professor", "tokyo-money-heist", "berlin-money-heist", "nairobi-money-heist", "denver-money-heist"],
    "viewingOrder": "Parts 1 – 5 Complete",
    "externalUrl": "https://www.netflix.com/title/80192098",
    "sourceAttribution": "Vancouver Media / Netflix",
    "featured": true
  },
  {
    "id": "sacred-games-series",
    "slug": "sacred-games-web-series",
    "title": "Sacred Games",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "sacred-games",
    "universeName": "Sacred Games",
    "releaseYear": 2018,
    "releaseDate": "July 6, 2018",
    "creator": "Vikramaditya Motwane, Anurag Kashyap",
    "episodes": "16 Episodes (2 Seasons)",
    "genres": ["Neo-Noir", "Crime", "Thriller", "Indian Web Series"],
    "coverImage": "https://static.tvmaze.com/uploads/images/original_untouched/204/511629.jpg",
    "synopsis": "A link in their pasts leads an honest Mumbai cop to a fugitive gang boss, whose cryptic warning spurs the officer on a quest to save Mumbai from cataclysm within 25 days.",
    "characterIds": ["sartaj-singh", "ganesh-gaitonde"],
    "viewingOrder": "Seasons 1 & 2 Complete",
    "externalUrl": "https://www.netflix.com/title/80115328",
    "sourceAttribution": "Phantom Films / Netflix"
  },
  {
    "id": "scam-1992-series",
    "slug": "scam-1992-harshad-mehta",
    "title": "Scam 1992: The Harshad Mehta Story",
    "type": "series",
    "category": "Television & Web Series",
    "universeId": "scam-1992",
    "universeName": "Scam 1992: The Harshad Mehta Story",
    "releaseYear": 2020,
    "releaseDate": "October 9, 2020",
    "creator": "Hansal Mehta",
    "episodes": "10 Episodes (Limited Series)",
    "genres": ["Biographical", "Crime", "Financial Drama", "Indian Web Series"],
    "coverImage": "https://static.tvmaze.com/uploads/images/original_untouched/521/1304758.jpg",
    "synopsis": "Set in 1980s and 90s Bombay, the gripping true-inspired story of stockbroker Harshad Mehta—who took the stock market to dizzying heights before his catastrophic fall.",
    "characterIds": ["harshad-mehta"],
    "viewingOrder": "Complete 10-Episode Series",
    "externalUrl": "https://www.sonyliv.com/",
    "sourceAttribution": "Applause Entertainment / Studio NEXT"
  }
];

// =============================================================================
// SECTION 6: WIKI LORE ARTICLES DATABASE (articlesData)
// What this does:
//   • Master array containing deep editorial encyclopedia lore articles.
//   • Covers legendary artifacts (Infinity Stones, Kamish's Wrath), metaphysical systems
//     (The System, Force Cosmology), organizations, and primordial magic lore.
//   • Each entry stores: id, slug, title, type, category, universeId, summary,
//     inDepthLore sections, keyProperties, historicalWielders, and related article links.
// Where it's used:
//   • WikiArticlePage.jsx, HomePage.jsx, UniversePage.jsx, SearchModal.jsx
// =============================================================================
export const articlesData = [
  {
    "id": "infinity-stones",
    "slug": "the-infinity-stones",
    "title": "The Infinity Stones",
    "type": "artifact",
    "category": "Cosmic Relics",
    "universeId": "mcu",
    "universeName": "Marvel Cinematic Universe",
    "summary": "Six singularities compressed into concentrated ingots at the dawn of the cosmos, controlling Space, Reality, Power, Soul, Mind, and Time.",
    "author": "Loreverse Editorial Archivist",
    "lastUpdated": "October 2026",
    "infobox": [
      {
        "label": "Origin",
        "value": "Big Bang Primordial Singularities"
      },
      {
        "label": "Count",
        "value": "6 Unique Singularities"
      },
      {
        "label": "Primary Vessel",
        "value": "Infinity Gauntlet / Nano Gauntlet"
      },
      {
        "label": "Current Status",
        "value": "Atomized / Restored across Timelines"
      },
      {
        "label": "Universe",
        "value": "Marvel Cinematic Universe"
      }
    ],
    "sections": [
      {
        "heading": "Cosmic Creation & Composition",
        "content": "Before creation itself, there were six singularities. Then the universe exploded into existence, and the remnants of these systems were forged into concentrated ingots: the Infinity Stones. Each stone governs a fundamental aspect of reality. A being of immense physical fortitude can harness the power of an individual stone, but wielding all six simultaneously grants godlike command over the entirety of existence."
      },
      {
        "heading": "The Six Aspects",
        "content": "1. Space Stone (Tesseract): Controls teleportation and spatial dimensions.\n2. Mind Stone (Scepter): Bestows telepathy, advanced consciousness, and energy blasts.\n3. Reality Stone (Aether): Transmutes matter and defies physical laws.\n4. Power Stone (Orb): Unleashes catastrophic kinetic destruction capable of sterilizing planets.\n5. Time Stone (Eye of Agamotto): Enables manipulation of temporal flow, paradox loops, and forward precognition.\n6. Soul Stone (Vormir): Governs spirits, requiring the sacrifice of that which the seeker loves most."
      },
      {
        "heading": "The Decimation & Time Heist",
        "content": "In 2018, the warlord Thanos successfully gathered all six stones and executed the Decimation, wiping out fifty percent of all living beings before reducing the stones to atoms. Five years later, the surviving Avengers traveled through the Quantum Realm to borrow alternate stones, constructing Tony Stark's Nano Gauntlet to undo the catastrophic snap."
      }
    ],
    "relatedArticles": [
      "iron-man-tony-stark",
      "avengers-endgame-2019"
    ],
    "sourceAttribution": "Marvel Studios / Marvel Entertainment"
  },
  {
    "id": "the-force",
    "slug": "the-force-and-lightsaber-combat",
    "title": "The Force & Lightsaber Combat",
    "type": "concept",
    "category": "Cosmic Metaphysics",
    "universeId": "star-wars",
    "universeName": "Star Wars",
    "summary": "An energy field created by all living things that surrounds, penetrates, and binds the galaxy together, harnessed through seven classic lightsaber forms.",
    "author": "Jedi Archives Curator",
    "lastUpdated": "September 2026",
    "infobox": [
      {
        "label": "Classification",
        "value": "Universal Energy Field"
      },
      {
        "label": "Aspects",
        "value": "Light Side (Ashla) & Dark Side (Bogan)"
      },
      {
        "label": "Primary Practitioners",
        "value": "Jedi Knights & Sith Lords"
      },
      {
        "label": "Signature Weapon",
        "value": "Kyber Crystal Lightsaber"
      },
      {
        "label": "Universe",
        "value": "Star Wars"
      }
    ],
    "sections": [
      {
        "heading": "Nature of the Force",
        "content": "The Force consists of two interdependent aspects: the Living Force, generated by all organic life, and the Cosmic Force, which binds the universe and guides destiny. Symbiotic microscopic life-forms known as midi-chlorians reside within all cells, communicating the will of the Force to sensitive individuals."
      },
      {
        "heading": "The Seven Forms of Lightsaber Combat",
        "content": "Over millennia, the Jedi developed seven distinct combat disciplines:\n• Form I (Shii-Cho): The foundational Way of the Sarlacc.\n• Form II (Makashi): Elegant dueling discipline designed for blade-to-blade precision.\n• Form III (Soresu): Supreme defensive resilience capable of deflecting blaster fire.\n• Form IV (Ataru): High-velocity acrobatic offense utilizing Force-assisted jumps.\n• Form V (Shien / Djem So): Counter-attacking mastery pioneered by Anakin Skywalker.\n• Form VI (Niman): Balanced diplomat form blending telekinesis with strikes.\n• Form VII (Juyo / Vaapad): Unorthodox discipline channeling inner darkness without succumbing to it."
      }
    ],
    "relatedArticles": [
      "darth-vader-anakin-skywalker",
      "star-wars-the-empire-strikes-back"
    ],
    "sourceAttribution": "Lucasfilm Ltd."
  },
  {
    "id": "shadow-monarch-lore",
    "slug": "shadow-monarch-and-primordial-rulers",
    "title": "The Shadow Monarch & Primordial Rulers",
    "type": "faction",
    "category": "Mythology & Cosmography",
    "universeId": "solo-leveling",
    "universeName": "Solo Leveling",
    "summary": "The ancient war between the Emissaries of Light (Rulers) and the Lords of Darkness (Monarchs), culminating in the coronation of Sung Jinwoo.",
    "author": "Hunter Lore Guild",
    "lastUpdated": "August 2026",
    "infobox": [
      {
        "label": "Supreme Sovereign",
        "value": "Sung Jinwoo (Formerly Ashborn)"
      },
      {
        "label": "Capital Realm",
        "value": "Land of Eternal Rest"
      },
      {
        "label": "Army Size",
        "value": "Over 10 Million Shadows"
      },
      {
        "label": "Opposing Faction",
        "value": "Monarchs of Destruction & Frost"
      },
      {
        "label": "Universe",
        "value": "Solo Leveling"
      }
    ],
    "sections": [
      {
        "heading": "The Genesis of the Absolute Being",
        "content": "In the primordial void, the Absolute Being divided light into Rulers and darkness into Monarchs. The Monarchs were driven by an innate urge to destroy existence, while the Rulers were compelled to protect it. Weary of endless stalemate, seven of the eight Rulers rebelled against their creator, discovering the Absolute Being viewed their bloodshed as mere entertainment."
      },
      {
        "heading": "Ashborn's Transformation",
        "content": "Ashborn, the greatest of the Rulers who remained loyal to the Absolute Being, fell in battle against his fellow comrades. Upon death, he realized the creator had hidden inside him the power of death itself. Rising as the Monarch of Shadows, he possessed the unique ability to turn departed souls into immortal soldiers."
      },
      {
        "heading": "Inheritance by Sung Jinwoo",
        "content": "Seeking a mortal vessel capable of containing his immense spiritual weight, Ashborn partnered with the Architect to create the 'System'. After witnessing Sung Jinwoo's unbreakable willpower, Ashborn relinquished his heart and throne, naming Jinwoo the definitive Shadow Monarch."
      }
    ],
    "relatedArticles": [
      "sung-jinwoo",
      "solo-leveling-manhwa"
    ],
    "sourceAttribution": "Chugong / D&C Media"
  },
  {
    "id": "titans-and-paths",
    "slug": "titans-and-the-paths",
    "title": "Titan Shifting & The Paths",
    "type": "concept",
    "category": "Metaphysics & Biology",
    "universeId": "attack-on-titan",
    "universeName": "Attack on Titan",
    "summary": "The intangible coordinate plane connecting all Subjects of Ymir to the Founder, enabling instantaneous transfer of flesh, blood, and memories.",
    "author": "Survey Corps Historian",
    "lastUpdated": "July 2026",
    "infobox": [
      {
        "label": "Originator",
        "value": "Ymir Fritz (2,000 Years Ago)"
      },
      {
        "label": "The Nine Titans",
        "value": "Founding, Attack, Colossal, Armored, Female, Beast, Jaw, Cart, War Hammer"
      },
      {
        "label": "The Coordinate",
        "value": "Single Nexus Tree in the Paths"
      },
      {
        "label": "Lifespan Penalty",
        "value": "Curse of Ymir (13 Years)"
      },
      {
        "label": "Universe",
        "value": "Attack on Titan"
      }
    ],
    "sections": [
      {
        "heading": "The Origin of Titan Power",
        "content": "Titan power originated when the slave girl Ymir Fritz made contact with the source of all living matter beneath a giant tree. Transformed into the first Titan, she served King Fritz of Eldia. Upon her death, her soul entered an otherworldly coordinate realm known as the 'Paths', where she tirelessly molded Titan bodies out of sand across limitless timelessness."
      },
      {
        "heading": "The Coordinate and Memory Inheritance",
        "content": "The Paths transcend physical distance and time. Whenever an Eldian injects Titan spinal fluid or shifts into one of the Nine Titans, flesh and bone flow instantly through the Paths. Shifters inherit memories from predecessors, and the Attack Titan uniquely possesses the ability to receive memories from future successors."
      }
    ],
    "relatedArticles": [
      "eren-yeager",
      "attack-on-titan-manga"
    ],
    "sourceAttribution": "Hajime Isayama / Kodansha"
  },
  {
    "id": "gu-world-cultivation",
    "slug": "nine-rank-gu-system-and-spring-autumn-cicada",
    "title": "The Nine-Rank Gu System & Spring Autumn Cicada",
    "type": "concept",
    "category": "Cultivation & Metaphysics",
    "universeId": "reverend-insanity",
    "universeName": "Reverend Insanity (Gu World)",
    "summary": "The cultivation hierarchy of the Five Regions from Rank 1 Mortal Apertures to Rank 9 Venerables, and the time-reversing Spring Autumn Cicada.",
    "author": "Gu World Archivist",
    "lastUpdated": "December 2026",
    "infobox": [
      {
        "label": "Cultivation Tiers",
        "value": "Ranks 1–5 (Mortal) · Ranks 6–8 (Immortal) · Rank 9 (Venerable)"
      },
      {
        "label": "Supreme Rule",
        "value": "Man is the spirit of all living beings; Gu is the essence of heaven and earth"
      },
      {
        "label": "Signature Gu",
        "value": "Spring Autumn Cicada"
      },
      {
        "label": "Universe",
        "value": "Reverend Insanity (Gu World)"
      }
    ],
    "sections": [
      {
        "heading": "Nurture, Use, and Refine",
        "content": "Gu are mystical insects containing fragments of the Great Dao. Gu Masters refine them using primeval essence inside their apertures, following the iron rule that there are no invincible Gu—only invincible Gu Masters."
      },
      {
        "heading": "Ascension & Rank 9 Venerables",
        "content": "Passing Mortal Ranks 1 through 5 requires balancing Heaven, Earth, and Human Qi during Immortal Ascension into Rank 6. Across millions of years, only ten legendary figures ever reached Rank 9 Venerable, standing invincible over their eras."
      }
    ],
    "relatedArticles": [
      "fang-yuan-reverend-insanity",
      "reverend-insanity-novel"
    ],
    "sourceAttribution": "Gu Zhen Ren / Qidian"
  },
  {
    "id": "beyonder-pathways-sefirah",
    "slug": "22-beyonder-pathways-and-sefirah-castle",
    "title": "The 22 Beyonder Pathways & Sefirah Castle",
    "type": "concept",
    "category": "Occult Cosmology",
    "universeId": "lord-of-the-mysteries",
    "universeName": "Lord of the Mysteries",
    "summary": "The Law of Beyonder Characteristics Conservation, the Acting Method for digesting Sequence potions, and the gray-fog realm of Sefirah Castle.",
    "author": "Tarot Club Scribe",
    "lastUpdated": "December 2026",
    "infobox": [
      {
        "label": "Sequence Tiers",
        "value": "Sequence 9 (Low) → Sequence 5 (Mid) → Sequence 4–3 (Saints) → Sequence 2–1 (Angels) → Sequence 0 (True God)"
      },
      {
        "label": "Golden Rule",
        "value": "The Acting Method (Digesting the Potion Name)"
      },
      {
        "label": "Sefirah",
        "value": "Sefirah Castle (Fool, Door & Error)"
      },
      {
        "label": "Universe",
        "value": "Lord of the Mysteries"
      }
    ],
    "sections": [
      {
        "heading": "The Acting Method & Risk of Losing Control",
        "content": "Every potion contains residual mental imprints of the Original Creator. Beyonders who blindly advance succumb to madness and mutate into monsters; only by acting in harmony with the potion's title—such as Clown, Magician, or Faceless—can one safely digest the Beyonder characteristic."
      },
      {
        "heading": "Sefirah Castle Above the Gray Fog",
        "content": "Hovering outside the material world above an endless gray fog, Sefirah Castle serves as both the anchor of the Mysteries pathways and the secret meeting hall where Klein Moretti convenes the Tarot Club."
      }
    ],
    "relatedArticles": [
      "klein-moretti-the-fool",
      "lord-of-the-mysteries-novel"
    ],
    "sourceAttribution": "Cuttlefish That Loves Diving / Qidian"
  }
];

// =============================================================================
// SECTION 7: CONTENT QUERY SERVICE (contentService)
// What this does:
//   • Acts as the application's clean ORM / data-access layer.
//   • Provides helper query methods so pages can fetch data without manual loops:
//       - Universes: getAllUniverses, getFeaturedUniverses, getUniverseBySlug
//       - Characters: getAllCharacters, getCharacterBySlug, getCharactersByUniverse
//       - Media: getAllMedia, getMediaByType, getMediaBySlug, getCyberfictionMedia
//       - Articles: getAllArticles, getArticleBySlug, getArticlesByUniverse
//       - Metadata counts & aggregations: getGlobalStats
// Where it's used:
//   • Consumed by practically every page and component across the app.
// =============================================================================
export const contentService = {
  // Universes
  getAllUniverses: () => universesData,
  getFeaturedUniverses: () => universesData.filter((u) => u.featured),
  getUniverseBySlug: (slug) => universesData.find((u) => u.slug === slug),
  getUniverseById: (id) => universesData.find((u) => u.id === id),

  // Characters
  getAllCharacters: () => charactersData,
  getCharacterBySlug: (slug) => charactersData.find((c) => c.slug === slug),
  getCharactersByUniverse: (universeId) => charactersData.filter((c) => c.universeId === universeId),
  getFeaturedCharacters: () => charactersData.slice(0, 4),

  // Media
  getAllMedia: () => mediaData,
  getMediaBySlug: (slug) => mediaData.find((m) => m.slug === slug),
  getMediaByType: (type) => mediaData.filter((m) => m.type.toLowerCase() === type.toLowerCase()),
  getCyberfictionMedia: () => mediaData.filter((m) => m.type.toLowerCase() === "cyberfiction" || m.genres?.includes("Cyberfiction")),
  getMediaByUniverse: (universeId) => mediaData.filter((m) => m.universeId === universeId),
  getFeaturedMedia: () => mediaData.filter((m) => m.featured),

  // Articles
  getAllArticles: () => articlesData,
  getArticleBySlug: (slug) => articlesData.find((a) => a.slug === slug),
  getArticlesByUniverse: (universeId) => articlesData.filter((a) => a.universeId === universeId),
  getFeaturedArticles: () => articlesData.slice(0, 3),

  // Full Universe Payload
  getUniverseFullDetails: (slug) => {
    const universe = universesData.find((u) => u.slug === slug);
    if (!universe) return null;

    const characters = charactersData.filter((c) => c.universeId === universe.id);
    const media = mediaData.filter((m) => m.universeId === universe.id);
    const articles = articlesData.filter((a) => a.universeId === universe.id);

    return {
      ...universe,
      characters,
      media,
      articles
    };
  }
};

// =============================================================================
// SECTION 8: GLOBAL MULTI-INDEX SEARCH SERVICE (searchService)
// What this does:
//   • Powers the global search bar and ⌘K search modal.
//   • Takes a search text query and searches simultaneously across 4 datasets:
//       1. Universes (name, description, tagline)
//       2. Characters (name, realName, aliases, biography)
//       3. Media (title, synopsis, genres)
//       4. Articles (title, summary)
//   • Supports filtering by universeId and entity type (all, universe, character, media, article).
//   • Returns standardized result objects grouped by category with total counts.
// Where it's used:
//   • SearchModal.jsx, SearchPage.jsx
// =============================================================================
export const searchService = {
  search: (query, { type = "all", universeId = "all" } = {}) => {
    if (!query || typeof query !== "string") {
      return { total: 0, results: [], groups: {} };
    }

    const q = query.trim().toLowerCase();
    if (!q) {
      return { total: 0, results: [], groups: {} };
    }

    let allResults = [];

    // Search Universes
    if (type === "all" || type === "universe") {
      universesData.forEach((u) => {
        const matchName = u.name.toLowerCase().includes(q);
        const matchDesc = u.description.toLowerCase().includes(q);
        const matchTag = u.tagline && u.tagline.toLowerCase().includes(q);
        if (matchName || matchDesc || matchTag) {
          allResults.push({
            id: u.id,
            slug: u.slug,
            title: u.name,
            subtitle: `${u.category} · Debut ${u.debutYear}`,
            type: "universe",
            url: `/universes/${u.slug}`,
            image: u.bannerImage,
            universeId: u.id
          });
        }
      });
    }

    // Search Characters
    if (type === "all" || type === "character") {
      charactersData.forEach((c) => {
        const matchName = c.name.toLowerCase().includes(q);
        const matchReal = c.realName && c.realName.toLowerCase().includes(q);
        const matchAlias = c.aliases && c.aliases.some((a) => a.toLowerCase().includes(q));
        const matchBio = c.biography.toLowerCase().includes(q);
        if (matchName || matchReal || matchAlias || matchBio) {
          allResults.push({
            id: c.id,
            slug: c.slug,
            title: c.name,
            subtitle: `${c.universeName} · ${c.species}`,
            type: "character",
            url: `/characters/${c.slug}`,
            image: c.portrait,
            universeId: c.universeId
          });
        }
      });
    }

    // Search Media
    if (type === "all" || type === "media") {
      mediaData.forEach((m) => {
        const matchTitle = m.title.toLowerCase().includes(q);
        const matchSynopsis = m.synopsis.toLowerCase().includes(q);
        const matchGenre = m.genres && m.genres.some((g) => g.toLowerCase().includes(q));
        if (matchTitle || matchSynopsis || matchGenre) {
          allResults.push({
            id: m.id,
            slug: m.slug,
            title: m.title,
            subtitle: `${m.universeName} · ${m.type.toUpperCase()} (${m.releaseYear})`,
            type: "media",
            url: `/media/${m.slug}`,
            image: m.coverImage,
            universeId: m.universeId
          });
        }
      });
    }

    // Search Articles
    if (type === "all" || type === "article") {
      articlesData.forEach((a) => {
        const matchTitle = a.title.toLowerCase().includes(q);
        const matchSummary = a.summary.toLowerCase().includes(q);
        if (matchTitle || matchSummary) {
          allResults.push({
            id: a.id,
            slug: a.slug,
            title: a.title,
            subtitle: `${a.universeName} · ${a.category}`,
            type: "article",
            url: `/articles/${a.slug}`,
            image: a.coverImage || null,
            universeId: a.universeId
          });
        }
      });
    }

    if (universeId && universeId !== "all") {
      allResults = allResults.filter((item) => item.universeId === universeId);
    }

    const groups = {
      universes: allResults.filter((r) => r.type === "universe"),
      characters: allResults.filter((r) => r.type === "character"),
      media: allResults.filter((r) => r.type === "media"),
      articles: allResults.filter((r) => r.type === "article")
    };

    return {
      total: allResults.length,
      results: allResults,
      groups
    };
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
// 10. REACT CONTEXT: PERSONAL LIBRARY (replaces old Zustand store)
// ═══════════════════════════════════════════════════════════════════════════════
//
// HOW IT WORKS (step by step):
//
//   1. getInitialLibrary() loads saved bookmarks from the browser's localStorage.
//      If nothing is saved yet, it provides a few starter items.
//
//   2. libraryReducer() handles every type of change (add, remove, update, clear).
//      Think of it like a switchboard: you tell it WHAT to do, it figures out HOW.
//
//   3. LibraryProvider is a React component that wraps the app.
//      It holds the state (items) and passes it down so every child can read it.
//
//   4. useLibrary() is a custom hook that any component calls to:
//      - Read the current items list
//      - Check if something is bookmarked (isInLibrary)
//      - Add / remove / update / clear items
//
// ═══════════════════════════════════════════════════════════════════════════════

const LIBRARY_STORAGE_KEY = "loreverse_personal_library_v1";

// Step 1: Load saved library from browser storage (or use defaults)
const getInitialLibrary = () => {
  try {
    const saved = localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (err) {
    console.warn("Could not load library from localStorage:", err);
  }
  return [
    {
      id: "iron-man-1",
      slug: "iron-man-2008",
      title: "Iron Man",
      type: "movie",
      category: "Cinema & Movies",
      status: "completed",
      coverImage: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?auto=format&fit=crop&w=1000&q=80",
      universeName: "Marvel Cinematic Universe",
      addedAt: new Date().toISOString()
    },
    {
      id: "sl-manhwa",
      slug: "solo-leveling-manhwa",
      title: "Solo Leveling (Webtoon)",
      type: "manhwa",
      category: "Manhwa",
      status: "reading",
      coverImage: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80",
      universeName: "Solo Leveling",
      addedAt: new Date().toISOString()
    },
    {
      id: "infinity-stones",
      slug: "the-infinity-stones",
      title: "The Infinity Stones",
      type: "article",
      category: "Cosmic Relics",
      status: "bookmarked",
      coverImage: null,
      universeName: "Marvel Cinematic Universe",
      addedAt: new Date().toISOString()
    }
  ];
};

// Helper: persist the items list to browser localStorage
const saveLibraryToLocalStorage = (items) => {
  try {
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error("Failed to save personal library:", err);
  }
};

// Step 2: The reducer — handles all library state changes
// Every "action" has a { type, payload } shape.
// The reducer returns the NEW items array after applying the action.
function libraryReducer(items, action) {
  let updated;

  switch (action.type) {
    case "ADD_ITEM": {
      // Don't add duplicates
      if (items.some((i) => i.id === action.payload.item.id)) return items;

      const newEntry = {
        id: action.payload.item.id,
        slug: action.payload.item.slug,
        title: action.payload.item.title || action.payload.item.name,
        type: action.payload.item.type || "media",
        category: action.payload.item.category || "General",
        status: action.payload.status,
        coverImage: action.payload.item.coverImage || action.payload.item.portrait || null,
        universeName: action.payload.item.universeName || "Fictional Universe",
        addedAt: new Date().toISOString()
      };
      updated = [newEntry, ...items];
      saveLibraryToLocalStorage(updated);
      return updated;
    }

    case "REMOVE_ITEM": {
      updated = items.filter((item) => item.id !== action.payload.id);
      saveLibraryToLocalStorage(updated);
      return updated;
    }

    case "UPDATE_STATUS": {
      updated = items.map((item) => {
        if (item.id === action.payload.id) {
          return { ...item, status: action.payload.newStatus };
        }
        return item;
      });
      saveLibraryToLocalStorage(updated);
      return updated;
    }

    case "CLEAR": {
      saveLibraryToLocalStorage([]);
      return [];
    }

    default:
      return items;
  }
}

// Step 3: Create the Context "mailbox"
const LibraryContext = createContext(null);

// Step 3b: The Provider component — wraps the app in main.jsx or App.jsx
export function LibraryProvider({ children }) {
  // useReducer gives us [currentState, dispatch].
  // "dispatch" is a function we call to trigger an action in the reducer.
  const [items, dispatch] = useReducer(libraryReducer, null, getInitialLibrary);

  // Build helper functions that match the old API
  // useCallback prevents creating new function references on every render
  const isInLibrary = useCallback(
    (id) => items.some((item) => item.id === id),
    [items]
  );

  const getItemStatus = useCallback(
    (id) => {
      const found = items.find((i) => i.id === id);
      return found ? found.status : null;
    },
    [items]
  );

  const addItem = useCallback(
    (item, status = "plan_to_watch") => {
      dispatch({ type: "ADD_ITEM", payload: { item, status } });
    },
    []
  );

  const removeItem = useCallback(
    (id) => dispatch({ type: "REMOVE_ITEM", payload: { id } }),
    []
  );

  const updateStatus = useCallback(
    (id, newStatus) => dispatch({ type: "UPDATE_STATUS", payload: { id, newStatus } }),
    []
  );

  const clearLibrary = useCallback(
    () => dispatch({ type: "CLEAR" }),
    []
  );

  // Memoize context value so consumers only re-render when items change
  const value = useMemo(
    () => ({ items, isInLibrary, getItemStatus, addItem, removeItem, updateStatus, clearLibrary }),
    [items, isInLibrary, getItemStatus, addItem, removeItem, updateStatus, clearLibrary]
  );

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

const defaultLibraryValue = {
  items: [],
  isInLibrary: () => false,
  getItemStatus: () => null,
  addItem: () => {},
  removeItem: () => {},
  updateStatus: () => {},
  clearLibrary: () => {}
};

// Step 4: Custom hook — components call this to read library state safely
export function useLibrary() {
  const context = useContext(LibraryContext);
  return context || defaultLibraryValue;
}


// ═══════════════════════════════════════════════════════════════════════════════
// 11. REACT CONTEXT: GLOBAL SEARCH MODAL (replaces old Zustand store)
// ═══════════════════════════════════════════════════════════════════════════════

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const value = useMemo(
    () => ({ isModalOpen, openModal, closeModal }),
    [isModalOpen, openModal, closeModal]
  );

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
}

const defaultSearchValue = {
  isModalOpen: false,
  openModal: () => {},
  closeModal: () => {}
};

// Custom hook — components call this to open/close search safely
export function useSearch() {
  const context = useContext(SearchContext);
  return context || defaultSearchValue;
}

