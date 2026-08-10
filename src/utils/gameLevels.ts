export type BoardType = 'classic' | 'fortress' | 'wheel' | 'grid3x3' | 'diamond' | 'complex' | 'harare' | 'bulawayo' | 'mutare' | 'citadel_cross' | 'concentric_tri' | 'star_hexagram' | 'delta_triangle' | 'hourglass' | 'sunburst_web';

import level1CartoonBg from '../assets/images/level1_cartoon_zimbabwe_1786360093924.jpg';
import greatZimbabweCartoonBg from '../assets/images/great_zimbabwe_cartoon_bg_1786360337354.jpg';
import greatZimbabweFortressCartoonBg from '../assets/images/great_zimbabwe_fortress_cartoon_bg_1786361562816.jpg';
import matoboHillsCartoonBg from '../assets/images/matobo_hills_cartoon_bg_1786360563207.jpg';
import victoriaFallsCartoonBg from '../assets/images/victoria_falls_cartoon_bg_1786360578652.jpg';
import lakeKaribaCartoonBg from '../assets/images/lake_kariba_cartoon_bg_1786360593391.jpg';
import hwangeSafariCartoonBg from '../assets/images/hwange_safari_cartoon_bg_1786360608597.jpg';
import harareCityCartoonBg from '../assets/images/harare_city_cartoon_bg_1786360623714.jpg';
import bulawayoCityCartoonBg from '../assets/images/bulawayo_city_cartoon_bg_1786360638466.jpg';
import easternHighlandsCartoonBg from '../assets/images/eastern_highlands_cartoon_bg_1786360653293.jpg';
import gweruMasvingoCartoonBg from '../assets/images/gweru_masvingo_cartoon_bg_1786360966179.jpg';
import midlandsCheetahCartoonBg from '../assets/images/midlands_cheetah_cartoon_bg_1786360979806.jpg';
import chinhoyiCavesCartoonBg from '../assets/images/chinhoyi_caves_cartoon_bg_1786360670219.jpg';
import zambeziEscarpmentCartoonBg from '../assets/images/zambezi_escarpment_cartoon_bg_1786360993195.jpg';
import gonarezhouCliffsCartoonBg from '../assets/images/gonarezhou_cliffs_cartoon_bg_1786360681941.jpg';
import batokaGorgeCartoonBg from '../assets/images/batoka_gorge_cartoon_bg_1786360696302.jpg';

export { OfflineManager } from '../components/OfflineManager';

// ============================================================================
// 1. DATA MODELS & TYPES
// ============================================================================

export interface LevelAnimal {
  name: string;
  type: "walking" | "flying";
  speedSeconds: number;
  svgIcon: string;
  lore?: string;
  soundEffect?: string;
}

export interface LevelBoard {
  levelId: number;
  name: string;
  locationTheme: string;
  themeDescription: string;
  difficulty?: "Beginner" | "Easy" | "Medium" | "Hard" | "Expert" | "Master";
  backgroundStyle: {
    gradient: string;
    accentColor: string;
    boardColor: string;
    lineColor?: string;
    patternOverlay?:
      | "granite"
      | "water_ripples"
      | "savanna_grass"
      | "jacaranda_petals"
      | "sandstone"
      | "starlight"
      | "gorge_mist";
  };
  animal: LevelAnimal;
  totalPoints: number;
  piecesPerPlayer: number;
  points: Array<{ id: number; x: number; y: number }>;
  lines: Array<[number, number]>;
  winningLines: Array<[number, number, number]>;
}

export type LevelBoardData = LevelBoard;

// ============================================================================
// 2. ALL 15 LEVEL DEFINITIONS
// ============================================================================

export const LEVEL_BOARDS: Record<number, LevelBoard> = {
  1: {
    levelId: 1,
    name: "Classic 7-Point Triangle",
    locationTheme: "Great Zimbabwe Ruins (Masvingo)",
    themeDescription: "Granite stone walls and ancient royal citadel architecture.",
    difficulty: "Beginner",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2c1a0e 0%, #4a321a 50%, #1a0f08 100%)",
      accentColor: "#d4af37",
      boardColor: "#8c7355",
      lineColor: "rgba(212, 175, 55, 0.6)",
      patternOverlay: "granite"
    },
    animal: {
      name: "Bateleur Eagle (Chapungu)",
      type: "flying",
      speedSeconds: 18,
      svgIcon: "eagle",
      lore: "Sacred messenger bird carved into the Great Zimbabwe stone monoliths.",
      soundEffect: "eagle_screech"
    },
    totalPoints: 7,
    piecesPerPlayer: 3,
    points: [
      { id: 0, x: 50, y: 12 },
      { id: 1, x: 33, y: 48 },
      { id: 2, x: 50, y: 48 },
      { id: 3, x: 67, y: 48 },
      { id: 4, x: 16, y: 84 },
      { id: 5, x: 50, y: 84 },
      { id: 6, x: 84, y: 84 }
    ],
    lines: [[0, 4], [0, 5], [0, 6], [1, 3], [4, 6]],
    winningLines: [[0, 1, 4], [0, 2, 5], [0, 3, 6], [1, 2, 3], [4, 5, 6]]
  },
  2: {
    levelId: 2,
    name: "8-Point Citadel Grid",
    locationTheme: "Matobo Hills & Balancing Rocks",
    themeDescription: "Ancient granite kopjes, acacia trees, and cave paintings.",
    difficulty: "Beginner",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #3d2b1f 0%, #5c3a21 50%, #21130a 100%)",
      accentColor: "#e67e22",
      boardColor: "#a0724d",
      lineColor: "rgba(230, 126, 34, 0.6)",
      patternOverlay: "granite"
    },
    animal: {
      name: "Klipspringer",
      type: "walking",
      speedSeconds: 14,
      svgIcon: "klipspringer",
      lore: "Agile mountain antelope that leaps across steep granite boulders.",
      soundEffect: "hoof_tap"
    },
    totalPoints: 8,
    piecesPerPlayer: 3,
    points: [
      { id: 0, x: 50, y: 10 },
      { id: 1, x: 25, y: 45 },
      { id: 2, x: 50, y: 45 },
      { id: 3, x: 75, y: 45 },
      { id: 4, x: 10, y: 85 },
      { id: 5, x: 38, y: 85 },
      { id: 6, x: 62, y: 85 },
      { id: 7, x: 90, y: 85 }
    ],
    lines: [
      [0, 4], [0, 2], [0, 7],
      [1, 3], [4, 7],
      [1, 5], [3, 6], [2, 5], [2, 6]
    ],
    winningLines: [
      [0, 1, 4], [0, 2, 5], [0, 2, 6], [0, 3, 7],
      [1, 2, 3], [4, 5, 6], [5, 6, 7], [4, 5, 7]
    ]
  },
  3: {
    levelId: 3,
    name: "9-Point Circle Wheel",
    locationTheme: "Victoria Falls (Mosi-oa-Tunya)",
    themeDescription: "Mist spray backdrop over the deep basalt gorge.",
    difficulty: "Easy",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #0f2b3c 0%, #1a4d6e 50%, #081621 100%)",
      accentColor: "#00d2ff",
      boardColor: "#2e6d8e",
      lineColor: "rgba(0, 210, 255, 0.6)",
      patternOverlay: "water_ripples"
    },
    animal: {
      name: "Pied Kingfisher",
      type: "flying",
      speedSeconds: 10,
      svgIcon: "kingfisher",
      lore: "Hovers motionless over churning river waters before diving for prey.",
      soundEffect: "water_splash"
    },
    totalPoints: 9,
    piecesPerPlayer: 3,
    points: [
      { id: 0, x: 50, y: 50 },
      { id: 1, x: 50, y: 15 },
      { id: 2, x: 75, y: 25 },
      { id: 3, x: 85, y: 50 },
      { id: 4, x: 75, y: 75 },
      { id: 5, x: 50, y: 85 },
      { id: 6, x: 25, y: 75 },
      { id: 7, x: 15, y: 50 },
      { id: 8, x: 25, y: 25 }
    ],
    lines: [
      [1, 5], [7, 3], [8, 4], [6, 2],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1]
    ],
    winningLines: [[1, 0, 5], [7, 0, 3], [8, 0, 4], [6, 0, 2]]
  },
  4: {
    levelId: 4,
    name: "9-Point Square Grid",
    locationTheme: "Lake Kariba Sunset",
    themeDescription: "Deep orange sunset horizon over flooded wooden tree silhouettes.",
    difficulty: "Easy",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #4a1500 0%, #8c2e00 50%, #280a00 100%)",
      accentColor: "#ff7b00",
      boardColor: "#b85014",
      lineColor: "rgba(255, 123, 0, 0.6)",
      patternOverlay: "water_ripples"
    },
    animal: {
      name: "African Fish Eagle",
      type: "flying",
      speedSeconds: 15,
      svgIcon: "fish-eagle",
      lore: "Famous haunting call echoes across Kariba's flooded timber bays.",
      soundEffect: "eagle_screech"
    },
    totalPoints: 9,
    piecesPerPlayer: 3,
    points: [
      { id: 0, x: 20, y: 20 }, { id: 1, x: 50, y: 20 }, { id: 2, x: 80, y: 20 },
      { id: 3, x: 20, y: 50 }, { id: 4, x: 50, y: 50 }, { id: 5, x: 80, y: 50 },
      { id: 6, x: 20, y: 80 }, { id: 7, x: 50, y: 80 }, { id: 8, x: 80, y: 80 }
    ],
    lines: [
      [0, 2], [3, 5], [6, 8],
      [0, 6], [1, 7], [2, 8],
      [0, 8], [2, 6]
    ],
    winningLines: [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ]
  },
  5: {
    levelId: 5,
    name: "10-Point Star Grid",
    locationTheme: "Hwange National Park Savanna",
    themeDescription: "Golden dry grasslands under vast African skies.",
    difficulty: "Medium",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #3d3110 0%, #6e591c 50%, #1c1605 100%)",
      accentColor: "#f39c12",
      boardColor: "#a38228",
      lineColor: "rgba(243, 156, 18, 0.6)",
      patternOverlay: "savanna_grass"
    },
    animal: {
      name: "Savanna Elephant",
      type: "walking",
      speedSeconds: 22,
      svgIcon: "elephant",
      lore: "Protector of waterholes in Zimbabwe's vast conservation wilderness.",
      soundEffect: "elephant_trumpet"
    },
    totalPoints: 10,
    piecesPerPlayer: 4,
    points: [
      { id: 0, x: 50, y: 10 },
      { id: 1, x: 62, y: 35 }, { id: 2, x: 90, y: 35 }, { id: 3, x: 68, y: 55 },
      { id: 4, x: 78, y: 85 }, { id: 5, x: 50, y: 68 }, { id: 6, x: 22, y: 85 },
      { id: 7, x: 32, y: 55 }, { id: 8, x: 10, y: 35 }, { id: 9, x: 38, y: 35 }
    ],
    lines: [
      [0, 5], [2, 7], [4, 9], [6, 1], [8, 3],
      [0, 9], [9, 8], [8, 7], [7, 6], [6, 5], [5, 4], [4, 3], [3, 2], [2, 1], [1, 0]
    ],
    winningLines: [
      [8, 9, 0], [0, 1, 2], [2, 3, 4], [4, 5, 6], [6, 7, 8]
    ]
  },
  6: {
    levelId: 6,
    name: "11-Point Double Pyramid",
    locationTheme: "Nyanga Eastern Highlands",
    themeDescription: "Mist-covered pine mountains and crisp highland streams.",
    difficulty: "Medium",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #102d1b 0%, #1e5231 50%, #07170d 100%)",
      accentColor: "#2ecc71",
      boardColor: "#2d804e",
      lineColor: "rgba(46, 204, 113, 0.6)",
      patternOverlay: "gorge_mist"
    },
    animal: {
      name: "Samango Monkey",
      type: "walking",
      speedSeconds: 12,
      svgIcon: "monkey",
      lore: "Rare forest primates that inhabit the canopy of Nyanga evergreen woodlands.",
      soundEffect: "chatter"
    },
    totalPoints: 11,
    piecesPerPlayer: 4,
    points: [
      { id: 0, x: 50, y: 10 },
      { id: 1, x: 35, y: 35 }, { id: 2, x: 65, y: 35 },
      { id: 3, x: 20, y: 60 }, { id: 4, x: 50, y: 60 }, { id: 5, x: 80, y: 60 },
      { id: 6, x: 10, y: 85 }, { id: 7, x: 36, y: 85 }, { id: 8, x: 64, y: 85 }, { id: 9, x: 90, y: 85 },
      { id: 10, x: 50, y: 35 }
    ],
    lines: [
      [0, 6], [0, 9], [0, 4],
      [1, 2], [3, 5], [6, 9],
      [1, 7], [2, 8], [10, 4]
    ],
    winningLines: [
      [0, 1, 6], [0, 10, 4], [0, 2, 9],
      [1, 10, 2], [3, 4, 5], [6, 7, 8], [7, 8, 9]
    ]
  },
  7: {
    levelId: 7,
    name: "12-Point Sunshine Avenue Grid",
    locationTheme: "Harare (Sunshine City)",
    themeDescription: "Blooming purple Jacaranda tree avenues and modern city skyline.",
    difficulty: "Medium",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2b123d 0%, #532475 50%, #150821 100%)",
      accentColor: "#9b59b6",
      boardColor: "#73389e",
      lineColor: "rgba(155, 89, 182, 0.6)",
      patternOverlay: "jacaranda_petals"
    },
    animal: {
      name: "Purple-Crested Turaco (Lourie)",
      type: "flying",
      speedSeconds: 11,
      svgIcon: "turaco",
      lore: "Vibrant crimson wings flash as it flies between blooming urban tree canopies.",
      soundEffect: "wing_flap"
    },
    totalPoints: 12,
    piecesPerPlayer: 5,
    points: [
      { id: 0, x: 50, y: 10 },
      { id: 1, x: 35, y: 30 }, { id: 2, x: 65, y: 30 },
      { id: 3, x: 10, y: 50 }, { id: 4, x: 35, y: 50 }, { id: 5, x: 65, y: 50 }, { id: 6, x: 90, y: 50 },
      { id: 7, x: 35, y: 70 }, { id: 8, x: 65, y: 70 },
      { id: 9, x: 50, y: 90 },
      { id: 10, x: 50, y: 30 }, { id: 11, x: 50, y: 70 }
    ],
    lines: [
      [0, 9], [3, 6], [1, 8], [2, 7],
      [0, 3], [0, 6], [9, 3], [9, 6]
    ],
    winningLines: [
      [0, 10, 9], [3, 4, 6], [1, 10, 2], [7, 11, 8]
    ]
  },
  8: {
    levelId: 8,
    name: "13-Point City of Kings Ring",
    locationTheme: "Bulawayo Heritage Grounds",
    themeDescription: "Regal broad avenues, historical landmarks, and royal heritage.",
    difficulty: "Hard",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #38131d 0%, #692235 50%, #1c080e 100%)",
      accentColor: "#e74c3c",
      boardColor: "#9e3046",
      lineColor: "rgba(231, 76, 60, 0.6)",
      patternOverlay: "granite"
    },
    animal: {
      name: "Regal Sable Antelope",
      type: "walking",
      speedSeconds: 16,
      svgIcon: "sable",
      lore: "National emblem of majesty with scimitar horns, ruling southern savannas.",
      soundEffect: "hoof_tap"
    },
    totalPoints: 13,
    piecesPerPlayer: 5,
    points: [
      { id: 0, x: 50, y: 50 },
      { id: 1, x: 50, y: 10 }, { id: 2, x: 90, y: 50 }, { id: 3, x: 50, y: 90 }, { id: 4, x: 10, y: 50 },
      { id: 5, x: 30, y: 30 }, { id: 6, x: 70, y: 30 }, { id: 7, x: 70, y: 70 }, { id: 8, x: 30, y: 70 },
      { id: 9, x: 50, y: 30 }, { id: 10, x: 70, y: 50 }, { id: 11, x: 50, y: 70 }, { id: 12, x: 30, y: 50 }
    ],
    lines: [
      [1, 3], [4, 2], [5, 7], [8, 6],
      [1, 6], [6, 2], [2, 7], [7, 3], [3, 8], [8, 4], [4, 5], [5, 1]
    ],
    winningLines: [
      [1, 9, 0], [0, 11, 3], [4, 12, 0], [0, 10, 2],
      [5, 0, 7], [8, 0, 6]
    ]
  },
  9: {
    levelId: 9,
    name: "14-Point Eastern Highlands Network",
    locationTheme: "Mutare & Bvumba Mountains",
    themeDescription: "Lush botanical gardens, misty valleys, and tea plantations.",
    difficulty: "Hard",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #0d302a 0%, #1a594e 50%, #051714 100%)",
      accentColor: "#1abc9c",
      boardColor: "#288070",
      lineColor: "rgba(26, 188, 156, 0.6)",
      patternOverlay: "gorge_mist"
    },
    animal: {
      name: "Blue Swallow",
      type: "flying",
      speedSeconds: 8,
      svgIcon: "swallow",
      lore: "Endangered migratory bird nesting in misty montane grasslands.",
      soundEffect: "chirp"
    },
    totalPoints: 14,
    piecesPerPlayer: 6,
    points: [
      { id: 0, x: 50, y: 50 },
      { id: 1, x: 50, y: 25 }, { id: 2, x: 75, y: 50 }, { id: 3, x: 50, y: 75 }, { id: 4, x: 25, y: 50 },
      { id: 5, x: 50, y: 10 }, { id: 6, x: 90, y: 50 }, { id: 7, x: 50, y: 90 }, { id: 8, x: 10, y: 50 },
      { id: 9, x: 68, y: 32 }, { id: 10, x: 68, y: 68 }, { id: 11, x: 32, y: 68 }, { id: 12, x: 32, y: 32 },
      { id: 13, x: 50, y: 37 }
    ],
    lines: [
      [5, 7], [8, 6], [12, 10], [9, 11],
      [5, 6], [6, 7], [7, 8], [8, 5],
      [1, 2], [2, 3], [3, 4], [4, 1],
      [1, 13], [13, 0]
    ],
    winningLines: [
      [5, 1, 0], [0, 3, 7], [8, 4, 0], [0, 2, 6],
      [12, 0, 10], [9, 0, 11], [1, 13, 0]
    ]
  },
  10: {
    levelId: 10,
    name: "16-Point Citadel Cross",
    locationTheme: "Mana Pools Zambezi Sanctuary",
    themeDescription: "Wild, majestic riverbanks under mahogany trees.",
    difficulty: "Hard",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2b2310 0%, #57461f 50%, #141006 100%)",
      accentColor: "#f1c40f",
      boardColor: "#8f7532",
      lineColor: "rgba(241, 196, 15, 0.6)",
      patternOverlay: "savanna_grass"
    },
    animal: {
      name: "Majestic Lion",
      type: "walking",
      speedSeconds: 20,
      svgIcon: "lion",
      lore: "Apex predator ruling floodplains along the Zambezi river course.",
      soundEffect: "lion_roar"
    },
    totalPoints: 16,
    piecesPerPlayer: 6,
    points: [
      { id: 0, x: 15, y: 15 }, { id: 1, x: 38, y: 15 }, { id: 2, x: 62, y: 15 }, { id: 3, x: 85, y: 15 },
      { id: 4, x: 15, y: 38 }, { id: 5, x: 38, y: 38 }, { id: 6, x: 62, y: 38 }, { id: 7, x: 85, y: 38 },
      { id: 8, x: 15, y: 62 }, { id: 9, x: 38, y: 62 }, { id: 10, x: 62, y: 62 }, { id: 11, x: 85, y: 62 },
      { id: 12, x: 15, y: 85 }, { id: 13, x: 38, y: 85 }, { id: 14, x: 62, y: 85 }, { id: 15, x: 85, y: 85 }
    ],
    lines: [
      [0, 3], [4, 7], [8, 11], [12, 15],
      [0, 12], [1, 13], [2, 14], [3, 15],
      [0, 15], [3, 12]
    ],
    winningLines: [
      [0, 1, 2], [1, 2, 3], [4, 5, 6], [5, 6, 7], [8, 9, 10], [9, 10, 11], [12, 13, 14], [13, 14, 15],
      [0, 4, 8], [4, 8, 12], [1, 5, 9], [5, 9, 13], [2, 6, 10], [6, 10, 14], [3, 7, 11], [7, 11, 15],
      [0, 5, 10], [5, 10, 15], [3, 6, 9], [6, 9, 12]
    ]
  },
  11: {
    levelId: 11,
    name: "12-Point Concentric Tri-Trident",
    locationTheme: "Gweru Antelope Park & Midlands",
    themeDescription: "Golden acacia savanna with three nested concentric triangle rings.",
    difficulty: "Expert",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #38240f 0%, #613e17 50%, #1a1005 100%)",
      accentColor: "#e67e22",
      boardColor: "#8c5d2b",
      lineColor: "rgba(230, 126, 34, 0.6)",
      patternOverlay: "savanna_grass"
    },
    animal: {
      name: "Fast Cheetah",
      type: "walking",
      speedSeconds: 9,
      svgIcon: "cheetah",
      lore: "Unmatched speed and precision hunter across open plains.",
      soundEffect: "sprint"
    },
    totalPoints: 12,
    piecesPerPlayer: 5,
    points: [
      { id: 0, x: 50, y: 10 }, { id: 1, x: 12, y: 85 }, { id: 2, x: 88, y: 85 },
      { id: 3, x: 50, y: 35 }, { id: 4, x: 28, y: 72 }, { id: 5, x: 72, y: 72 },
      { id: 6, x: 50, y: 52 }, { id: 7, x: 40, y: 65 }, { id: 8, x: 60, y: 65 },
      { id: 9, x: 50, y: 85 }, { id: 10, x: 31, y: 47 }, { id: 11, x: 69, y: 47 }
    ],
    lines: [
      [0, 1], [1, 2], [2, 0],
      [3, 4], [4, 5], [5, 3],
      [6, 7], [7, 8], [8, 6],
      [0, 6], [1, 7], [2, 8],
      [10, 11], [4, 9], [5, 9]
    ],
    winningLines: [
      [0, 3, 6], [1, 7, 6], [2, 8, 6],
      [0, 10, 1], [0, 11, 2], [1, 9, 2],
      [3, 4, 5], [6, 7, 8], [4, 9, 5]
    ]
  },
  12: {
    levelId: 12,
    name: "13-Point Star Hexagram Citadel",
    locationTheme: "Chinhoyi Caves & Cobalt Pool",
    themeDescription: "Glowing blue subterranean waters and limestone cavern arches.",
    difficulty: "Expert",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #072a38 0%, #11536b 50%, #03141c 100%)",
      accentColor: "#00e5ff",
      boardColor: "#1d718a",
      lineColor: "rgba(0, 229, 255, 0.7)",
      patternOverlay: "starlight"
    },
    animal: {
      name: "Leopard of Chinhoyi",
      type: "walking",
      speedSeconds: 12,
      svgIcon: "leopard",
      lore: "Silent predator prowling shadowy limestone rock arches.",
      soundEffect: "growl"
    },
    totalPoints: 13,
    piecesPerPlayer: 5,
    points: [
      { id: 0, x: 50, y: 50 },
      { id: 1, x: 50, y: 10 }, { id: 2, x: 88, y: 30 }, { id: 3, x: 88, y: 70 },
      { id: 4, x: 50, y: 90 }, { id: 5, x: 12, y: 70 }, { id: 6, x: 12, y: 30 },
      { id: 7, x: 50, y: 30 }, { id: 8, x: 68, y: 40 }, { id: 9, x: 68, y: 60 },
      { id: 10, x: 50, y: 70 }, { id: 11, x: 32, y: 60 }, { id: 12, x: 32, y: 40 }
    ],
    lines: [
      [1, 7], [2, 8], [3, 9], [4, 10], [5, 11], [6, 12],
      [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0],
      [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 7],
      [1, 8], [8, 4], [4, 12], [12, 1],
      [6, 7], [7, 3], [3, 10], [10, 5]
    ],
    winningLines: [
      [1, 7, 0], [4, 10, 0], [2, 8, 0], [5, 11, 0], [3, 9, 0], [6, 12, 0],
      [1, 8, 3], [6, 7, 2], [5, 10, 3], [12, 0, 8], [11, 0, 9], [7, 0, 10]
    ]
  },
  13: {
    levelId: 13,
    name: "15-Point Delta Triangle Lattice",
    locationTheme: "Zambezi Escarpment Gorges",
    themeDescription: "Jagged basalt ravines and steep triangular mountain ridges.",
    difficulty: "Expert",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #1c2612 0%, #3a4d25 50%, #0d1208 100%)",
      accentColor: "#a3e635",
      boardColor: "#4e6631",
      lineColor: "rgba(163, 230, 53, 0.6)",
      patternOverlay: "sandstone"
    },
    animal: {
      name: "Martial Eagle",
      type: "flying",
      speedSeconds: 10,
      svgIcon: "martial-eagle",
      lore: "Africa's largest eagle soaring high above deep rift valleys.",
      soundEffect: "eagle_screech"
    },
    totalPoints: 15,
    piecesPerPlayer: 6,
    points: [
      { id: 0, x: 50, y: 10 },
      { id: 1, x: 38, y: 30 }, { id: 2, x: 62, y: 30 },
      { id: 3, x: 26, y: 50 }, { id: 4, x: 50, y: 50 }, { id: 5, x: 74, y: 50 },
      { id: 6, x: 14, y: 70 }, { id: 7, x: 38, y: 70 }, { id: 8, x: 62, y: 70 }, { id: 9, x: 86, y: 70 },
      { id: 10, x: 10, y: 90 }, { id: 11, x: 30, y: 90 }, { id: 12, x: 50, y: 90 }, { id: 13, x: 70, y: 90 }, { id: 14, x: 90, y: 90 }
    ],
    lines: [
      [1, 2], [3, 5], [6, 9], [10, 14],
      [0, 10], [2, 11], [5, 12], [9, 13],
      [0, 14], [1, 13], [3, 12], [6, 11]
    ],
    winningLines: [
      [1, 2, 5], [3, 4, 5], [6, 7, 8], [7, 8, 9], [10, 11, 12], [11, 12, 13], [12, 13, 14],
      [0, 1, 3], [1, 3, 6], [3, 6, 10], [0, 2, 5], [2, 5, 9], [4, 7, 11], [5, 8, 12],
      [1, 4, 8], [4, 8, 13], [3, 7, 12], [5, 9, 14]
    ]
  },
  14: {
    levelId: 14,
    name: "17-Point Hourglass Sandstone Apex",
    locationTheme: "Gonarezhou Red Sandstone Cliffs",
    themeDescription: "Towering red sandstone cliffs and pristine wilderness habitat.",
    difficulty: "Master",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #42150d 0%, #7d2a1b 50%, #210a06 100%)",
      accentColor: "#f87171",
      boardColor: "#a33e2d",
      lineColor: "rgba(248, 113, 113, 0.6)",
      patternOverlay: "sandstone"
    },
    animal: {
      name: "African Wild Dog",
      type: "walking",
      speedSeconds: 8,
      svgIcon: "wild-dog",
      lore: "Master tactical pack hunter roaming Chilojo Cliffs wilderness.",
      soundEffect: "bark"
    },
    totalPoints: 17,
    piecesPerPlayer: 6,
    points: [
      { id: 0, x: 50, y: 8 },
      { id: 1, x: 20, y: 22 }, { id: 2, x: 50, y: 22 }, { id: 3, x: 80, y: 22 },
      { id: 4, x: 35, y: 38 }, { id: 5, x: 50, y: 38 }, { id: 6, x: 65, y: 38 },
      { id: 7, x: 50, y: 50 },
      { id: 8, x: 35, y: 62 }, { id: 9, x: 50, y: 62 }, { id: 10, x: 65, y: 62 },
      { id: 11, x: 20, y: 78 }, { id: 12, x: 50, y: 78 }, { id: 13, x: 80, y: 78 },
      { id: 14, x: 50, y: 92 },
      { id: 15, x: 10, y: 50 }, { id: 16, x: 90, y: 50 }
    ],
    lines: [
      [0, 1], [0, 2], [0, 3], [1, 3],
      [1, 15], [3, 16], [15, 11], [16, 13],
      [4, 6], [8, 10], [11, 13],
      [0, 14], [15, 16],
      [1, 11], [3, 13], [11, 14], [12, 14], [13, 14],
      [4, 7], [6, 7], [8, 7], [10, 7]
    ],
    winningLines: [
      [0, 2, 7], [7, 12, 14], [15, 7, 16], [1, 2, 3], [11, 12, 13],
      [4, 7, 10], [6, 7, 8], [1, 4, 8], [3, 6, 10], [15, 8, 11], [16, 10, 13],
      [0, 5, 7], [7, 9, 14]
    ]
  },
  15: {
    levelId: 15,
    name: "19-Point Sunburst Apex Web",
    locationTheme: "Batoka Gorge & Devil's Pool Apex",
    themeDescription: "The ultimate crown of Zimbabwean landscapes overlooking churning white rapids.",
    difficulty: "Master",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2e103f 0%, #5b217a 50%, #150521 100%)",
      accentColor: "#fbbf24",
      boardColor: "#7e33a5",
      lineColor: "rgba(251, 191, 36, 0.7)",
      patternOverlay: "gorge_mist"
    },
    animal: {
      name: "Crowned Eagle of Batoka",
      type: "flying",
      speedSeconds: 7,
      svgIcon: "crowned-eagle",
      lore: "Master of African canyon skies, ruler of the Devil's Pool apex.",
      soundEffect: "eagle_screech"
    },
    totalPoints: 19,
    piecesPerPlayer: 7,
    points: [
      { id: 0, x: 50, y: 50 },
      { id: 1, x: 50, y: 32 }, { id: 2, x: 66, y: 41 }, { id: 3, x: 66, y: 59 },
      { id: 4, x: 50, y: 68 }, { id: 5, x: 34, y: 59 }, { id: 6, x: 34, y: 41 },
      { id: 7, x: 50, y: 10 }, { id: 8, x: 85, y: 28 }, { id: 9, x: 85, y: 72 },
      { id: 10, x: 50, y: 90 }, { id: 11, x: 15, y: 72 }, { id: 12, x: 15, y: 28 },
      { id: 13, x: 68, y: 19 }, { id: 14, x: 85, y: 50 }, { id: 15, x: 68, y: 81 },
      { id: 16, x: 32, y: 81 }, { id: 17, x: 15, y: 50 }, { id: 18, x: 32, y: 19 }
    ],
    lines: [
      [7, 10], [12, 9], [11, 8], [17, 14],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 1],
      [7, 13], [13, 8], [8, 14], [14, 9], [9, 15], [15, 10], [10, 16], [16, 11], [11, 17], [17, 12], [12, 18], [18, 7],
      [1, 13], [2, 14], [3, 15], [4, 16], [5, 17], [6, 18]
    ],
    winningLines: [
      [7, 1, 0], [0, 4, 10], [12, 6, 0], [0, 3, 9], [11, 5, 0], [0, 2, 8], [17, 0, 14],
      [18, 1, 13], [13, 2, 8], [8, 3, 14], [14, 3, 9], [9, 4, 15], [15, 4, 10],
      [10, 5, 16], [16, 5, 11], [11, 6, 17], [17, 6, 12], [12, 1, 18]
    ]
  }
};

// ============================================================================
// 3. COMPLETE ASSET MANIFEST FOR OFFLINE CACHING
// ============================================================================

export const GAME_ASSET_MANIFEST: string[] = [
  "/",
  "/index.html",
  "/manifest.json",
  // Audio Sound Effects
  "/sounds/eagle_screech.mp3",
  "/sounds/hoof_tap.mp3",
  "/sounds/water_splash.mp3",
  "/sounds/elephant_trumpet.mp3",
  "/sounds/chatter.mp3",
  "/sounds/wing_flap.mp3",
  "/sounds/chirp.mp3",
  "/sounds/lion_roar.mp3",
  "/sounds/sprint.mp3",
  "/sounds/growl.mp3",
  "/sounds/bark.mp3",
  "/sounds/mbira_click.mp3",
  "/sounds/ngoma_tap.mp3",
  // Background Textures
  "/textures/granite.svg",
  "/textures/water_ripples.svg",
  "/textures/savanna_grass.svg",
  "/textures/jacaranda_petals.svg",
  "/textures/sandstone.svg",
  "/textures/starlight.svg",
  "/textures/gorge_mist.svg"
];

// ============================================================================
// 4. SERVICE WORKER INLINE REGISTRATION & INSTALL ENGINE
// ============================================================================

export const registerServiceWorker = (): void => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").then(
        (reg) => console.log("Tsoro ServiceWorker registered:", reg.scope),
        (err) => console.error("ServiceWorker registration failed:", err)
      );
    });
  }
};

// ============================================================================
// 5. GAME_LEVELS CONFIGURATIONS
// ============================================================================

export interface LevelConfig {
  levelNumber: number;
  title: string;
  subtitle: string;
  description: string;
  landmark: string;
  storySnippet: string;
  bgImageUrl: string;
  boardType: BoardType;
  aiDifficulty: 'easy' | 'medium' | 'hard' | 'master';
  piecesPerPlayer: number;
  requiredWinsToUnlockNext: number;
  turnTimeLimitSeconds?: number;
  specialRules?: {
    noCenterPlacementFirstTurn?: boolean;
    moveLimitBeforeDraw?: number;
  };
}

export const GAME_LEVELS: LevelConfig[] = [
  {
    levelNumber: 1,
    title: 'Level 1: Village Initiate',
    subtitle: 'Classic 7-Point Triangle — Village Grounds',
    description: 'Learn the fundamentals of Tsoro Yematatu on the classic 7-point triangle board.',
    landmark: 'Village Grounds',
    storySnippet: 'Begin your journey under ancient Baobab trees of the Highveld plateau.',
    bgImageUrl: level1CartoonBg,
    boardType: 'classic',
    aiDifficulty: 'easy',
    piecesPerPlayer: 3,
    requiredWinsToUnlockNext: 1,
  },
  {
    levelNumber: 2,
    title: 'Level 2: Great Zimbabwe Warrior',
    subtitle: '8-Point Citadel Grid — Great Zimbabwe',
    description: 'Master the 8-point stone citadel grid within ancient mortarless granite walls.',
    landmark: 'Great Zimbabwe',
    storySnippet: 'Test your tactical mind within the mortarless granite walls of the ancient kingdom.',
    bgImageUrl: greatZimbabweFortressCartoonBg,
    boardType: 'fortress',
    aiDifficulty: 'medium',
    piecesPerPlayer: 3,
    requiredWinsToUnlockNext: 1,
  },
  {
    levelNumber: 3,
    title: 'Level 3: Circle of Mutapa',
    subtitle: '9-Point Circle Wheel — Matobo Hills',
    description: 'Navigate the 9-point radial wheel board amidst sacred granite boulders.',
    landmark: 'Matobo Hills',
    storySnippet: 'Achieve balance on the 9-point radial wheel surrounded by sacred balancing rocks.',
    bgImageUrl: matoboHillsCartoonBg,
    boardType: 'wheel',
    aiDifficulty: 'medium',
    piecesPerPlayer: 3,
    requiredWinsToUnlockNext: 1,
    specialRules: {
      noCenterPlacementFirstTurn: true,
    },
  },
  {
    levelNumber: 4,
    title: 'Level 4: River God Grid',
    subtitle: '9-Point Square Grid — Victoria Falls',
    description: 'Navigate complex horizontal, vertical, and diagonal paths by the roaring cascades.',
    landmark: 'Victoria Falls',
    storySnippet: 'Play along the mist and rainbow sprays of Mosi-oa-Tunya.',
    bgImageUrl: victoriaFallsCartoonBg,
    boardType: 'grid3x3',
    aiDifficulty: 'hard',
    piecesPerPlayer: 3,
    requiredWinsToUnlockNext: 1,
  },
  {
    levelNumber: 5,
    title: 'Level 5: Lake Kariba Star',
    subtitle: '10-Point Star Grid — Lake Kariba',
    description: 'Outsmart the opponent on a 10-point star network surrounded by vast waters.',
    landmark: 'Lake Kariba',
    storySnippet: 'Overcome the Zambezi River God challenge on a 10-point star grid.',
    bgImageUrl: lakeKaribaCartoonBg,
    boardType: 'diamond',
    aiDifficulty: 'hard',
    piecesPerPlayer: 4,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 12,
  },
  {
    levelNumber: 6,
    title: 'Level 6: Wilds of Hwange',
    subtitle: '11-Point Double Pyramid — Hwange Safari',
    description: 'Tackle the 11-point double pyramid grid surrounded by wilderness and wildlife.',
    landmark: 'Hwange Safari',
    storySnippet: 'Outmaneuver fierce wild strategists on an 11-point double pyramid.',
    bgImageUrl: hwangeSafariCartoonBg,
    boardType: 'complex',
    aiDifficulty: 'master',
    piecesPerPlayer: 4,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 10,
  },
  {
    levelNumber: 7,
    title: 'Level 7: Sunshine Avenue Master',
    subtitle: '12-Point Sunshine Avenue Grid — Harare City',
    description: 'Outmaneuver the opponent in the heart of Harare on a dense 12-point network.',
    landmark: 'Harare City',
    storySnippet: 'Navigate bustling avenues and street grid nodes in the sunshine capital.',
    bgImageUrl: harareCityCartoonBg,
    boardType: 'harare',
    aiDifficulty: 'master',
    piecesPerPlayer: 5,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 10,
  },
  {
    levelNumber: 8,
    title: 'Level 8: City of Kings Champion',
    subtitle: '13-Point City of Kings Ring — Bulawayo',
    description: 'Conquer the royal 13-point concentric ring layout of Bulawayo.',
    landmark: 'Bulawayo',
    storySnippet: 'Claim the throne in the City of Kings on a royal 13-node ring layout.',
    bgImageUrl: bulawayoCityCartoonBg,
    boardType: 'bulawayo',
    aiDifficulty: 'master',
    piecesPerPlayer: 5,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 8,
  },
  {
    levelNumber: 9,
    title: 'Level 9: Eastern Highlands Strategist',
    subtitle: '14-Point Eastern Highlands Network — Mutare',
    description: 'Master the intricate 14-point web nestled in the misty mountain valleys.',
    landmark: 'Mutare',
    storySnippet: 'Conquer the misty mountain valley web of the Eastern Highlands.',
    bgImageUrl: easternHighlandsCartoonBg,
    boardType: 'mutare',
    aiDifficulty: 'master',
    piecesPerPlayer: 6,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 8,
  },
  {
    levelNumber: 10,
    title: 'Level 10: Grand Citadel Sovereign',
    subtitle: '16-Point Citadel Cross — Gweru / Masvingo',
    description: 'Achieve ultimate grand mastery on the massive 16-point Citadel Cross grid.',
    landmark: 'Gweru / Masvingo',
    storySnippet: 'Demonstrate supreme mastery on the ultimate 16-node Citadel Cross grid.',
    bgImageUrl: gweruMasvingoCartoonBg,
    boardType: 'citadel_cross',
    aiDifficulty: 'master',
    piecesPerPlayer: 6,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 7,
    specialRules: {
      moveLimitBeforeDraw: 60,
    },
  },
  {
    levelNumber: 11,
    title: 'Level 11: Concentric Tri-Trident Master',
    subtitle: '12-Point Tri-Trident — Gweru & Midlands',
    description: 'Outsmart the cheetah on three nested concentric triangle rings.',
    landmark: 'Gweru & Midlands',
    storySnippet: 'Harness cheetah-like speed across triple nested triangle rings.',
    bgImageUrl: midlandsCheetahCartoonBg,
    boardType: 'concentric_tri',
    aiDifficulty: 'master',
    piecesPerPlayer: 5,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 7,
  },
  {
    levelNumber: 12,
    title: 'Level 12: Star Hexagram Sovereign',
    subtitle: '13-Point Star Hexagram — Chinhoyi Caves',
    description: 'Master the 13-point hexagram subterranean cavern grid.',
    landmark: 'Chinhoyi Caves',
    storySnippet: 'Prowl through cobalt pool arches guided by the leopard of Chinhoyi.',
    bgImageUrl: chinhoyiCavesCartoonBg,
    boardType: 'star_hexagram',
    aiDifficulty: 'master',
    piecesPerPlayer: 5,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 7,
  },
  {
    levelNumber: 13,
    title: 'Level 13: Delta Triangle Strategist',
    subtitle: '15-Point Delta Triangle — Zambezi Escarpment',
    description: 'Conquer the 15-point delta triangle lattice along mountain ravines.',
    landmark: 'Zambezi Escarpment',
    storySnippet: 'Soar like the Martial Eagle over deep rift valley triangular ridges.',
    bgImageUrl: zambeziEscarpmentCartoonBg,
    boardType: 'delta_triangle',
    aiDifficulty: 'master',
    piecesPerPlayer: 6,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 6,
  },
  {
    levelNumber: 14,
    title: 'Level 14: Hourglass Apex Grandmaster',
    subtitle: '17-Point Hourglass — Gonarezhou Sandstone',
    description: 'Navigate the 17-point sandstone hourglass apex.',
    landmark: 'Gonarezhou Red Cliffs',
    storySnippet: 'Join the pack of African wild dogs on Chilojo Sandstone Cliffs.',
    bgImageUrl: gonarezhouCliffsCartoonBg,
    boardType: 'hourglass',
    aiDifficulty: 'master',
    piecesPerPlayer: 6,
    requiredWinsToUnlockNext: 1,
    turnTimeLimitSeconds: 6,
  },
  {
    levelNumber: 15,
    title: 'Level 15: Sunburst Apex Legend',
    subtitle: '19-Point Sunburst Web — Batoka Gorge',
    description: 'Achieve legendary status on the 19-point sunburst web at Devil’s Pool.',
    landmark: 'Batoka Gorge Apex',
    storySnippet: 'The crown of Zimbabwean strategy under the eyes of the Crowned Eagle.',
    bgImageUrl: batokaGorgeCartoonBg,
    boardType: 'sunburst_web',
    aiDifficulty: 'master',
    piecesPerPlayer: 7,
    requiredWinsToUnlockNext: 0,
    turnTimeLimitSeconds: 5,
  }
];

// Helper to manage level progression using localStorage
export const LevelManager = {
  getCompletedLevel: (): number => {
    if (typeof window === 'undefined') return 1;
    const saved = localStorage.getItem('tsoro_max_level_unlocked');
    return saved ? parseInt(saved, 10) : 1;
  },

  unlockNextLevel: (currentLevel: number): number => {
    if (typeof window === 'undefined') return currentLevel + 1;
    const currentMax = LevelManager.getCompletedLevel();
    const nextLevel = Math.max(currentMax, currentLevel + 1);
    localStorage.setItem('tsoro_max_level_unlocked', nextLevel.toString());
    return nextLevel;
  },

  resetProgress: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('tsoro_max_level_unlocked', '1');
  },
};
