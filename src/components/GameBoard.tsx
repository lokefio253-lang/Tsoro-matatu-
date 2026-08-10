import React, { useRef } from 'react';
import { GamePhase, NodeOwner, Player } from '../types';
import { LevelBoard } from '../utils/boardLayouts';

interface GameBoardProps {
  boardConfig: LevelBoard;
  board: NodeOwner[];
  phase: GamePhase;
  turn: Player;
  selectedNode: number | null;
  validTargets: number[];
  winningLine: number[] | null;
  isAiThinking: boolean;
  lightingMode?: 'sunset' | 'night';
  onNodeClick: (nodeIndex: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  boardConfig,
  board,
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
    <div className="w-full aspect-square max-w-[min(100%,calc(100vh-280px))] sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl max-h-[58vh] sm:max-h-[66vh] md:max-h-[72vh] lg:max-h-[78vh] mx-auto relative flex flex-col items-center justify-between bg-slate-950/20 border border-amber-500/30 rounded-3xl p-2 sm:p-4 shadow-2xl select-none touch-none my-1 sm:my-2 backdrop-blur-[3px] transition-all duration-300 overflow-hidden">
      {/* Dynamic Diagram Header Badge */}
      <div className="w-full shrink-0 flex items-center justify-between px-2.5 sm:px-3 py-1 mb-1 text-xs sm:text-sm font-mono font-bold text-amber-300">
        <span className="truncate flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse inline-block shrink-0" />
          <span className="truncate">{boardConfig.name}</span>
        </span>
        <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-[10px] sm:text-xs shrink-0">
          {boardConfig.totalPoints} Nodes • {boardConfig.piecesPerPlayer} Pieces/Player
        </span>
      </div>

      {/* SVG Canvas Engine Wrapper */}
      <div className="w-full flex-1 min-h-0 flex items-center justify-center relative overflow-visible">
        <svg
          viewBox="0 0 440 440"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full max-w-full max-h-full drop-shadow-2xl overflow-visible"
          style={{ touchAction: 'manipulation' }}
        >
        <defs>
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

          {/* Stone Node Socket Gradient */}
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

        {/* Dynamic Board Connection Lines */}
        {boardConfig.lines.map(([startIdx, endIdx], idx) => {
          const start = boardConfig.points.find((p) => p.id === startIdx);
          const end = boardConfig.points.find((p) => p.id === endIdx);
          if (!start || !end) return null;

          const isWinLine =
            winningLine &&
            winningLine.includes(startIdx) &&
            winningLine.includes(endIdx);

          return (
            <g key={`conn-group-${idx}`}>
              {/* Line shadow casing */}
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="#000000"
                strokeWidth="11"
                strokeLinecap="round"
                opacity="0.6"
              />
              {/* Line main stroke */}
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={isWinLine ? '#10B981' : 'var(--board-line)'}
                strokeWidth={isWinLine ? '8' : '6'}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </g>
          );
        })}

        {/* Winning Beam Animation */}
        {winningLine && winningLine.length >= 2 && (
          <g filter="url(#winningGlow)">
            {winningLine.slice(0, winningLine.length - 1).map((nodeId, idx) => {
              const start = boardConfig.points.find((p) => p.id === nodeId);
              const end = boardConfig.points.find((p) => p.id === winningLine[idx + 1]);
              if (!start || !end) return null;
              return (
                <line
                  key={`win-beam-${idx}`}
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#F59E0B"
                  strokeWidth="12"
                  strokeLinecap="round"
                  className="animate-pulse"
                />
              );
            })}
          </g>
        )}

        {/* Board Nodes & Pieces */}
        {boardConfig.points.map((node) => {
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
                r="32"
                fill="none"
                stroke={lightingMode === 'night' ? 'rgba(160, 220, 255, 0.9)' : 'rgba(255, 235, 150, 0.85)'}
                strokeWidth="3.5"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
              />

              {/* Outer Node Socket Ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r="26"
                fill="url(#nodeGradient)"
                stroke={isValidTarget ? '#10B981' : 'var(--node-border)'}
                strokeWidth="3.5"
                className="transition-all duration-200 group-hover:stroke-[var(--p1-color)] group-hover:brightness-125"
              />

              {/* Node ID Badge / Dot when empty */}
              {owner === null && !isValidTarget && (
                <circle cx={node.x} cy={node.y} r="5.5" fill="var(--board-line)" opacity="0.6" />
              )}

              {/* Target Highlight Ring for Valid Moves */}
              {isValidTarget && (
                <g>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="29"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="4"
                    strokeDasharray="6 3"
                    className="animate-spin origin-center"
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="9"
                    fill="#10B981"
                    className="animate-ping opacity-75"
                  />
                </g>
              )}

              {/* Selected Piece Outer Glow Pulse */}
              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="31"
                  fill="none"
                  stroke={owner === 'P1' ? 'var(--p1-color)' : 'var(--p2-color)'}
                  strokeWidth="4.5"
                  className="animate-pulse"
                />
              )}

              {/* Winning Node Ring */}
              {isWinningNode && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="31"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="5.5"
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
                    r="21"
                    fill="rgba(0,0,0,0.4)"
                  />

                  {/* Piece Main Stone Body */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="21"
                    fill={owner === 'P1' ? 'url(#p1Gradient)' : 'url(#p2Gradient)'}
                    stroke={owner === 'P1' ? '#FFF' : '#E0F2F1'}
                    strokeWidth="1.8"
                    className="shadow-inner"
                  />

                  {/* Inner Stone Carving Accent Ring */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="13"
                    fill="none"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1.2"
                  />
                </g>
              )}

              {/* Enlarged Touch Hit Target Area (76x76px) */}
              <circle
                cx={node.x}
                cy={node.y}
                r="38"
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
    </div>
  );
};
