import React, { useRef } from 'react';
import { GamePhase, NodeOwner, Player } from '../types';
import { BOARD_NODES, CONNECTIONS } from '../utils/gameConstants';

interface GameBoardProps {
  board: NodeOwner[];
  phase: GamePhase;
  turn: Player;
  selectedNode: number | null;
  validTargets: number[];
  winningLine: [number, number, number] | null;
  isAiThinking: boolean;
  lightingMode?: 'sunset' | 'night';
  onNodeClick: (nodeIndex: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  phase,
  selectedNode,
  validTargets,
  winningLine,
  isAiThinking,
  lightingMode = 'sunset',
  onNodeClick,
}) => {
  const lastTouchTime = useRef<number>(0);

  const handleInteraction = (index: number, e: React.SyntheticEvent) => {
    // Prevent double-firing from touch + click
    const now = Date.now();
    if (e.type === 'touchend') {
      lastTouchTime.current = now;
      if (e.cancelable) e.preventDefault();
    } else if (e.type === 'click' && now - lastTouchTime.current < 400) {
      return;
    }

    if (isAiThinking) return;
    onNodeClick(index);
  };

  return (
    <div className="w-full max-w-lg mx-auto aspect-[4/4.8] relative flex items-center justify-center bg-transparent select-none touch-none my-1">
      {/* SVG Canvas Engine */}
      <svg
        viewBox="0 0 400 480"
        className="w-full h-full drop-shadow-2xl"
        style={{ touchAction: 'manipulation' }}
      >
        <defs>
          {/* Defs for gradients & filters */}
          {/* Gold Piece Gradient */}
          <radialGradient id="p1Gradient" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF176" />
            <stop offset="50%" stopColor="var(--p1-color)" />
            <stop offset="100%" stopColor="#B78103" />
          </radialGradient>

          {/* Teal Piece Gradient */}
          <radialGradient id="p2Gradient" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#80CBC4" />
            <stop offset="50%" stopColor="var(--p2-color)" />
            <stop offset="100%" stopColor="#004D4D" />
          </radialGradient>

          {/* Stone Node Socket Gradient - Translucent Glass Stone */}
          <radialGradient id="nodeGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={lightingMode === 'night' ? 'rgba(30, 27, 75, 0.9)' : 'rgba(30, 41, 59, 0.85)'} />
            <stop offset="100%" stopColor={lightingMode === 'night' ? 'rgba(15, 23, 42, 0.98)' : 'rgba(15, 23, 42, 0.95)'} />
          </radialGradient>

          {/* Drop shadow filter for lines & nodes */}
          <filter id="boardShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.8" />
          </filter>

          {/* Winning Line Beam Glow Filter */}
          <filter id="winningGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Board Outer Outer Dark Shadow Outline Line */}
        <path
          d="M 200 60 L 350 390 L 50 390 Z"
          fill="rgba(15, 23, 42, 0.15)"
          stroke="#000000"
          strokeWidth="12"
          strokeLinejoin="round"
          className="opacity-70"
        />

        {/* Board Main Triangle Frame */}
        <path
          d="M 200 60 L 350 390 L 50 390 Z"
          fill="none"
          stroke="var(--board-line)"
          strokeWidth="7"
          strokeLinejoin="round"
          filter="url(#boardShadow)"
        />

        {/* Board Connections (12 Lines with Dark Shadow Backdrop) */}
        {CONNECTIONS.map(([startIdx, endIdx], idx) => {
          const start = BOARD_NODES[startIdx];
          const end = BOARD_NODES[endIdx];
          return (
            <g key={`conn-group-${idx}`}>
              {/* Line shadow casing */}
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="#000000"
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.6"
              />
              {/* Line main stroke */}
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="var(--board-line)"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {/* Winning Beam Animation */}
        {winningLine && (
          <g filter="url(#winningGlow)">
            <line
              x1={BOARD_NODES[winningLine[0]].x}
              y1={BOARD_NODES[winningLine[0]].y}
              x2={BOARD_NODES[winningLine[2]].x}
              y2={BOARD_NODES[winningLine[2]].y}
              stroke="#F59E0B"
              strokeWidth="10"
              strokeLinecap="round"
              className="animate-pulse"
            />
          </g>
        )}

        {/* Board Nodes & Counters */}
        {BOARD_NODES.map((node) => {
          const owner = board[node.id];
          const isSelected = selectedNode === node.id;
          const isValidTarget = validTargets.includes(node.id);
          const isWinningNode = winningLine?.includes(node.id);

          return (
            <g
              key={`node-${node.id}`}
              className="group cursor-pointer transition-transform duration-200 ease-out hover:scale-110 origin-center"
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            >
              {/* Hover Glow Accent Ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r="29"
                fill="none"
                stroke={lightingMode === 'night' ? 'rgba(160, 220, 255, 0.9)' : 'rgba(255, 235, 150, 0.85)'}
                strokeWidth="3"
                className={`opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none filter ${
                  lightingMode === 'night'
                    ? 'drop-shadow-[0_0_10px_rgba(90,190,255,0.9)]'
                    : 'drop-shadow-[0_0_8px_rgba(255,220,100,0.8)]'
                }`}
              />

              {/* Outer Node Socket Ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r="24"
                fill="url(#nodeGradient)"
                stroke="var(--node-border)"
                strokeWidth="3"
                className="transition-all duration-200 group-hover:stroke-[var(--p1-color)] group-hover:brightness-125"
              />

              {/* Node ID Badge / Dot */}
              {owner === null && !isValidTarget && (
                <circle cx={node.x} cy={node.y} r="5" fill="var(--board-line)" opacity="0.6" />
              )}

              {/* Target Highlight Ring for Valid Moves */}
              {isValidTarget && (
                <g>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="26"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="3.5"
                    strokeDasharray="6 3"
                    className="animate-spin origin-center"
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="8"
                    fill="var(--accent)"
                    className="animate-ping opacity-75"
                  />
                </g>
              )}

              {/* Selected Piece Outer Glow Pulse */}
              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="28"
                  fill="none"
                  stroke={owner === 'P1' ? 'var(--p1-color)' : 'var(--p2-color)'}
                  strokeWidth="4"
                  className="animate-pulse"
                />
              )}

              {/* Winning Node Ring */}
              {isWinningNode && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="28"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="5"
                  className="animate-bounce origin-center"
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
              )}

              {/* Render Player Piece / Stone Counter */}
              {owner !== null && (
                <g className="transition-all duration-300 ease-out">
                  {/* Drop Shadow */}
                  <circle
                    cx={node.x + 2}
                    cy={node.y + 3}
                    r="19"
                    fill="rgba(0,0,0,0.4)"
                  />

                  {/* Piece Main Stone Body */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="19"
                    fill={owner === 'P1' ? 'url(#p1Gradient)' : 'url(#p2Gradient)'}
                    stroke={owner === 'P1' ? '#FFF' : '#E0F2F1'}
                    strokeWidth="1.5"
                    className="shadow-inner"
                  />

                  {/* Inner Stone Carving Accent Ring */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="12"
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="1"
                  />
                </g>
              )}

              {/* Enlarged Invisible Touch Hit Circle (Min 64x64px hit target) */}
              <circle
                cx={node.x}
                cy={node.y}
                r="32"
                fill="transparent"
                onClick={(e) => handleInteraction(node.id, e)}
                onTouchEnd={(e) => handleInteraction(node.id, e)}
                aria-label={`Node ${node.id}: ${node.name}`}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
