import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, Lock, Play, ChevronRight, Clock, Sparkles } from 'lucide-react';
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
import { LevelModal } from './components/LevelModal';
import { SettingsModal } from './components/SettingsModal';
import { WelcomeModal } from './components/WelcomeModal';
import { BackgroundAudioPlayer } from './components/BackgroundAudioPlayer';
import { RainOverlay } from './components/RainOverlay';
import { CartoonGameBackground } from './components/CartoonGameBackground';
import level1CartoonBg from './assets/images/level1_cartoon_zimbabwe_1786360093924.jpg';
import greatZimbabweCartoonBg from './assets/images/great_zimbabwe_cartoon_bg_1786360337354.jpg';
import aerialBg from './assets/images/great_zimbabwe_aerial_bg_1786210994145.jpg';
import valleyBg from './assets/images/zimbabwe_savanna_bg_1786209374960.jpg';

const BG_ASSETS: Record<string, string> = {
  illustrated: greatZimbabweCartoonBg,
  aerial: aerialBg,
  valley: valleyBg,
};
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
  WeatherType,
} from './types';
import { sound, triggerHaptic } from './utils/audio';
import {
  checkWinForBoard,
  getBoardForLevel,
  getEmptyNodesForBoard,
  getGenericAIMove,
  getLegalSlideMovesForBoard,
  LevelBoard,
} from './utils/boardLayouts';
import { GAME_LEVELS, LevelConfig, LevelManager } from './utils/gameLevels';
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

  // Campaign Level State
  const [currentLevel, setCurrentLevel] = useState<LevelConfig>(() => GAME_LEVELS[0]);
  const currentBoardConfig = getBoardForLevel(currentLevel.levelNumber);

  // Sound Pack State
  const [soundPack, setSoundPack] = useState<SoundPackId>(() => sound.activePack);

  // Board State
  const [board, setBoard] = useState<NodeOwner[]>(() =>
    Array(getBoardForLevel(1).totalPoints).fill(null)
  );
  const [p1DropsRemaining, setP1DropsRemaining] = useState<number>(3);
  const [p2DropsRemaining, setP2DropsRemaining] = useState<number>(3);

  // Interaction State
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [validTargets, setValidTargets] = useState<number[]>([]);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [moveHistory, setMoveHistory] = useState<MoveRecord[]>([]);

  // System & UI State
  const [stats, setStats] = useState<GameStats>(loadStats);
  const [theme, setTheme] = useState<ThemeId>(loadSavedTheme);
  const [showMinimalUI, setShowMinimalUI] = useState<boolean>(false);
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

  const [weatherType, setWeatherType] = useState<WeatherType>(() => {
    return (localStorage.getItem('tsoro_weather_type') as WeatherType) || 'auto';
  });

  const handleSelectWeather = (w: WeatherType) => {
    setWeatherType(w);
    localStorage.setItem('tsoro_weather_type', w);
  };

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
  const [isWelcomeOpen, setIsWelcomeOpen] = useState<boolean>(() => {
    return localStorage.getItem('tsoro_dont_show_welcome') !== 'true';
  });
  const [isStatsOpen, setIsStatsOpen] = useState<boolean>(false);
  const [isThemeOpen, setIsThemeOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState<boolean>(false);
  const [isAvatarOpen, setIsAvatarOpen] = useState<boolean>(false);
  const [isSoundOpen, setIsSoundOpen] = useState<boolean>(false);
  const [isInstallOpen, setIsInstallOpen] = useState<boolean>(false);
  const [isLevelOpen, setIsLevelOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Campaign unlock mode
  const [isAllLevelsUnlocked, setIsAllLevelsUnlocked] = useState<boolean>(() => {
    return localStorage.getItem('tsoro_all_levels_unlocked') === 'true';
  });

  const toggleUnlockAllLevels = () => {
    const nextVal = !isAllLevelsUnlocked;
    setIsAllLevelsUnlocked(nextVal);
    localStorage.setItem('tsoro_all_levels_unlocked', String(nextVal));
    sound.playSelect();
    triggerHaptic(15);
  };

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

  // Reset / Start New Game (takes optional target level for instant board re-initialization)
  const handleResetGame = useCallback((targetLevel?: LevelConfig) => {
    const activeLevel = targetLevel || currentLevel;
    const cfg = getBoardForLevel(activeLevel.levelNumber);
    setBoard(Array(cfg.totalPoints).fill(null));
    setP1DropsRemaining(cfg.piecesPerPlayer);
    setP2DropsRemaining(cfg.piecesPerPlayer);
    setPhase('drop');
    setTurn('P1');
    setSelectedNode(null);
    setValidTargets([]);
    setWinningLine(null);
    setWinner(null);
    setIsAiThinking(false);
    setMoveHistory([]);
    setIsVictoryOpen(false);
  }, [currentLevel]);

  // Handle Mode Change
  const handleSelectMode = (newMode: GameMode) => {
    setMode(newMode);
    handleResetGame();
  };

  // Handle Campaign Level Selection
  const handleSelectLevel = (level: LevelConfig) => {
    setCurrentLevel(level);
    setMode('campaign');
    setAiDifficulty(level.aiDifficulty);
    handleResetGame(level);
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
    (winningPlayer: Player | 'draw', winLine: number[] | null) => {
      setWinningLine(winLine);
      setWinner(winningPlayer);
      setPhase('gameover');
      setIsVictoryOpen(true);

      sound.playVictory();
      triggerHaptic([100, 50, 100, 50, 200]);

      // If P1 wins in campaign mode or against AI, unlock next campaign level
      if (winningPlayer === 'P1') {
        LevelManager.unlockNextLevel(currentLevel.levelNumber);
      }

      // Record to LocalStorage
      const updatedStats = recordGameResult(winningPlayer, mode);
      setStats(updatedStats);
    },
    [mode, currentLevel]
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
      const win = checkWinForBoard(nextBoard, turn, currentBoardConfig.winningLines);
      if (win) {
        declareWinner(turn, win);
        return;
      }

      // Transition to Slide Phase if all pieces placed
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
          const emptyNeighbors = (currentBoardConfig.adjacency[nodeIndex] || []).filter(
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

        const emptyNeighbors = (currentBoardConfig.adjacency[nodeIndex] || []).filter(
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
        const win = checkWinForBoard(nextBoard, turn, currentBoardConfig.winningLines);
        if (win) {
          declareWinner(turn, win);
          return;
        }

        // Switch Turn
        const nextTurn: Player = turn === 'P1' ? 'P2' : 'P1';
        setTurn(nextTurn);

        // Check if next player is trapped (0 legal moves)
        const nextPlayerMoves = getLegalSlideMovesForBoard(nextBoard, nextTurn, currentBoardConfig.adjacency);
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
    if ((mode === 'ai' || mode === 'campaign') && turn === 'P2' && phase !== 'gameover') {
      setIsAiThinking(true);

      const timer = setTimeout(() => {
        const aiDecision = getGenericAIMove(board, phase, aiDifficulty, currentBoardConfig, 'P2');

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

          const win = checkWinForBoard(nextBoard, 'P2', currentBoardConfig.winningLines);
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

          const win = checkWinForBoard(nextBoard, 'P2', currentBoardConfig.winningLines);
          if (win) {
            declareWinner('P2', win);
            setIsAiThinking(false);
            return;
          }

          // Check if human P1 trapped
          const p1Moves = getLegalSlideMovesForBoard(nextBoard, 'P1', currentBoardConfig.adjacency);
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
  }, [mode, turn, phase, board, aiDifficulty, p1DropsRemaining, p2DropsRemaining, currentBoardConfig, declareWinner]);

  const currentBgImage =
    currentLevel.bgImageUrl ||
    BG_ASSETS[backgroundStyle] ||
    greatZimbabweCartoonBg;

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-500 font-sans p-4 flex flex-col justify-between selection:bg-[var(--p1-color)] selection:text-slate-950 overflow-x-hidden">
      {/* Great Zimbabwe Savanna Panoramic Background Backdrop */}
      <CartoonGameBackground
        bgImageUrl={currentLevel.bgImageUrl || currentBgImage}
        backgroundStyle={backgroundStyle}
        lightingMode={lightingMode}
        currentLevelNumber={currentLevel.levelNumber}
      />

      {/* Atmospheric Weather Overlay */}
      <RainOverlay
        isRaining={isRaining}
        isWindy={isWindy}
        lightingMode={lightingMode}
        weatherType={weatherType}
        currentLevelNumber={currentLevel.levelNumber}
      />

      {/* Main Foreground Interface */}
      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        {/* Top Header Navigation */}
        <div>
        <Header
          isMuted={isMuted}
          showMinimalUI={showMinimalUI}
          onToggleMinimalUI={() => setShowMinimalUI(!showMinimalUI)}
          onToggleMute={() => setIsMuted(sound.toggleMute())}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenStats={() => setIsStatsOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
          onResetGame={() => handleResetGame()}
          onOpenWelcome={() => setIsWelcomeOpen(true)}
        />

        {/* Shona Parent Callout Quote Banner */}
        {shonaCallout && (
          <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto my-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-950/90 via-slate-900/90 to-amber-950/90 border border-amber-400/60 shadow-[0_0_20px_rgba(245,158,11,0.35)] backdrop-blur-md flex items-center space-x-3 animate-bounce transition-all duration-300">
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

        {/* Campaign Level Selector Carousel & Active Level Banner */}
        {!showMinimalUI && (
          <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto px-3 mb-2 space-y-2 transition-all duration-300">
            {/* Level Carousel Bar */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              {GAME_LEVELS.map((lvl) => {
                const maxUnlocked = isAllLevelsUnlocked ? 6 : LevelManager.getCompletedLevel();
                const isUnlocked = isAllLevelsUnlocked || lvl.levelNumber <= maxUnlocked;
                const isActive = lvl.levelNumber === currentLevel.levelNumber;

                return (
                  <button
                    key={lvl.levelNumber}
                    disabled={!isUnlocked}
                    onClick={() => handleSelectLevel(lvl)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
                      isActive
                        ? 'bg-amber-500/25 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.35)] font-mono scale-105'
                        : isUnlocked
                        ? 'bg-slate-900/80 border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-800 font-mono'
                        : 'bg-slate-950/40 border-slate-900 text-slate-600 cursor-not-allowed font-mono'
                    }`}
                  >
                    {isUnlocked ? (
                      <Trophy size={13} className={isActive ? 'text-amber-400' : 'text-slate-400'} />
                    ) : (
                      <Lock size={13} className="text-slate-600" />
                    )}
                    <span>Lvl {lvl.levelNumber}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Zimbabwean Landmark Info Banner */}
            <div className="bg-slate-950/20 backdrop-blur-md border border-amber-500/40 rounded-2xl p-3 flex flex-col space-y-1.5 text-slate-100 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black font-mono uppercase">
                    Level {currentLevel.levelNumber} Landmark
                  </span>
                  <h2 className="text-xs sm:text-sm font-black text-amber-300 font-sans flex items-center gap-1">
                    <span>📍</span>
                    <span>{currentLevel.landmark}</span>
                  </h2>
                </div>
                <button
                  onClick={() => setIsLevelOpen(true)}
                  className="px-2 py-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[10px] font-bold font-mono transition-all"
                >
                  Change Level
                </button>
              </div>
              <p className="text-[11px] text-slate-200 font-medium leading-relaxed">
                {currentLevel.storySnippet}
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
          currentLevelNumber={currentLevel.levelNumber}
          currentLevelTitle={currentLevel.title}
          onSelectMode={handleSelectMode}
          onSelectDifficulty={setAiDifficulty}
          onOpenAvatarModal={() => setIsAvatarOpen(true)}
          onOpenLevelModal={() => setIsLevelOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* SVG Game Canvas */}
        <main className="w-full flex items-center justify-center">
          <GameBoard
            boardConfig={currentBoardConfig}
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
        <footer className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto text-center py-4 text-[11px] sm:text-xs text-slate-300 font-sans tracking-normal drop-shadow leading-relaxed px-2">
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
        weatherType={weatherType}
        isOpen={isThemeOpen}
        onClose={() => setIsThemeOpen(false)}
        onSelectTheme={handleSelectTheme}
        onSelectBackground={handleSelectBackground}
        onSelectWeather={handleSelectWeather}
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
        onNextLevel={
          currentLevel.levelNumber < GAME_LEVELS.length
            ? () => handleSelectLevel(GAME_LEVELS[currentLevel.levelNumber])
            : undefined
        }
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

      <LevelModal
        isOpen={isLevelOpen}
        onClose={() => setIsLevelOpen(false)}
        currentLevelNumber={currentLevel.levelNumber}
        isAllLevelsUnlocked={isAllLevelsUnlocked}
        onToggleUnlockAllLevels={toggleUnlockAllLevels}
        onSelectLevel={handleSelectLevel}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isMuted={isMuted}
        soundPack={soundPack}
        onToggleMute={() => setIsMuted(sound.toggleMute())}
        onSelectSoundPack={handleSelectSoundPack}
        lightingMode={lightingMode}
        isRaining={isRaining}
        isWindy={isWindy}
        weatherType={weatherType}
        onToggleLighting={toggleLightingMode}
        onToggleRain={toggleRainMode}
        onToggleWind={toggleWindMode}
        onSelectWeather={handleSelectWeather}
        onTriggerShonaBanner={() => triggerShonaBanner()}
        showMinimalUI={showMinimalUI}
        onToggleMinimalUI={() => setShowMinimalUI(!showMinimalUI)}
        theme={theme}
        onSelectTheme={handleSelectTheme}
        aiDifficulty={aiDifficulty}
        onChangeAIDifficulty={setAiDifficulty}
        isAllLevelsUnlocked={isAllLevelsUnlocked}
        onToggleUnlockAllLevels={toggleUnlockAllLevels}
        p1Name={p1Name}
        p2Name={p2Name}
        p1Avatar={p1Avatar}
        p2Avatar={p2Avatar}
        onChangeName={handleChangeName}
        onOpenAvatarModal={() => setIsAvatarOpen(true)}
        onOpenInstallModal={() => setIsInstallOpen(true)}
        onResetStats={handleResetStats}
        onOpenWelcome={() => setIsWelcomeOpen(true)}
      />

      {/* TOPFAMILY STUDIO GAME 🎮 Welcome Splash Modal */}
      <WelcomeModal
        isOpen={isWelcomeOpen}
        onClose={() => setIsWelcomeOpen(false)}
        onStartCampaign={() => {
          handleSelectLevel(GAME_LEVELS[0]);
        }}
        onStartVsAi={() => {
          setMode('ai');
          handleResetGame();
        }}
        onStartPvp={() => {
          setMode('pvp');
          handleResetGame();
        }}
      />
    </div>
  );
}
