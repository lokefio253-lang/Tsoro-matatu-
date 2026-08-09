import React from 'react';
import { HelpCircle, X, CheckCircle } from 'lucide-react';
import { sound } from '../utils/audio';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-[var(--bg-secondary)] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5 text-[var(--text-main)] scrollbar-thin">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 sticky top-0 bg-[var(--bg-secondary)] z-10">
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
            <strong>Tsoro Yematatu</strong> is a traditional 2-player alignment strategy game played by the Shona people of Zimbabwe. Played on a triangular board with 7 intersections, it demands tactical spatial control and foresight.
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
              Each player starts off-board with 3 stone counters. Taking turns, players place 1 counter on any empty intersection node. If a player forms a <strong>3-in-a-row</strong> during placement, they win instantly!
            </p>
          </div>

          <div className="bg-slate-900/60 border border-white/5 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center space-x-2 text-[var(--p2-color)] font-bold">
              <CheckCircle size={15} />
              <span>2. Slide Phase (Movement)</span>
            </div>
            <p className="text-slate-300 pl-6">
              Once all 6 counters are placed on the board, players take turns selecting one of their counters and sliding it into an <strong>adjacent connected empty node</strong> along the connecting lines.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-white/5 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center space-x-2 text-amber-400 font-bold">
              <CheckCircle size={15} />
              <span>3. Victory Lines (3 in a Row)</span>
            </div>
            <p className="text-slate-300 pl-6">
              A player wins by forming 3 counters in a straight line along any of the 6 valid board alignments (the 3 vertical/diagonal spines, the 2 horizontal rows, or the apex loop).
            </p>
          </div>
        </div>

        {/* Tactical Tips */}
        <div className="bg-slate-900/80 border border-white/5 rounded-2xl p-4 text-xs space-y-2">
          <h3 className="font-bold text-emerald-400 uppercase tracking-wider text-[11px] font-mono">
            Pro Strategy Tips
          </h3>
          <ul className="list-disc list-inside text-slate-300 space-y-1">
            <li>Control <strong>Node 2 (Middle-Center)</strong> early — it offers 4 key connections!</li>
            <li>Node 0 (Apex) connects to 5 nodes, making it a pivotal pivot point.</li>
            <li>Set up dual threats in the drop phase to force your opponent to block.</li>
          </ul>
        </div>

        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          className="w-full py-3 bg-[var(--p1-color)] hover:bg-amber-400 text-slate-950 font-black rounded-2xl transition-all uppercase tracking-wider text-xs"
        >
          Got It, Let's Play!
        </button>
      </div>
    </div>
  );
};
