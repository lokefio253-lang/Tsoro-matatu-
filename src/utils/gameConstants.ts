import { NodeOwner, Player } from '../types';

export interface NodePos {
  id: number;
  name: string;
  x: number;
  y: number;
}

// Geometry for 400x480 SVG Canvas
export const BOARD_NODES: NodePos[] = [
  { id: 0, name: 'Apex (Top Center)', x: 200, y: 60 },
  { id: 1, name: 'Middle-Left', x: 100, y: 220 },
  { id: 2, name: 'Middle-Center', x: 200, y: 220 },
  { id: 3, name: 'Middle-Right', x: 300, y: 220 },
  { id: 4, name: 'Bottom-Left', x: 50, y: 390 },
  { id: 5, name: 'Bottom-Center', x: 200, y: 390 },
  { id: 6, name: 'Bottom-Right', x: 350, y: 390 },
];

// Valid Board Connections (Lines along which pieces move)
export const CONNECTIONS: [number, number][] = [
  [0, 1], // Apex to Mid-Left
  [0, 2], // Apex to Mid-Center
  [0, 3], // Apex to Mid-Right
  [0, 4], // Apex to Bottom-Left (Outer triangle side)
  [0, 6], // Apex to Bottom-Right (Outer triangle side)
  [1, 2], // Middle row left
  [2, 3], // Middle row right
  [1, 4], // Left spine
  [2, 5], // Center spine
  [3, 6], // Right spine
  [4, 5], // Bottom row left
  [5, 6], // Bottom row right
];

// Adjacency graph for fast legal move lookups
export const ADJACENCY: Record<number, number[]> = {
  0: [1, 2, 3, 4, 6],
  1: [0, 2, 4],
  2: [0, 1, 3, 5],
  3: [0, 2, 6],
  4: [0, 1, 5, 6],
  5: [2, 4, 6],
  6: [0, 3, 4, 5],
};

// Full Winning Lines (3 in a row straight lines)
export const WINNING_LINES: [number, number, number][] = [
  [0, 1, 4], // Left diagonal line (Apex - Mid Left - Bottom Left)
  [0, 2, 5], // Center vertical spine (Apex - Mid Center - Bottom Center)
  [0, 3, 6], // Right diagonal line (Apex - Mid Right - Bottom Right)
  [1, 2, 3], // Middle horizontal line (Mid Left - Mid Center - Mid Right)
  [4, 5, 6], // Bottom horizontal line (Bottom Left - Bottom Center - Bottom Right)
];

/**
  Check if player has formed 3 in a row on board
 */
export function checkWin(board: NodeOwner[], player: Player): [number, number, number] | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] === player && board[b] === player && board[c] === player) {
      return line;
    }
  }
  return null;
}

/**
  Get all valid slide moves for a player
 */
export function getLegalSlideMoves(board: NodeOwner[], player: Player): { from: number; to: number }[] {
  const moves: { from: number; to: number }[] = [];
  for (let i = 0; i < 7; i++) {
    if (board[i] === player) {
      const neighbors = ADJACENCY[i] || [];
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
  Get open empty nodes
 */
export function getEmptyNodes(board: NodeOwner[]): number[] {
  const empty: number[] = [];
  for (let i = 0; i < 7; i++) {
    if (board[i] === null) empty.push(i);
  }
  return empty;
}
