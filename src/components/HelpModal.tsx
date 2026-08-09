import React from 'react';
import { HelpCircle, X, CheckCircle, MapPin } from 'lucide-react';
import { sound } from '../utils/audio';
import { GAME_LEVELS } from '../utils/gameLevels';
import { BoardDiagramPreview } from './BoardDiagramPreview';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl max-h-[88vh] overflow-y-auto bg-[var(--bg-secondary)] border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-5 text-[var(--text-main)] scrollbar-thin">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 sticky top-0 bg-[var(--bg-secondary)] z-20">
          <div className="flex items-center space-x-2">
            <HelpCircle className="text-[var(--p1-color)]" size={22} />
            <h2 className="text-lg font-bold tracking-wide">How to Play Tsoro Yematatu</h2>
          </div>
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Intro Cultural Origin */}
        <div className="bg-slate-900/80 border border-white/5 rounded-2xl p-4 text-xs leading-relaxed space-y-2">
          <h3 className="font-bold text-[var(--p1-color)] uppercase tracking-wider text-[11px] font-mono">
            Cultural History & Origin
          </h3>
          <p className="text-slate-300">
            <strong>Tsoro Yematatu</strong> is a traditional 2-player alignment strategy game played by the Shona people of Zimbabwe. Played on geometric board layouts with connecting intersections, it demands tactical spatial control and foresight.
          </p>
        </div>

        {/* Game Rules Breakdown */}
        <div className="space-y-3 text-xs">
          <h3 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] font-mono">
            Game Phases & Rules
          </h3>

          <div className="bg-slate-900/60 border border-white/5 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center space-x-2 text-[var(--p1-color)] font-bold">
              <CheckCircle size={15} />
              <span>1. Drop Phase (Placement)</span>
            </div>
            <p className="text-slate-300 pl-6">
              Each player starts off-board with stone counters. Taking turns, players place 1 counter on any empty intersection node. If a player forms a <strong>3-in-a-row</strong> during placement, they win instantly!
            </p>
          </div>

          <div className="bg-slate-900/60 border border-white/5 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center space-x-2 text-[var(--p2-color)] font-bold">
              <CheckCircle size={15} />
              <span>2. Slide Phase (Movement)</span>
            </div>
            <p className="text-slate-300 pl-6">
              Once all counters are placed on the board, players take turns selecting one of their counters and sliding it into an <strong>adjacent connected empty node</strong> along connecting lines.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-white/5 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center space-x-2 text-amber-400 font-bold">
              <CheckCircle size={15} />
              <span>3. Victory Lines (3 in a Row)</span>
            </div>
            <p className="text-slate-300 pl-6">
              A player wins by forming 3 counters in a straight line along any of the valid board alignments.
            </p>
          </div>
        </div>

        {/* Tactical Tips */}
        <div className="bg-slate-900/80 border border-white/5 rounded-2xl p-4 text-xs space-y-2">
          <h3 className="font-bold text-emerald-400 uppercase tracking-wider text-[11px] font-mono">
            Pro Strategy Tips
          </h3>
          <ul className="list-disc list-inside text-slate-300 space-y-1">
            <li>Control high-connection central nodes early on each level layout!</li>
            <li>Set up dual threats in the drop phase to force your opponent to block.</li>
            <li>In slide phase, trap opponent pieces so they have zero legal slide moves.</li>
          </ul>
        </div>

        {/* All 10 Board Layout Diagrams Section */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center space-x-2">
            <MapPin size={18} className="text-amber-400" />
            <h3 className="font-extrabold text-amber-400 uppercase tracking-wider text-xs font-mono">
              All 10 Campaign Board Layout Diagrams
            </h3>
          </div>
          <p className="text-xs text-slate-300 font-sans">
            Explore the unique geometry and intersection nodes for all 10 Zimbabwean landmark levels:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {GAME_LEVELS.map((level) => (
              <BoardDiagramPreview key={level.levelNumber} levelNumber={level.levelNumber} />
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          className="w-full py-3 bg-[var(--p1-color)] hover:bg-amber-400 text-slate-950 font-black rounded-2xl transition-all uppercase tracking-wider text-xs shadow-lg"
        >
          Got It, Let's Play!
        </button>
      </div>
    </div>
  );
};

