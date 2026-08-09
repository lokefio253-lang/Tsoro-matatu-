import { AIDifficulty, NodeOwner, Player } from '../types';
import { ADJACENCY, checkWin, getEmptyNodes, getLegalSlideMoves, WINNING_LINES } from './gameConstants';

export interface AIDecision {
  type: 'drop' | 'slide';
  from?: number;
  to: number;
}

/**
 * AI Engine for Tsoro Yematatu
 */
export function getAIMove(
  board: NodeOwner[],
  phase: 'drop' | 'slide',
  difficulty: AIDifficulty,
  aiPlayer: Player = 'P2'
): AIDecision | null {
  const humanPlayer: Player = aiPlayer === 'P2' ? 'P1' : 'P2';

  if (phase === 'drop') {
    return getAIDropMove(board, difficulty, aiPlayer, humanPlayer);
  } else {
    return getAISlideMove(board, difficulty, aiPlayer, humanPlayer);
  }
}

/**
 * Drop Phase AI Decisions
 */
function getAIDropMove(
  board: NodeOwner[],
  difficulty: AIDifficulty,
  aiPlayer: Player,
  humanPlayer: Player
): AIDecision | null {
  const emptyNodes = getEmptyNodes(board);
  if (emptyNodes.length === 0) return null;

  // Easy Difficulty: Casual player, 75% random choices, misses blocks/wins
  if (difficulty === 'easy') {
    if (Math.random() < 0.75) {
      const randomChoice = emptyNodes[Math.floor(Math.random() * emptyNodes.length)];
      return { type: 'drop', to: randomChoice };
    }
  }

  // 1. Can AI Win in 1 Drop?
  for (const node of emptyNodes) {
    const simBoard = [...board];
    simBoard[node] = aiPlayer;
    if (checkWin(simBoard, aiPlayer)) {
      return { type: 'drop', to: node };
    }
  }

  // 2. Must AI Block Opponent's Instant Win? (Medium & Master)
  if (difficulty !== 'easy' || Math.random() < 0.3) {
    for (const node of emptyNodes) {
      const simBoard = [...board];
      simBoard[node] = humanPlayer;
      if (checkWin(simBoard, humanPlayer)) {
        return { type: 'drop', to: node };
      }
    }
  }

  // Medium Difficulty: Strategic Node Priorities with slight variance
  if (difficulty === 'medium') {
    const preferredOrder = [2, 0, 5, 1, 3, 4, 6];
    for (const pref of preferredOrder) {
      if (emptyNodes.includes(pref) && Math.random() > 0.15) {
        return { type: 'drop', to: pref };
      }
    }
  }

  // Master Difficulty: Evaluate future 2-in-a-row opportunities
  let bestScore = -Infinity;
  let bestNode = emptyNodes[0];

  for (const node of emptyNodes) {
    const simBoard = [...board];
    simBoard[node] = aiPlayer;

    let score = evaluateBoard(simBoard, aiPlayer, humanPlayer);

    // Prefer high-centrality nodes
    if (node === 2) score += 3;
    if (node === 0) score += 2;

    if (score > bestScore) {
      bestScore = score;
      bestNode = node;
    }
  }

  return { type: 'drop', to: bestNode };
}

/**
 * Slide Phase AI Decisions
 */
function getAISlideMove(
  board: NodeOwner[],
  difficulty: AIDifficulty,
  aiPlayer: Player,
  humanPlayer: Player
): AIDecision | null {
  const legalMoves = getLegalSlideMoves(board, aiPlayer);
  if (legalMoves.length === 0) return null;

  // Easy Difficulty: Casual slide moves, 70% random choice
  if (difficulty === 'easy') {
    if (Math.random() < 0.7) {
      const randomChoice = legalMoves[Math.floor(Math.random() * legalMoves.length)];
      return { type: 'slide', from: randomChoice.from, to: randomChoice.to };
    }
  }

  // 1. Can AI Win in 1 Slide?
  for (const move of legalMoves) {
    const simBoard = [...board];
    simBoard[move.from] = null;
    simBoard[move.to] = aiPlayer;
    if (checkWin(simBoard, aiPlayer)) {
      return { type: 'slide', from: move.from, to: move.to };
    }
  }

  // 2. Can Opponent win in their next turn? Try to block!
  if (difficulty !== 'easy' || Math.random() < 0.3) {
    const opponentMoves = getLegalSlideMoves(board, humanPlayer);

    for (const oppMove of opponentMoves) {
      const simBoard = [...board];
      simBoard[oppMove.from] = null;
      simBoard[oppMove.to] = humanPlayer;

      if (checkWin(simBoard, humanPlayer)) {
        // Opponent will win if they move to oppMove.to.
        // Can AI move to oppMove.to right now?
        const blockingMove = legalMoves.find(m => m.to === oppMove.to);
        if (blockingMove) {
          return { type: 'slide', from: blockingMove.from, to: blockingMove.to };
        }
      }
    }
  }

  if (difficulty === 'medium') {
    // 30% chance to make a casual move, 70% chance to evaluate best positional move
    if (Math.random() < 0.3) {
      const randomChoice = legalMoves[Math.floor(Math.random() * legalMoves.length)];
      return { type: 'slide', from: randomChoice.from, to: randomChoice.to };
    }
  }

  // Minimax Search for Master Difficulty
  const maxDepth = difficulty === 'master' ? 4 : 2;
  let bestScore = -Infinity;
  let bestMove = legalMoves[0];

  for (const move of legalMoves) {
    const simBoard = [...board];
    simBoard[move.from] = null;
    simBoard[move.to] = aiPlayer;

    const score = minimax(simBoard, maxDepth - 1, false, -Infinity, Infinity, aiPlayer, humanPlayer);

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return { type: 'slide', from: bestMove.from, to: bestMove.to };
}

/**
 * Minimax algorithm with Alpha-Beta Pruning
 */
function minimax(
  board: NodeOwner[],
  depth: number,
  isMaximizing: boolean,
  alpha: number,
  beta: number,
  aiPlayer: Player,
  humanPlayer: Player
): number {
  if (checkWin(board, aiPlayer)) {
    return 1000 + depth;
  }
  if (checkWin(board, humanPlayer)) {
    return -1000 - depth;
  }
  if (depth === 0) {
    return evaluateBoard(board, aiPlayer, humanPlayer);
  }

  const currentPlayer = isMaximizing ? aiPlayer : humanPlayer;
  const legalMoves = getLegalSlideMoves(board, currentPlayer);

  if (legalMoves.length === 0) {
    // Player trapped!
    return isMaximizing ? -900 : 900;
  }

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const move of legalMoves) {
      const simBoard = [...board];
      simBoard[move.from] = null;
      simBoard[move.to] = aiPlayer;

      const evaluation = minimax(simBoard, depth - 1, false, alpha, beta, aiPlayer, humanPlayer);
      maxEval = Math.max(maxEval, evaluation);
      alpha = Math.max(alpha, evaluation);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of legalMoves) {
      const simBoard = [...board];
      simBoard[move.from] = null;
      simBoard[move.to] = humanPlayer;

      const evaluation = minimax(simBoard, depth - 1, true, alpha, beta, aiPlayer, humanPlayer);
      minEval = Math.min(minEval, evaluation);
      beta = Math.min(beta, evaluation);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

/**
 * Heuristic Evaluation Function
 */
function evaluateBoard(board: NodeOwner[], aiPlayer: Player, humanPlayer: Player): number {
  let score = 0;

  // Node occupation weights
  const weights = [2, 1, 3, 1, 1, 1, 1]; // Node 2 highest, Node 0 second
  for (let i = 0; i < 7; i++) {
    if (board[i] === aiPlayer) score += weights[i];
    if (board[i] === humanPlayer) score -= weights[i];
  }

  // Count 2-in-a-row threats
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const lineOwners = [board[a], board[b], board[c]];

    const aiCount = lineOwners.filter(o => o === aiPlayer).length;
    const humanCount = lineOwners.filter(o => o === humanPlayer).length;
    const emptyCount = lineOwners.filter(o => o === null).length;

    if (aiCount === 2 && emptyCount === 1) score += 10;
    if (humanCount === 2 && emptyCount === 1) score -= 12; // Block threat heavily
  }

  // Mobility boost
  const aiMoves = getLegalSlideMoves(board, aiPlayer).length;
  const humanMoves = getLegalSlideMoves(board, humanPlayer).length;
  score += aiMoves - humanMoves;

  return score;
}
