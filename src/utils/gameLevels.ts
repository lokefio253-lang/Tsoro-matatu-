import { BoardType } from './boardLayouts';
import victoriaFallsBg from '../assets/images/victoria_falls_bg_1786273583866.jpg';
import harareCityBg from '../assets/images/harare_city_bg_1786273594884.jpg';
import bulawayoKingsBg from '../assets/images/bulawayo_kings_bg_1786273608864.jpg';
import mutareHighlandsBg from '../assets/images/mutare_highlands_bg_1786273621777.jpg';
import citadelCrossBg from '../assets/images/citadel_cross_bg_1786273633581.jpg';

export type { BoardType };

export interface LevelAnimal {
  name: string;
  type: "walking" | "flying";
  speedSeconds: number;
  svgIcon: string; // Asset identifier or inline SVG reference
}

export interface LevelBoardData {
  levelId: number;
  name: string;
  locationTheme: string;
  themeDescription: string;
  backgroundStyle: {
    gradient: string;
    accentColor: string;
    boardColor: string;
  };
  animal: LevelAnimal;
  totalPoints: number;
  piecesPerPlayer: number;
  points: Array<{ id: number; x: number; y: number }>;
  lines: Array<[number, number]>;
  winningLines: Array<[number, number, number]>;
}

export type LevelBoard = LevelBoardData;

export const LEVEL_BOARDS: Record<number, LevelBoardData> = {
  1: {
    levelId: 1,
    name: "Classic 7-Point Triangle",
    locationTheme: "Great Zimbabwe Ruins (Masvingo)",
    themeDescription: "Granite stone walls and ancient royal citadel architecture.",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2c1a0e 0%, #4a321a 50%, #1a0f08 100%)",
      accentColor: "#d4af37", // Zimbabwean Gold
      boardColor: "#8c7355"
    },
    animal: {
      name: "Bateleur Eagle (Chapungu)",
      type: "flying",
      speedSeconds: 18,
      svgIcon: "eagle"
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
      { id: 6, x: 84, y: 84 },
    ],
    lines: [[0, 4], [0, 5], [0, 6], [1, 3], [4, 6]],
    winningLines: [[0, 1, 4], [0, 2, 5], [0, 3, 6], [1, 2, 3], [4, 5, 6]]
  },

  2: {
    levelId: 2,
    name: "8-Point Citadel Grid",
    locationTheme: "Matobo Hills & Balancing Rocks",
    themeDescription: "Ancient granite kopjes, acacia trees, and cave paintings.",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #3d2b1f 0%, #5c3a21 50%, #21130a 100%)",
      accentColor: "#e67e22",
      boardColor: "#a0724d"
    },
    animal: {
      name: "Klipspringer",
      type: "walking",
      speedSeconds: 14,
      svgIcon: "klipspringer"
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
      { id: 7, x: 90, y: 85 },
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #0f2b3c 0%, #1a4d6e 50%, #081621 100%)",
      accentColor: "#00d2ff",
      boardColor: "#2e6d8e"
    },
    animal: {
      name: "Pied Kingfisher",
      type: "flying",
      speedSeconds: 10,
      svgIcon: "kingfisher"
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
      { id: 8, x: 25, y: 25 },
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #4a1500 0%, #8c2e00 50%, #280a00 100%)",
      accentColor: "#ff7b00",
      boardColor: "#b85014"
    },
    animal: {
      name: "African Fish Eagle",
      type: "flying",
      speedSeconds: 15,
      svgIcon: "fish-eagle"
    },
    totalPoints: 9,
    piecesPerPlayer: 3,
    points: [
      { id: 0, x: 20, y: 20 }, { id: 1, x: 50, y: 20 }, { id: 2, x: 80, y: 20 },
      { id: 3, x: 20, y: 50 }, { id: 4, x: 50, y: 50 }, { id: 5, x: 80, y: 50 },
      { id: 6, x: 20, y: 80 }, { id: 7, x: 50, y: 80 }, { id: 8, x: 80, y: 80 },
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #3d3110 0%, #6e591c 50%, #1c1605 100%)",
      accentColor: "#f39c12",
      boardColor: "#a38228"
    },
    animal: {
      name: "Savanna Elephant",
      type: "walking",
      speedSeconds: 22,
      svgIcon: "elephant"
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #102d1b 0%, #1e5231 50%, #07170d 100%)",
      accentColor: "#2ecc71",
      boardColor: "#2d804e"
    },
    animal: {
      name: "Samango Monkey",
      type: "walking",
      speedSeconds: 12,
      svgIcon: "monkey"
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2b123d 0%, #532475 50%, #150821 100%)",
      accentColor: "#9b59b6",
      boardColor: "#73389e"
    },
    animal: {
      name: "Purple-Crested Turaco (Lourie)",
      type: "flying",
      speedSeconds: 11,
      svgIcon: "turaco"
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #38131d 0%, #692235 50%, #1c080e 100%)",
      accentColor: "#e74c3c",
      boardColor: "#9e3046"
    },
    animal: {
      name: "Regal Sable Antelope",
      type: "walking",
      speedSeconds: 16,
      svgIcon: "sable"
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
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #0d302a 0%, #1a594e 50%, #051714 100%)",
      accentColor: "#1abc9c",
      boardColor: "#288070"
    },
    animal: {
      name: "Blue Swallow",
      type: "flying",
      speedSeconds: 8,
      svgIcon: "swallow"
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
      [1, 2], [2, 3], [3, 4], [4, 1]
    ],
    winningLines: [
      [5, 1, 0], [0, 3, 7], [8, 4, 0], [0, 2, 6],
      [12, 0, 10], [9, 0, 11]
    ]
  },

  10: {
    levelId: 10,
    name: "16-Point Citadel Cross",
    locationTheme: "Mana Pools Zambezi Sanctuary",
    themeDescription: "Wild, majestic riverbanks under mahogany trees.",
    backgroundStyle: {
      gradient: "linear-gradient(135deg, #2b2310 0%, #57461f 50%, #141006 100%)",
      accentColor: "#f1c40f",
      boardColor: "#8f7532"
    },
    animal: {
      name: "Majestic Lion",
      type: "walking",
      speedSeconds: 20,
      svgIcon: "lion"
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
  }
};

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
    bgImageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80',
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
    bgImageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1600&q=80',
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
    bgImageUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80',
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
    bgImageUrl: victoriaFallsBg,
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
    bgImageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1600&q=80',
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
    bgImageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=80',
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
    bgImageUrl: harareCityBg,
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
    bgImageUrl: bulawayoKingsBg,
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
    bgImageUrl: mutareHighlandsBg,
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
    bgImageUrl: citadelCrossBg,
    boardType: 'citadel_cross',
    aiDifficulty: 'master',
    piecesPerPlayer: 6,
    requiredWinsToUnlockNext: 0,
    turnTimeLimitSeconds: 7,
    specialRules: {
      moveLimitBeforeDraw: 60,
    },
  },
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

