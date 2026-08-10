import { AIDifficulty, NodeOwner, Player } from '../types';
import { LEVEL_BOARDS as DATA_LEVEL_BOARDS } from './gameLevels';

export interface BoardPoint {
  id: number;
  name?: string;
  x: number; // SVG percentage coordinate (0..100) or scaled pixel coordinate
  y: number;
}

export interface LevelBoard {
  levelId: number;
  name: string;
  locationTheme: string;
  bgVisualUrl?: string;
  totalPoints: number;
  piecesPerPlayer: number;
  points: BoardPoint[];
  lines: [number, number][]; // Line segments to draw on SVG canvas
  winningLines: number[][]; // 3-in-a-row or 4-in-a-row combinations
  adjacency: Record<number, number[]>; // Adjacency graph for legal slides
}

/**
 * Builds an adjacency map automatically from line segments and winning line paths
 */
export function buildAdjacencyMap(
  totalPoints: number,
  lines: [number, number][],
  winningLines: number[][]
): Record<number, number[]> {
  const adj: Record<number, number[]> = {};
  for (let i = 0; i < totalPoints; i++) {
    adj[i] = [];
  }

  const addEdge = (u: number, v: number) => {
    if (u >= 0 && u < totalPoints && v >= 0 && v < totalPoints && u !== v) {
      if (!adj[u].includes(v)) adj[u].push(v);
      if (!adj[v].includes(u)) adj[v].push(u);
    }
  };

  // Add edges from direct line segments
  for (const [u, v] of lines) {
    addEdge(u, v);
  }

  // Add adjacent connections along 3-in-a-row winning lines
  for (const line of winningLines) {
    for (let i = 0; i < line.length - 1; i++) {
      addEdge(line[i], line[i + 1]);
    }
  }

  return adj;
}

export const RAW_LEVEL_BOARDS: Record<number, LevelBoard> = {
  // LEVEL 1: Classic 7-Point Triangle
  1: {
    levelId: 1,
    name: 'Classic 7-Point Triangle',
    locationTheme: 'Village Grounds',
    totalPoints: 7,
    piecesPerPlayer: 3,
    points: [
      { id: 0, name: 'Apex', x: 50, y: 12 },
      { id: 1, name: 'Mid-Left', x: 33, y: 48 },
      { id: 2, name: 'Mid-Center', x: 50, y: 48 },
      { id: 3, name: 'Mid-Right', x: 67, y: 48 },
      { id: 4, name: 'Bottom-Left', x: 16, y: 84 },
      { id: 5, name: 'Bottom-Center', x: 50, y: 84 },
      { id: 6, name: 'Bottom-Right', x: 84, y: 84 },
    ],
    lines: [[0, 4], [0, 5], [0, 6], [1, 3], [4, 6]],
    winningLines: [[0, 1, 4], [0, 2, 5], [0, 3, 6], [1, 2, 3], [4, 5, 6]],
    adjacency: buildAdjacencyMap(7, [[0, 4], [0, 5], [0, 6], [1, 3], [4, 6]], [[0, 1, 4], [0, 2, 5], [0, 3, 6], [1, 2, 3], [4, 5, 6]]),
  },

  // LEVEL 2: 8-Point Citadel Grid
  2: {
    levelId: 2,
    name: '8-Point Citadel Grid',
    locationTheme: 'Great Zimbabwe',
    totalPoints: 8,
    piecesPerPlayer: 3,
    points: [
      { id: 0, name: 'Conical Tower', x: 50, y: 10 },
      { id: 1, name: 'Upper West Keep', x: 25, y: 45 },
      { id: 2, name: 'Upper Center Court', x: 50, y: 45 },
      { id: 3, name: 'Upper East Keep', x: 75, y: 45 },
      { id: 4, name: 'Outer Wall Far-Left', x: 10, y: 85 },
      { id: 5, name: 'Outer Wall Inner-Left', x: 38, y: 85 },
      { id: 6, name: 'Outer Wall Inner-Right', x: 62, y: 85 },
      { id: 7, name: 'Outer Wall Far-Right', x: 90, y: 85 },
    ],
    lines: [
      [0, 4], [0, 2], [0, 7],
      [1, 3], [4, 7],
      [1, 5], [3, 6], [2, 5], [2, 6]
    ],
    winningLines: [
      [0, 1, 4], [0, 2, 5], [0, 2, 6], [0, 3, 7],
      [1, 2, 3], [4, 5, 6], [5, 6, 7], [4, 5, 7]
    ],
    adjacency: buildAdjacencyMap(8, [
      [0, 4], [0, 2], [0, 7],
      [1, 3], [4, 7],
      [1, 5], [3, 6], [2, 5], [2, 6]
    ], [
      [0, 1, 4], [0, 2, 5], [0, 2, 6], [0, 3, 7],
      [1, 2, 3], [4, 5, 6], [5, 6, 7], [4, 5, 7]
    ]),
  },

  // LEVEL 3: 9-Point Circle Wheel
  3: {
    levelId: 3,
    name: '9-Point Circle Wheel',
    locationTheme: 'Matobo Hills',
    totalPoints: 9,
    piecesPerPlayer: 3,
    points: [
      { id: 0, name: 'Sacred Center', x: 50, y: 50 },
      { id: 1, name: 'North Pinnacle', x: 50, y: 15 },
      { id: 2, name: 'North-East Rock', x: 75, y: 25 },
      { id: 3, name: 'East Ridge', x: 85, y: 50 },
      { id: 4, name: 'South-East Slope', x: 75, y: 75 },
      { id: 5, name: 'South Pinnacle', x: 50, y: 85 },
      { id: 6, name: 'South-West Slope', x: 25, y: 75 },
      { id: 7, name: 'West Ridge', x: 15, y: 50 },
      { id: 8, name: 'North-West Rock', x: 25, y: 25 },
    ],
    lines: [
      [1, 5], [7, 3], [8, 4], [6, 2],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1]
    ],
    winningLines: [[1, 0, 5], [7, 0, 3], [8, 0, 4], [6, 0, 2]],
    adjacency: buildAdjacencyMap(9, [
      [1, 5], [7, 3], [8, 4], [6, 2],
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1]
    ], [[1, 0, 5], [7, 0, 3], [8, 0, 4], [6, 0, 2]]),
  },

  // LEVEL 4: 9-Point Square Grid
  4: {
    levelId: 4,
    name: '9-Point Square Grid',
    locationTheme: 'Victoria Falls',
    totalPoints: 9,
    piecesPerPlayer: 3,
    points: [
      { id: 0, name: 'Top-Left', x: 20, y: 20 }, { id: 1, name: 'Top-Center', x: 50, y: 20 }, { id: 2, name: 'Top-Right', x: 80, y: 20 },
      { id: 3, name: 'Mid-Left', x: 20, y: 50 }, { id: 4, name: 'Spray Center', x: 50, y: 50 }, { id: 5, name: 'Mid-Right', x: 80, y: 50 },
      { id: 6, name: 'Bottom-Left', x: 20, y: 80 }, { id: 7, name: 'Bottom-Center', x: 50, y: 80 }, { id: 8, name: 'Bottom-Right', x: 80, y: 80 },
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
    ],
    adjacency: buildAdjacencyMap(9, [
      [0, 2], [3, 5], [6, 8],
      [0, 6], [1, 7], [2, 8],
      [0, 8], [2, 6]
    ], [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ]),
  },

  // LEVEL 5: 10-Point Star Grid
  5: {
    levelId: 5,
    name: '10-Point Star Grid',
    locationTheme: 'Lake Kariba',
    totalPoints: 10,
    piecesPerPlayer: 4,
    points: [
      { id: 0, name: 'North Star Point', x: 50, y: 10 },
      { id: 1, name: 'North-East Inner', x: 62, y: 35 }, { id: 2, name: 'East Star Point', x: 90, y: 35 }, { id: 3, name: 'South-East Inner', x: 68, y: 55 },
      { id: 4, name: 'South-East Star Point', x: 78, y: 85 }, { id: 5, name: 'South Inner Core', x: 50, y: 68 }, { id: 6, name: 'South-West Star Point', x: 22, y: 85 },
      { id: 7, name: 'South-West Inner', x: 32, y: 55 }, { id: 8, name: 'West Star Point', x: 10, y: 35 }, { id: 9, name: 'North-West Inner', x: 38, y: 35 }
    ],
    lines: [
      [0, 5], [2, 7], [4, 9], [6, 1], [8, 3],
      [0, 9], [9, 8], [8, 7], [7, 6], [6, 5], [5, 4], [4, 3], [3, 2], [2, 1], [1, 0]
    ],
    winningLines: [
      [8, 9, 0], [0, 1, 2], [2, 3, 4], [4, 5, 6], [6, 7, 8]
    ],
    adjacency: buildAdjacencyMap(10, [
      [0, 5], [2, 7], [4, 9], [6, 1], [8, 3],
      [0, 9], [9, 8], [8, 7], [7, 6], [6, 5], [5, 4], [4, 3], [3, 2], [2, 1], [1, 0]
    ], [
      [8, 9, 0], [0, 1, 2], [2, 3, 4], [4, 5, 6], [6, 7, 8]
    ]),
  },

  // LEVEL 6: 11-Point Double Pyramid
  6: {
    levelId: 6,
    name: '11-Point Double Pyramid',
    locationTheme: 'Hwange Safari',
    totalPoints: 11,
    piecesPerPlayer: 4,
    points: [
      { id: 0, name: 'Pyramid Apex', x: 50, y: 10 },
      { id: 1, name: 'Tier-1 Left', x: 35, y: 35 }, { id: 2, name: 'Tier-1 Right', x: 65, y: 35 },
      { id: 3, name: 'Tier-2 Left', x: 20, y: 60 }, { id: 4, name: 'Tier-2 Center', x: 50, y: 60 }, { id: 5, name: 'Tier-2 Right', x: 80, y: 60 },
      { id: 6, name: 'Base Far-Left', x: 10, y: 85 }, { id: 7, name: 'Base Mid-Left', x: 36, y: 85 }, { id: 8, name: 'Base Mid-Right', x: 64, y: 85 }, { id: 9, name: 'Base Far-Right', x: 90, y: 85 },
      { id: 10, name: 'Upper Core Keystone', x: 50, y: 35 }
    ],
    lines: [
      [0, 6], [0, 9], [0, 4],
      [1, 2], [3, 5], [6, 9],
      [1, 7], [2, 8], [10, 4]
    ],
    winningLines: [
      [0, 1, 6], [0, 10, 4], [0, 2, 9],
      [1, 10, 2], [3, 4, 5], [6, 7, 8], [7, 8, 9]
    ],
    adjacency: buildAdjacencyMap(11, [
      [0, 6], [0, 9], [0, 4],
      [1, 2], [3, 5], [6, 9],
      [1, 7], [2, 8], [10, 4]
    ], [
      [0, 1, 6], [0, 10, 4], [0, 2, 9],
      [1, 10, 2], [3, 4, 5], [6, 7, 8], [7, 8, 9]
    ]),
  },

  // LEVEL 7: 12-Point Sunshine Avenue Grid
  7: {
    levelId: 7,
    name: '12-Point Sunshine Avenue Grid',
    locationTheme: 'Harare City',
    bgVisualUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80',
    totalPoints: 12,
    piecesPerPlayer: 5,
    points: [
      { id: 0, name: 'North Terminal', x: 50, y: 10 },
      { id: 1, name: 'Upper-Left Junction', x: 35, y: 30 }, { id: 2, name: 'Upper-Right Junction', x: 65, y: 30 },
      { id: 3, name: 'West End', x: 10, y: 50 }, { id: 4, name: 'Central Avenue', x: 35, y: 50 }, { id: 5, name: 'East Avenue', x: 65, y: 50 }, { id: 6, name: 'East End', x: 90, y: 50 },
      { id: 7, name: 'Lower-Left Junction', x: 35, y: 70 }, { id: 8, name: 'Lower-Right Junction', x: 65, y: 70 },
      { id: 9, name: 'South Terminal', x: 50, y: 90 },
      { id: 10, name: 'North Spine', x: 50, y: 30 }, { id: 11, name: 'South Spine', x: 50, y: 70 }
    ],
    lines: [
      [0, 9], [3, 6], [1, 8], [2, 7],
      [0, 3], [0, 6], [9, 3], [9, 6]
    ],
    winningLines: [
      [0, 10, 9], [3, 4, 6], [1, 10, 2], [7, 11, 8]
    ],
    adjacency: buildAdjacencyMap(12, [
      [0, 9], [3, 6], [1, 8], [2, 7],
      [0, 3], [0, 6], [9, 3], [9, 6]
    ], [
      [0, 10, 9], [3, 4, 6], [1, 10, 2], [7, 11, 8]
    ]),
  },

  // LEVEL 8: 13-Point City of Kings Ring
  8: {
    levelId: 8,
    name: '13-Point City of Kings Ring',
    locationTheme: 'Bulawayo',
    bgVisualUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1600&q=80',
    totalPoints: 13,
    piecesPerPlayer: 5,
    points: [
      { id: 0, name: 'Royal Throne Center', x: 50, y: 50 },
      { id: 1, name: 'North Royal Gate', x: 50, y: 10 }, { id: 2, name: 'East Royal Gate', x: 90, y: 50 }, { id: 3, name: 'South Royal Gate', x: 50, y: 90 }, { id: 4, name: 'West Royal Gate', x: 10, y: 50 },
      { id: 5, name: 'North-West Inner', x: 30, y: 30 }, { id: 6, name: 'North-East Inner', x: 70, y: 30 }, { id: 7, name: 'South-East Inner', x: 70, y: 70 }, { id: 8, name: 'South-West Inner', x: 30, y: 70 },
      { id: 9, name: 'North Inner Spoke', x: 50, y: 30 }, { id: 10, name: 'East Inner Spoke', x: 70, y: 50 }, { id: 11, name: 'South Inner Spoke', x: 50, y: 70 }, { id: 12, name: 'West Inner Spoke', x: 30, y: 50 }
    ],
    lines: [
      [1, 3], [4, 2], [5, 7], [8, 6],
      [1, 6], [6, 2], [2, 7], [7, 3], [3, 8], [8, 4], [4, 5], [5, 1]
    ],
    winningLines: [
      [1, 9, 0], [0, 11, 3], [4, 12, 0], [0, 10, 2],
      [5, 0, 7], [8, 0, 6]
    ],
    adjacency: buildAdjacencyMap(13, [
      [1, 3], [4, 2], [5, 7], [8, 6],
      [1, 6], [6, 2], [2, 7], [7, 3], [3, 8], [8, 4], [4, 5], [5, 1]
    ], [
      [1, 9, 0], [0, 11, 3], [4, 12, 0], [0, 10, 2],
      [5, 0, 7], [8, 0, 6]
    ]),
  },

  // LEVEL 9: 14-Point Eastern Highlands Network
  9: {
    levelId: 9,
    name: '14-Point Eastern Highlands Network',
    locationTheme: 'Mutare',
    bgVisualUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1600&q=80',
    totalPoints: 14,
    piecesPerPlayer: 6,
    points: [
      { id: 0, name: 'Highland Ridge Center', x: 50, y: 50 },
      { id: 1, name: 'Inner North Peak', x: 50, y: 25 }, { id: 2, name: 'Inner East Peak', x: 75, y: 50 }, { id: 3, name: 'Inner South Peak', x: 50, y: 75 }, { id: 4, name: 'Inner West Peak', x: 25, y: 50 },
      { id: 5, name: 'Outer North Peak', x: 50, y: 10 }, { id: 6, name: 'Outer East Peak', x: 90, y: 50 }, { id: 7, name: 'Outer South Peak', x: 50, y: 90 }, { id: 8, name: 'Outer West Peak', x: 10, y: 50 },
      { id: 9, name: 'North-East Valley', x: 68, y: 32 }, { id: 10, name: 'South-East Valley', x: 68, y: 68 }, { id: 11, name: 'South-West Valley', x: 32, y: 68 }, { id: 12, name: 'North-West Valley', x: 32, y: 32 },
      { id: 13, name: 'North Saddle Node', x: 50, y: 37 }
    ],
    lines: [
      [5, 7], [8, 6], [12, 10], [9, 11],
      [5, 6], [6, 7], [7, 8], [8, 5],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ],
    winningLines: [
      [5, 1, 0], [0, 3, 7], [8, 4, 0], [0, 2, 6],
      [12, 0, 10], [9, 0, 11]
    ],
    adjacency: buildAdjacencyMap(14, [
      [5, 7], [8, 6], [12, 10], [9, 11],
      [5, 6], [6, 7], [7, 8], [8, 5],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ], [
      [5, 1, 0], [0, 3, 7], [8, 4, 0], [0, 2, 6],
      [12, 0, 10], [9, 0, 11]
    ]),
  },

  // LEVEL 10: 16-Point Citadel Cross
  10: {
    levelId: 10,
    name: '16-Point Citadel Cross',
    locationTheme: 'Gweru / Masvingo',
    bgVisualUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1600&q=80',
    totalPoints: 16,
    piecesPerPlayer: 6,
    points: [
      { id: 0, name: 'Row 1 Node 1', x: 15, y: 15 }, { id: 1, name: 'Row 1 Node 2', x: 38, y: 15 }, { id: 2, name: 'Row 1 Node 3', x: 62, y: 15 }, { id: 3, name: 'Row 1 Node 4', x: 85, y: 15 },
      { id: 4, name: 'Row 2 Node 1', x: 15, y: 38 }, { id: 5, name: 'Row 2 Node 2', x: 38, y: 38 }, { id: 6, name: 'Row 2 Node 3', x: 62, y: 38 }, { id: 7, name: 'Row 2 Node 4', x: 85, y: 38 },
      { id: 8, name: 'Row 3 Node 1', x: 15, y: 62 }, { id: 9, name: 'Row 3 Node 2', x: 38, y: 62 }, { id: 10, name: 'Row 3 Node 3', x: 62, y: 62 }, { id: 11, name: 'Row 3 Node 4', x: 85, y: 62 },
      { id: 12, name: 'Row 4 Node 1', x: 15, y: 85 }, { id: 13, name: 'Row 4 Node 2', x: 38, y: 85 }, { id: 14, name: 'Row 4 Node 3', x: 62, y: 85 }, { id: 15, name: 'Row 4 Node 4', x: 85, y: 85 }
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
    ],
    adjacency: buildAdjacencyMap(16, [
      [0, 3], [4, 7], [8, 11], [12, 15],
      [0, 12], [1, 13], [2, 14], [3, 15],
      [0, 15], [3, 12]
    ], [
      [0, 1, 2], [1, 2, 3], [4, 5, 6], [5, 6, 7], [8, 9, 10], [9, 10, 11], [12, 13, 14], [13, 14, 15],
      [0, 4, 8], [4, 8, 12], [1, 5, 9], [5, 9, 13], [2, 6, 10], [6, 10, 14], [3, 7, 11], [7, 11, 15],
      [0, 5, 10], [5, 10, 15], [3, 6, 9], [6, 9, 12]
    ]),
  }
};

/**
 * Get Level Board configuration by level number with scaled SVG pixel coordinates
 */
export function getBoardForLevel(levelNumber: number): LevelBoard {
  let raw = RAW_LEVEL_BOARDS[levelNumber];

  if (!raw && DATA_LEVEL_BOARDS[levelNumber]) {
    const data = DATA_LEVEL_BOARDS[levelNumber];
    raw = {
      levelId: data.levelId,
      name: data.name,
      locationTheme: data.locationTheme,
      totalPoints: data.totalPoints,
      piecesPerPlayer: data.piecesPerPlayer,
      points: data.points.map((p) => ({ id: p.id, name: `Node ${p.id}`, x: p.x, y: p.y })),
      lines: data.lines,
      winningLines: data.winningLines,
      adjacency: buildAdjacencyMap(data.totalPoints, data.lines, data.winningLines),
    };
  }

  if (!raw) {
    raw = RAW_LEVEL_BOARDS[1];
  }

  // Scale percentage coordinates to square 440x440 SVG pixel space
  const scaledPoints = raw.points.map((pt) => {
    const pctX = pt.x <= 100 ? pt.x : (pt.x / 400) * 100;
    const pctY = pt.y <= 100 ? pt.y : (pt.y / 480) * 100;
    return {
      ...pt,
      x: 20 + (pctX / 100) * 400,
      y: 20 + (pctY / 100) * 400,
    };
  });

  return {
    ...raw,
    points: scaledPoints,
  };
}

export const LEVEL_BOARDS = RAW_LEVEL_BOARDS;

/**
 * Check win condition on any dynamic board layout
 */
export function checkWinForBoard(
  board: NodeOwner[],
  player: Player,
  winningLines: number[][]
): number[] | null {
  for (const line of winningLines) {
    if (line.length === 3) {
      const [a, b, c] = line;
      if (board[a] === player && board[b] === player && board[c] === player) {
        return line;
      }
    } else if (line.length === 4) {
      const [a, b, c, d] = line;
      if (board[a] === player && board[b] === player && board[c] === player && board[d] === player) {
        return line;
      }
    }
  }
  return null;
}

/**
 * Get all legal slide moves on any dynamic board layout
 */
export function getLegalSlideMovesForBoard(
  board: NodeOwner[],
  player: Player,
  adjacency: Record<number, number[]>
): { from: number; to: number }[] {
  const moves: { from: number; to: number }[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === player) {
      const neighbors = adjacency[i] || [];
      for (const adj of neighbors) {
        if (board[adj] === null) {
          moves.push({ from: i, to: adj });
        }
      }
    }
  }
  return moves;
}

/**
 * Get all open empty nodes on any board
 */
export function getEmptyNodesForBoard(board: NodeOwner[]): number[] {
  const empty: number[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) empty.push(i);
  }
  return empty;
}

/**
 * Generic AI engine that computes moves for ANY level board layout
 */
export function getGenericAIMove(
  board: NodeOwner[],
  phase: 'drop' | 'slide',
  difficulty: AIDifficulty,
  levelBoard: LevelBoard,
  aiPlayer: Player = 'P2'
): { type: 'drop' | 'slide'; from?: number; to: number } | null {
  const humanPlayer: Player = aiPlayer === 'P2' ? 'P1' : 'P2';
  const emptyNodes = getEmptyNodesForBoard(board);

  if (phase === 'drop') {
    if (emptyNodes.length === 0) return null;

    // Easy AI: 70% random choices
    if (difficulty === 'easy' && Math.random() < 0.7) {
      const randomChoice = emptyNodes[Math.floor(Math.random() * emptyNodes.length)];
      return { type: 'drop', to: randomChoice };
    }

    // 1. Can AI Win immediately in 1 drop?
    for (const node of emptyNodes) {
      const sim = [...board];
      sim[node] = aiPlayer;
      if (checkWinForBoard(sim, aiPlayer, levelBoard.winningLines)) {
        return { type: 'drop', to: node };
      }
    }

    // 2. Block Opponent's immediate win
    if (difficulty !== 'easy' || Math.random() < 0.4) {
      for (const node of emptyNodes) {
        const sim = [...board];
        sim[node] = humanPlayer;
        if (checkWinForBoard(sim, humanPlayer, levelBoard.winningLines)) {
          return { type: 'drop', to: node };
        }
      }
    }

    // Fallback: Pick highest connected node or random empty node
    const sortedByConnections = [...emptyNodes].sort((a, b) => {
      const countA = (levelBoard.adjacency[a] || []).length;
      const countB = (levelBoard.adjacency[b] || []).length;
      return countB - countA;
    });
    const bestNode = sortedByConnections[0] !== undefined ? sortedByConnections[0] : emptyNodes[Math.floor(Math.random() * emptyNodes.length)];
    return { type: 'drop', to: bestNode };
  } else {
    // SLIDE PHASE
    const legalMoves = getLegalSlideMovesForBoard(board, aiPlayer, levelBoard.adjacency);
    if (legalMoves.length === 0) return null;

    // Easy AI
    if (difficulty === 'easy' && Math.random() < 0.7) {
      const randomChoice = legalMoves[Math.floor(Math.random() * legalMoves.length)];
      return { type: 'slide', from: randomChoice.from, to: randomChoice.to };
    }

    // 1. Can AI Win immediately in 1 slide?
    for (const move of legalMoves) {
      const sim = [...board];
      sim[move.from] = null;
      sim[move.to] = aiPlayer;
      if (checkWinForBoard(sim, aiPlayer, levelBoard.winningLines)) {
        return { type: 'slide', from: move.from, to: move.to };
      }
    }

    // 2. Block Opponent
    const oppMoves = getLegalSlideMovesForBoard(board, humanPlayer, levelBoard.adjacency);
    for (const oppMove of oppMoves) {
      const sim = [...board];
      sim[oppMove.from] = null;
      sim[oppMove.to] = humanPlayer;
      if (checkWinForBoard(sim, humanPlayer, levelBoard.winningLines)) {
        const block = legalMoves.find(m => m.to === oppMove.to);
        if (block) {
          return { type: 'slide', from: block.from, to: block.to };
        }
      }
    }

    // Pick random move among legal moves
    const randomChoice = legalMoves[Math.floor(Math.random() * legalMoves.length)];
    return { type: 'slide', from: randomChoice.from, to: randomChoice.to };
  }
}
