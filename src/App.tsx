import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { StatusPanel } from './components/StatusPanel';
import { GameBoard } from './components/GameBoard';
import { StatsModal } from './components/StatsModal';
import { ThemeModal } from './components/ThemeModal';
import { HelpModal } from './components/HelpModal';
import { VictoryModal } from './components/VictoryModal';
import { AvatarModal } from './components/AvatarModal';
import { SoundModal } from './components/SoundModal';
import { InstallModal } from './components/InstallModal';
import { BackgroundAudioPlayer } from './components/BackgroundAudioPlayer';
import { RainOverlay } from './components/RainOverlay';
import illustratedBg from './assets/images/zimbabwe_illustrated_savanna_1786213026154.jpg';
import aerialBg from './assets/images/great_zimbabwe_aerial_bg_1786210994145.jpg';
import valleyBg from './assets/images/zimbabwe_savanna_bg_1786209374960.jpg';
import {
  AIDifficulty,
  AvatarId,
  BackgroundStyle,
  GameMode,
  GamePhase,
  GameStats,
  MoveRecord,
  NodeOwner,
  Player,
  SoundPackId,
  ThemeId,
} from './types';
import { getAIMove } from './utils/aiEngine';
import { sound, triggerHaptic } from './utils/audio';
import { ADJACENCY, checkWin, getLegalSlideMoves } from './utils/gameConstants';
import {
  applyTheme,
  loadPlayerProfiles,
  loadSavedTheme,
  loadStats,
  recordGameResult,
  resetStats,
  savePlayerProfiles,
} from './utils/storage';

export default function App() {
  // Game Configuration State
  const [mode, setMode] = useState<GameMode>('ai');
  const [aiDifficulty, setAiDifficulty] = useState<AIDifficulty>('easy');
  const [phase, setPhase] = useState<GamePhase>('drop');
  const [turn, setTurn] = useState<Player>('P1');

  // Player Profiles State (Avatars & Real Names)
  const [p1Avatar, setP1Avatar] = useState<AvatarId>(() => loadPlayerProfiles().p1Avatar);
  const [p2Avatar, setP2Avatar] = useState<AvatarId>(() => loadPlayerProfiles().p2Avatar);
  const [p1Name, setP1Name] = useState<string>(() => loadPlayerProfiles().p1Name);
  const [p2Name, setP2Name] = useState<string>(() => loadPlayerProfiles().p2Name);

  // Sound Pack State
  const [soundPack, setSoundPack] = useState<SoundPackId>(() => sound.activePack);

  // Board State (7 Nodes)
  const [board, setBoard] = useState<NodeOwner[]>([null, null, null, null, null, null, null]);
  const [p1DropsRemaining, setP1DropsRemaining] = useState<number>(3);
  const [p2DropsRemaining, setP2DropsRemaining] = useState<number>(3);

  // Interaction State
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [validTargets, setValidTargets] = useState<number[]>([]);
  const [winningLine, setWinningLine] = useState<[number, number, number] | null>(null);
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [moveHistory, setMoveHistory] = useState<MoveRecord[]>([]);

  // System & UI State
  const [stats, setStats] = useState<GameStats>(loadStats);
  const [theme, setTheme] = useState<ThemeId>(loadSavedTheme);
  const [backgroundStyle, setBackgroundStyle] = useState<BackgroundStyle>(() => {
    return (localStorage.getItem('tsoro_background_style') as BackgroundStyle) || 'illustrated';
  });
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const handleSelectBackground = (bg: BackgroundStyle) => {
    setBackgroundStyle(bg);
    localStorage.setItem('tsoro_background_style', bg);
  };
  const [lightingMode, setLightingMode] = useState<'sunset' | 'night'>(() => {
    return (localStorage.getItem('tsoro_lighting_mode') as 'sunset' | 'night') || 'sunset';
  });

  const [isRaining, setIsRaining] = useState<boolean>(() => {
    return localStorage.getItem('tsoro_rain_mode') === 'true';
  });

  const [isWindy, setIsWindy] = useState<boolean>(() => {
    return localStorage.getItem('tsoro_wind_mode') === 'true';
  });

  const [shonaCallout, setShonaCallout] = useState<{
    text: string;
    translation: string;
    speaker: string;
  } | null>(null);
  const [shonaCalloutIndex, setShonaCalloutIndex] = useState<number>(0);
  const bannerTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const triggerShonaBanner = (
    context?: 'rain' | 'wind' | 'lighting' | 'manual',
    mode: 'sunset' | 'night' = lightingMode
  ) => {
    let text = '';
    let translation = '';
    let speaker = '';

    if (context === 'rain') {
      speaker = 'Sekuru (Grandfather)';
      text = 'Pindai mumba vana OLIVE kwakunaya';
      translation = 'Go inside the house children of OLIVE, it is raining!';
    } else if (context === 'wind') {
      speaker = 'Gogo (Grandmother)';
      text = 'Tora saga rangu ririkuenda nemhepo iro Prince';
      translation = 'Grab my sack that is blowing away in the wind, Prince!';
    } else if (context === 'lighting') {
      if (mode === 'night') {
        speaker = 'Amai (Mother)';
        text = 'Tatenda, wavharira mombe here?';
        translation = 'Tatenda, have you penned in the cattle?';
      } else {
        speaker = 'Baba (Father)';
        text = 'Tatenda, wavhurira mombe here?';
        translation = 'Tatenda, have you opened the cattle pen?';
      }
    } else {
      // Manual button trigger - cycle through quotes
      const quotes = [
        {
          speaker: mode === 'night' ? 'Amai (Mother)' : 'Baba (Father)',
          text: mode === 'night' ? 'Tatenda, wavharira mombe here?' : 'Tatenda, wavhurira mombe here?',
          translation: mode === 'night' ? 'Tatenda, have you penned in the cattle?' : 'Tatenda, have you opened the cattle pen?',
        },
        {
          speaker: 'Sekuru (Grandfather)',
          text: 'Pindai mumba vana OLIVE kwakunaya',
          translation: 'Go inside the house children of OLIVE, it is raining!',
        },
        {
          speaker: 'Gogo (Grandmother)',
          text: 'Tora saga rangu ririkuenda nemhepo iro Prince',
          translation: 'Grab my sack that is blowing away in the wind, Prince!',
        },
      ];

      const q = quotes[shonaCalloutIndex % quotes.length];
      speaker = q.speaker;
      text = q.text;
      translation = q.translation;
      setShonaCalloutIndex(prev => prev + 1);
    }

    setShonaCallout({ text, translation, speaker });

    if (bannerTimeoutRef.current) {
      clearTimeout(bannerTimeoutRef.current);
    }
    bannerTimeoutRef.current = setTimeout(() => {
      setShonaCallout(null);
    }, 7000);
  };

  useEffect(() => {
    sound.setRainActive(isRaining);
  }, [isRaining]);

  useEffect(() => {
    sound.setWindActive(isWindy);
  }, [isWindy]);

  const toggleLightingMode = () => {
    const nextMode = lightingMode === 'sunset' ? 'night' : 'sunset';
    setLightingMode(nextMode);
    localStorage.setItem('tsoro_lighting_mode', nextMode);
    sound.playSelect();
    triggerHaptic(15);
    triggerShonaBanner('lighting', nextMode);
  };

  const toggleRainMode = () => {
    const nextRain = !isRaining;
    setIsRaining(nextRain);
    localStorage.setItem('tsoro_rain_mode', String(nextRain));
    sound.setRainActive(nextRain);
    sound.playSelect();
    triggerHaptic(15);
    if (nextRain) {
      triggerShonaBanner('rain');
    }
  };

  const toggleWindMode = () => {
    const nextWind = !isWindy;
    setIsWindy(nextWind);
    localStorage.setItem('tsoro_wind_mode', String(nextWind));
    sound.setWindActive(nextWind);
    sound.playSelect();
    triggerHaptic(15);
    if (nextWind) {
      triggerShonaBanner('wind');
    }
  };

  // Modal Visibility State
  const [isStatsOpen, setIsStatsOpen] = useState<boolean>(false);
  const [isThemeOpen, setIsThemeOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState<boolean>(false);
  const [isAvatarOpen, setIsAvatarOpen] = useState<boolean>(false);
  const [isSoundOpen, setIsSoundOpen] = useState<boolean>(false);
  const [isInstallOpen, setIsInstallOpen] = useState<boolean>(false);

  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(false);

  useEffect(() => {
    // Check standalone app mode
    if (typeof window !== 'undefined') {
      const isStandaloneMode =
        window.matchMedia('(display-mode: standalone)').matches ||
        (navigator as any).standalone === true;
      setIsStandalone(isStandaloneMode);

      const handleBeforeInstallPrompt = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e);
      };

      window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      };
    }
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setIsInstallOpen(false);
    }
  };

  // Save profile changes
  const handleSelectAvatar = (player: Player, avatarId: AvatarId) => {
    if (player === 'P1') {
      setP1Avatar(avatarId);
      savePlayerProfiles({ p1Avatar: avatarId, p2Avatar, p1Name, p2Name });
    } else {
      setP2Avatar(avatarId);
      savePlayerProfiles({ p1Avatar, p2Avatar: avatarId, p1Name, p2Name });
    }
  };

  const handleChangeName = (player: Player, name: string) => {
    if (player === 'P1') {
      setP1Name(name);
      savePlayerProfiles({ p1Avatar, p2Avatar, p1Name: name, p2Name });
    } else {
      setP2Name(name);
      savePlayerProfiles({ p1Avatar, p2Avatar, p1Name, p2Name: name });
    }
  };

  const handleSelectSoundPack = (pack: SoundPackId) => {
    setSoundPack(pack);
    sound.setSoundPack(pack);
  };

  // Initialize Theme on Mount
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Reset / Start New Game
  const handleResetGame = useCallback(() => {
    setBoard([null, null, null, null, null, null, null]);
    setP1DropsRemaining(3);
    setP2DropsRemaining(3);
    setPhase('drop');
    setTurn('P1');
    setSelectedNode(null);
    setValidTargets([]);
    setWinningLine(null);
    setWinner(null);
    setIsAiThinking(false);
    setMoveHistory([]);
    setIsVictoryOpen(false);
  }, []);

  // Handle Mode Change
  const handleSelectMode = (newMode: GameMode) => {
    setMode(newMode);
    handleResetGame();
  };

  // Handle Theme Selection
  const handleSelectTheme = (newTheme: ThemeId) => {
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  // Handle Stats Reset
  const handleResetStats = () => {
    const fresh = resetStats();
    setStats(fresh);
  };

  // Declare Victory Helper
  const declareWinner = useCallback(
    (winningPlayer: Player | 'draw', winLine: [number, number, number] | null) => {
      setWinningLine(winLine);
      setWinner(winningPlayer);
      setPhase('gameover');
      setIsVictoryOpen(true);

      sound.playVictory();
      triggerHaptic([100, 50, 100, 50, 200]);

      // Record to LocalStorage
      const updatedStats = recordGameResult(winningPlayer, mode);
      setStats(updatedStats);
    },
    [mode]
  );

  // Core Node Click Handler
  const handleNodeClick = (nodeIndex: number) => {
    if (phase === 'gameover' || isAiThinking) return;

    // DROP PHASE (Placement)
    if (phase === 'drop') {
      if (board[nodeIndex] !== null) {
        sound.playError();
        triggerHaptic(15);
        return;
      }

      // Execute Drop
      const nextBoard = [...board];
      nextBoard[nodeIndex] = turn;
      setBoard(nextBoard);

      sound.playDrop();
      triggerHaptic(20);

      let nextP1Drops = p1DropsRemaining;
      let nextP2Drops = p2DropsRemaining;

      if (turn === 'P1') {
        nextP1Drops -= 1;
        setP1DropsRemaining(nextP1Drops);
      } else {
        nextP2Drops -= 1;
        setP2DropsRemaining(nextP2Drops);
      }

      // Record Move History
      setMoveHistory(prev => [
        ...prev,
        { phase: 'drop', player: turn, to: nodeIndex, timestamp: Date.now() },
      ]);

      // Check Win Condition Immediately
      const win = checkWin(nextBoard, turn);
      if (win) {
        declareWinner(turn, win);
        return;
      }

      // Transition to Slide Phase if all 6 pieces placed
      if (nextP1Drops === 0 && nextP2Drops === 0) {
        setPhase('slide');
      }

      // Switch Turn
      const nextTurn: Player = turn === 'P1' ? 'P2' : 'P1';
      setTurn(nextTurn);
      return;
    }

    // SLIDE PHASE (Moving Pieces)
    if (phase === 'slide') {
      // 1. Selecting owned piece
      if (selectedNode === null) {
        if (board[nodeIndex] === turn) {
          setSelectedNode(nodeIndex);
          sound.playSelect();
          triggerHaptic(15);

          // Find connected empty adjacent target nodes
          const emptyNeighbors = (ADJACENCY[nodeIndex] || []).filter(
            adj => board[adj] === null
          );
          setValidTargets(emptyNeighbors);
        } else {
          sound.playError();
          triggerHaptic(15);
        }
        return;
      }

      // 2. Clicked selected piece again -> Deselect
      if (selectedNode === nodeIndex) {
        setSelectedNode(null);
        setValidTargets([]);
        sound.playSelect();
        return;
      }

      // 3. Clicked another owned piece -> Switch selection
      if (board[nodeIndex] === turn) {
        setSelectedNode(nodeIndex);
        sound.playSelect();
        triggerHaptic(15);

        const emptyNeighbors = (ADJACENCY[nodeIndex] || []).filter(
          adj => board[adj] === null
        );
        setValidTargets(emptyNeighbors);
        return;
      }

      // 4. Clicked valid target node -> Execute Move
      if (validTargets.includes(nodeIndex)) {
        const nextBoard = [...board];
        nextBoard[selectedNode] = null;
        nextBoard[nodeIndex] = turn;
        setBoard(nextBoard);

        sound.playDrop();
        triggerHaptic(20);

        // Clear Selection
        setSelectedNode(null);
        setValidTargets([]);

        // Record Move
        setMoveHistory(prev => [
          ...prev,
          {
            phase: 'slide',
            player: turn,
            from: selectedNode,
            to: nodeIndex,
            timestamp: Date.now(),
          },
        ]);

        // Check Win Condition
        const win = checkWin(nextBoard, turn);
        if (win) {
          declareWinner(turn, win);
          return;
        }

        // Switch Turn
        const nextTurn: Player = turn === 'P1' ? 'P2' : 'P1';
        setTurn(nextTurn);

        // Check if next player is trapped (0 legal moves)
        const nextPlayerMoves = getLegalSlideMoves(nextBoard, nextTurn);
        if (nextPlayerMoves.length === 0) {
          // Player trapped! Current player wins!
          declareWinner(turn, null);
          return;
        }

        return;
      }

      // 5. Invalid move target -> Error feedback
      sound.playError();
      triggerHaptic(15);
    }
  };

  // AI Turn Execution
  useEffect(() => {
    if (mode === 'ai' && turn === 'P2' && phase !== 'gameover') {
      setIsAiThinking(true);

      const timer = setTimeout(() => {
        const aiDecision = getAIMove(board, phase, aiDifficulty, 'P2');

        if (!aiDecision) {
          // AI trapped! P1 wins!
          declareWinner('P1', null);
          setIsAiThinking(false);
          return;
        }

        if (aiDecision.type === 'drop') {
          const nextBoard = [...board];
          nextBoard[aiDecision.to] = 'P2';
          setBoard(nextBoard);

          sound.playDrop();
          triggerHaptic(20);

          const nextP2Drops = p2DropsRemaining - 1;
          setP2DropsRemaining(nextP2Drops);

          const win = checkWin(nextBoard, 'P2');
          if (win) {
            declareWinner('P2', win);
            setIsAiThinking(false);
            return;
          }

          if (p1DropsRemaining === 0 && nextP2Drops === 0) {
            setPhase('slide');
          }

          setTurn('P1');
          setIsAiThinking(false);
        } else if (aiDecision.type === 'slide' && aiDecision.from !== undefined) {
          const nextBoard = [...board];
          nextBoard[aiDecision.from] = null;
          nextBoard[aiDecision.to] = 'P2';
          setBoard(nextBoard);

          sound.playDrop();
          triggerHaptic(20);

          const win = checkWin(nextBoard, 'P2');
          if (win) {
            declareWinner('P2', win);
            setIsAiThinking(false);
            return;
          }

          // Check if human P1 trapped
          const p1Moves = getLegalSlideMoves(nextBoard, 'P1');
          if (p1Moves.length === 0) {
            declareWinner('P2', null);
            setIsAiThinking(false);
            return;
          }

          setTurn('P1');
          setIsAiThinking(false);
        }
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [mode, turn, phase, board, aiDifficulty, p1DropsRemaining, p2DropsRemaining, declareWinner]);

  const currentBgImage =
    backgroundStyle === 'illustrated'
      ? illustratedBg
      : backgroundStyle === 'valley'
      ? valleyBg
      : aerialBg;

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-500 font-sans p-4 flex flex-col justify-between selection:bg-[var(--p1-color)] selection:text-slate-950 overflow-x-hidden">
      {/* Great Zimbabwe Savanna Panoramic Background Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={currentBgImage}
          alt="Great Zimbabwe Savanna Background"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center transition-all duration-1000 ${
            lightingMode === 'night'
              ? 'opacity-90 filter brightness-[0.55] contrast-[1.25] saturate-[1.2] hue-rotate-[170deg]'
              : 'opacity-100 filter brightness-100 saturate-105 contrast-100'
          }`}
        />
        {/* Subtle vignette gradient at top and bottom edges for UI contrast */}
        <div
          className={`absolute inset-0 transition-all duration-1000 ${
            lightingMode === 'night'
              ? 'bg-gradient-to-b from-slate-950/70 via-indigo-950/20 to-slate-950/80'
              : 'bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950/50'
          }`}
        />
      </div>

      {/* Atmospheric Rain & Wind Simulation Overlay */}
      <RainOverlay isRaining={isRaining} isWindy={isWindy} lightingMode={lightingMode} />

      {/* Main Foreground Interface */}
      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        {/* Top Header Navigation */}
        <div>
        <Header
          isMuted={isMuted}
          lightingMode={lightingMode}
          isRaining={isRaining}
          isWindy={isWindy}
          onToggleMute={() => setIsMuted(sound.toggleMute())}
          onToggleLighting={toggleLightingMode}
          onToggleRain={toggleRainMode}
          onToggleWind={toggleWindMode}
          onTriggerShonaBanner={() => triggerShonaBanner()}
          onOpenSoundPack={() => setIsSoundOpen(true)}
          onOpenStats={() => setIsStatsOpen(true)}
          onOpenTheme={() => setIsThemeOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenInstallModal={() => setIsInstallOpen(true)}
          onResetGame={handleResetGame}
        />

        {/* Shona Parent Callout Quote Banner */}
        {shonaCallout && (
          <div className="w-full max-w-lg mx-auto my-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-950/90 via-slate-900/90 to-amber-950/90 border border-amber-400/60 shadow-[0_0_20px_rgba(245,158,11,0.35)] backdrop-blur-md flex items-center space-x-3 animate-bounce">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-xl shrink-0">
              🗣️
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 font-mono">
                  {shonaCallout.speaker}
                </span>
                <span className="text-[10px] text-amber-400/80 italic font-mono">
                  {lightingMode === 'night' ? '🌙 Nightfall' : '☀️ Daylight'}
                </span>
              </div>
              <p className="text-sm font-extrabold text-white font-serif tracking-wide leading-tight mt-0.5">
                "{shonaCallout.text}"
              </p>
              <p className="text-[11px] text-amber-200/80 italic font-sans">
                ({shonaCallout.translation})
              </p>
            </div>
          </div>
        )}

        {/* Status & Mode Panel */}
        <StatusPanel
          mode={mode}
          aiDifficulty={aiDifficulty}
          phase={phase}
          turn={turn}
          p1DropsRemaining={p1DropsRemaining}
          p2DropsRemaining={p2DropsRemaining}
          p1Avatar={p1Avatar}
          p2Avatar={p2Avatar}
          p1Name={p1Name}
          p2Name={p2Name}
          isAiThinking={isAiThinking}
          onSelectMode={handleSelectMode}
          onSelectDifficulty={setAiDifficulty}
          onOpenAvatarModal={() => setIsAvatarOpen(true)}
        />

        {/* SVG Game Canvas */}
        <main className="w-full flex items-center justify-center">
          <GameBoard
            board={board}
            phase={phase}
            turn={turn}
            selectedNode={selectedNode}
            validTargets={validTargets}
            winningLine={winningLine}
            isAiThinking={isAiThinking}
            lightingMode={lightingMode}
            onNodeClick={handleNodeClick}
          />
        </main>

        {/* Fixed Background Audio Bar */}
        <BackgroundAudioPlayer />
      </div>

        {/* Footer Branding */}
        <footer className="w-full max-w-lg mx-auto text-center py-4 text-[11px] sm:text-xs text-slate-300 font-sans tracking-normal drop-shadow leading-relaxed px-2">
          Experience Tsoro Yematatu — a traditional Zimbabwean strategy game crafted by TOPFAMILY STUDIO, rooted in ancient African history and culture.
        </footer>
      </div>

      {/* Modals */}
      <StatsModal
        stats={stats}
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        onResetStats={handleResetStats}
      />

      <ThemeModal
        currentTheme={theme}
        backgroundStyle={backgroundStyle}
        isOpen={isThemeOpen}
        onClose={() => setIsThemeOpen(false)}
        onSelectTheme={handleSelectTheme}
        onSelectBackground={handleSelectBackground}
      />

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      <VictoryModal
        winner={winner}
        mode={mode}
        totalMoves={moveHistory.length}
        p1Name={p1Name}
        p2Name={p2Name}
        isOpen={isVictoryOpen}
        onPlayAgain={handleResetGame}
      />

      <AvatarModal
        isOpen={isAvatarOpen}
        mode={mode}
        p1Avatar={p1Avatar}
        p2Avatar={p2Avatar}
        p1Name={p1Name}
        p2Name={p2Name}
        onClose={() => setIsAvatarOpen(false)}
        onSelectAvatar={handleSelectAvatar}
        onChangeName={handleChangeName}
      />

      <SoundModal
        isOpen={isSoundOpen}
        activePack={soundPack}
        onClose={() => setIsSoundOpen(false)}
        onSelectPack={handleSelectSoundPack}
      />

      <InstallModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        deferredPrompt={deferredPrompt}
        onInstallClick={handleInstallClick}
        isStandalone={isStandalone}
      />
    </div>
  );
}
