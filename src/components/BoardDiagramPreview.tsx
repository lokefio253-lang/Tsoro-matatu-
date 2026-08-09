import React from 'react';
import { getBoardForLevel } from '../utils/boardLayouts';
import { GAME_LEVELS } from '../utils/gameLevels';

interface BoardDiagramPreviewProps {
  levelNumber: number;
}

export const BoardDiagramPreview: React.FC<BoardDiagramPreviewProps> = ({ levelNumber }) => {
  const board = getBoardForLevel(levelNumber);
  const config = GAME_LEVELS.find((l) => l.levelNumber === levelNumber) || GAME_LEVELS[0];

  return (
    <div className="bg-slate-950/80 border border-amber-500/30 rounded-2xl p-3 flex flex-col space-y-2 hover:border-amber-400/60 transition-all shadow-md">
      {/* Header Info */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-1.5">
          <span className="w-5 h-5 rounded-md bg-amber-500/20 border border-amber-400/50 flex items-center justify-center font-mono font-bold text-[10px] text-amber-300">
            {levelNumber}
          </span>
          <span className="font-extrabold text-white font-sans">{config.landmark}</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-300">
          {board.totalPoints} Nodes • {board.piecesPerPlayer} Pcs
        </span>
      </div>

      <p className="text-[11px] text-amber-300/90 font-mono font-semibold">{board.name}</p>

      {/* Mini SVG Board Graphic */}
      <div className="w-full aspect-[4/3.4] bg-slate-900/90 border border-white/10 rounded-xl p-2 relative flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 400 480" className="w-full h-full drop-shadow">
          {/* Connection Lines */}
          {board.lines.map(([sIdx, eIdx], idx) => {
            const start = board.points.find((p) => p.id === sIdx);
            const end = board.points.find((p) => p.id === eIdx);
            if (!start || !end) return null;
            return (
              <line
                key={`line-${idx}`}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="#d97706"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.8"
              />
            );
          })}
          {/* Node Sockets */}
          {board.points.map((pt) => (
            <g key={`pt-${pt.id}`}>
              <circle cx={pt.x} cy={pt.y} r="14" fill="#020617" stroke="#f59e0b" strokeWidth="2.5" />
              <circle cx={pt.x} cy={pt.y} r="5" fill="#f59e0b" />
            </g>
          ))}
        </svg>
      </div>

      <p className="text-[10px] text-slate-400 leading-tight font-sans italic">
        {config.storySnippet}
      </p>
    </div>
  );
};
