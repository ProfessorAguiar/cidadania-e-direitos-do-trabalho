/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { PlayerStats, Question, RankingEntry } from "./types";
import { QUESTION_BANK } from "./data/questions";
import { NarrativeIntro } from "./components/NarrativeIntro";
import { ScoreBoard } from "./components/ScoreBoard";
import { QuizCard } from "./components/QuizCard";
import { Ranking } from "./components/Ranking";
import { MemoryGame, MathGame, TicTacToeGame, FakeNewsGame, EthicalDecisionGame } from "./components/MiniGames";
import { playSound } from "./utils/audio";
import { 
  ShieldAlert, Sparkles, Award, RefreshCw, Star, ArrowRight, BookOpen, 
  CheckCircle, Clock, Volume2, Trophy, HelpCircle, FileText, Heart, ShieldCheck, ChevronRight,
  Sun, Moon
} from "lucide-react";

// Max duration: 1 hour 30 minutes => 5400 seconds
const GAME_DURATION_SECONDS = 5400;

export default function App() {
  // Theme state selector
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const raw = localStorage.getItem("cidadania_theme");
    return raw === "light" ? "light" : "dark";
  });

  // Game state controllers
  const [player, setPlayer] = useState<PlayerStats | null>(null);
  const [currentQuestionsList, setCurrentQuestionsList] = useState<Question[]>([]);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [activeScreen, setActiveScreen] = useState<"intro" | "quiz" | "phase_complete" | "bonus_select" | "bonus_active" | "lives_out" | "victory">("intro");
  
  // Game configurations
  const [selectedBonusGame, setSelectedBonusGame] = useState<"memory" | "math" | "tictactoe" | "fakenews" | "ethics" | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showRankingModal, setShowRankingModal] = useState(false);
  const [timeTakenMinutes, setTimeTakenMinutes] = useState("");

  // Refs
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync theme selection to body class list
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
    localStorage.setItem("cidadania_theme", theme);
  }, [theme]);

  // Filter questions for the active phase and randomize question order (real shuffle)
  const loadPhaseQuestions = (phaseId: number) => {
    const list = QUESTION_BANK.filter((q) => q.phaseId === phaseId);
    // Shuffle question order using simple safe sort offset
    const shuffledList = [...list].sort(() => Math.random() - 0.5);
    setCurrentQuestionsList(shuffledList);
    setActiveQuestionIdx(0);
  };

  // SOUND CONTROLLER SYNC
  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    playSound.setSoundEnabled(nextState);
  };

  // CRONÔMETRO TIMER EFFECTS
  useEffect(() => {
    if (player && activeScreen !== "victory") {
      timerRef.current = setInterval(() => {
        setPlayer((prev) => {
          if (!prev) return null;
          if (prev.timeRemaining <= 1) {
            clearInterval(timerRef.current!);
            handleTimeExpiration();
            return { ...prev, timeRemaining: 0 };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [player, activeScreen]);

  // ON START INTRO FORWARD
  const handleStartGame = (name: string, avatar: string, profile: string) => {
    const initialPlayer: PlayerStats = {
      name,
      avatar,
      careerProfile: profile,
      score: 0,
      streak: 0,
      maxStreak: 0,
      lives: 5,
      timeRemaining: GAME_DURATION_SECONDS,
      phaseProgress: 1,
      completedQuestions: [],
      correctCount: 0,
      incorrectCount: 0,
    };
    setPlayer(initialPlayer);
    loadPhaseQuestions(1);
    setActiveScreen("quiz");
  };

  // TIMER EXPIRED END
  const handleTimeExpiration = () => {
    playSound.playFailure();
    alert("O tempo de 1h30 da Atividade Avaliativa expirou! Levando você ao certificado final com as conquistas atuais.");
    finalizeGame();
  };

  // EVALUATING SUBMITTED ANSWERS
  const handleAnswerSubmit = (isCorrect: boolean, scoreGained: number) => {
    if (!player) return;

    const currentQuestion = currentQuestionsList[activeQuestionIdx];
    
    setPlayer((prev) => {
      if (!prev) return null;

      const newStreak = isCorrect ? prev.streak + 1 : 0;
      const newMaxStreak = Math.max(prev.maxStreak, newStreak);
      const newLives = isCorrect ? prev.lives : Math.max(0, prev.lives - 1);
      const newScore = prev.score + scoreGained;

      return {
        ...prev,
        score: newScore,
        streak: newStreak,
        maxStreak: newMaxStreak,
        lives: newLives,
        correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
        incorrectCount: !isCorrect ? prev.incorrectCount + 1 : prev.incorrectCount,
        completedQuestions: [...prev.completedQuestions, currentQuestion.id],
      };
    });

    // We keep on the same card view but we let the user advance. When advancing:
  };

  // CARD RETRIEVAL STEP FORWARD
  const handleNextStep = () => {
    if (!player) return;

    // Check if we lost all lives
    // Wait, let's verify lives list in next state. If we look at state player.lives, react scheduler might have updated it.
    // Let's do a safe check using standard state:
    const updatedPlayer = player;
    
    // Safety check if lives became 0
    if (player.lives <= 0) {
      playSound.playFailure();
      setActiveScreen("lives_out");
      return;
    }

    if (activeQuestionIdx < currentQuestionsList.length - 1) {
      setActiveQuestionIdx((prev) => prev + 1);
    } else {
      // Completed all 8 questions in this phase!
      playSound.playPowerup();
      setActiveScreen("phase_complete");
    }
  };

  // PHASE FINISHING & INTRO TO BONUS SELECTION
  const handlePhaseCompleteTransition = () => {
    playSound.playClick();
    setActiveScreen("bonus_select");
  };

  // BONUS INITIATORS
  const handleSelectBonusGame = (game: "memory" | "math" | "tictactoe" | "fakenews" | "ethics") => {
    playSound.playClick();
    setSelectedBonusGame(game);
    setActiveScreen("bonus_active");
  };

  // ON COMPLETING BONUS RECOVERS LIVES & XP
  const handleBonusGameComplete = (xpEarned: number, livesEarned: number) => {
    if (!player) return;

    setPlayer((prev) => {
      if (!prev) return null;
      // Recover lives up to max 5
      const newLives = Math.min(5, prev.lives + livesEarned);
      return {
        ...prev,
        score: prev.score + xpEarned,
        lives: newLives,
      };
    });

    playSound.playPowerup();
    
    // Progress phase
    const nextPhase = player.phaseProgress + 1;
    if (nextPhase <= 5) {
      setPlayer((prev) => prev ? { ...prev, phaseProgress: nextPhase } : null);
      loadPhaseQuestions(nextPhase);
      setSelectedBonusGame(null);
      setActiveScreen("quiz");
    } else {
      // Completed Phase 5! Victory!
      finalizeGame();
    }
  };

  // EMERGENCY RECOVERY GAME FROM LIVES_OUT
  const handleEmergencyRecovery = () => {
    // Player gets +2 lives immediately by agreeing to take a quick mini-game
    playSound.playClick();
    setSelectedBonusGame("tictactoe"); // Standard quick ethic tic-tac-toe to renew ethics!
    setActiveScreen("bonus_active");
  };

  // FINALIZE & CALCULATE SUMMARY TIMES
  const finalizeGame = () => {
    if (player) {
      const timeSpent = GAME_DURATION_SECONDS - player.timeRemaining;
      const minsObj = Math.floor(timeSpent / 60);
      const secsObj = timeSpent % 60;
      setTimeTakenMinutes(`${minsObj}:${secsObj.toString().padStart(2, "0")}`);
    }
    setActiveScreen("victory");
  };

  // SAVING RESULTS TO LEADERBOARD LIST
  const handleRegisterRanking = () => {
    if (!player) return;
    
    playSound.playPowerup();
    const newEntry: RankingEntry = {
      id: "record-" + Date.now(),
      name: player.name,
      avatar: player.avatar,
      careerProfile: player.careerProfile,
      score: player.score,
      correctCount: player.correctCount,
      timeTaken: timeTakenMinutes || "45:00",
      date: new Date().toLocaleDateString("pt-BR"),
    };

    const rawData = localStorage.getItem("cidadania_game_leaderboard");
    let currentLeaderboard = [];
    if (rawData) {
      try {
        currentLeaderboard = JSON.parse(rawData);
      } catch (e) {
        currentLeaderboard = [];
      }
    }
    
    currentLeaderboard.push(newEntry);
    localStorage.setItem("cidadania_game_leaderboard", JSON.stringify(currentLeaderboard));
    
    // Open ranking dashboard modal
    setShowRankingModal(true);
  };

  const handleRestartEverything = () => {
    playSound.playClick();
    setPlayer(null);
    setCurrentQuestionsList([]);
    setActiveQuestionIdx(0);
    setSelectedBonusGame(null);
    setActiveScreen("intro");
  };

  return (
    <div id="game_app_outer" className="min-h-screen bg-[#07080f] text-gray-205 flex flex-col font-sans selection:bg-[#ff007f] selection:text-white pb-12">
      
      {/* HEADER DECOR */}
      <header className="border-b border-gray-800 bg-[#0a0c16]/80 backdrop-blur-md sticky top-0 z-40 px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-xl bg-gradient-to-r from-[#ff007f] to-indigo-500 p-1.5 rounded-lg text-black font-extrabold shadow-md transform rotate-3">
              ⚖️
            </span>
            <div>
              <span className="text-sm font-black text-white tracking-widest font-mono uppercase block">
                Cultura Cidadã
              </span>
              <span className="text-[9px] text-[#ff007f] font-mono tracking-widest block uppercase font-bold">
                CLT & Constituição
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playSound.playClick();
                setTheme((t) => t === "dark" ? "light" : "dark");
              }}
              title="Alternar Tema (Escuro / Claro)"
              className="p-1.5 cursor-pointer bg-slate-100 text-slate-800 dark:bg-gray-900 dark:text-gray-450 border border-slate-200 dark:border-gray-800 rounded-lg hover:text-indigo-500 hover:border-indigo-500 transition-all shadow-sm flex items-center justify-center shrink-0"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-purple-500" />}
            </button>
            <span className="text-xs text-slate-400 dark:text-gray-400 font-mono hidden sm:inline">
              Tempo Letivo: 1h 30m
            </span>
            <span className="text-xs bg-slate-100 dark:bg-gray-900 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase font-bold animate-pulse">
              ● Atividade Avaliativa
            </span>
          </div>
        </div>
      </header>

      {/* DETAILED CONTENT CONTAINER */}
      <main className="flex-grow max-w-4xl w-full mx-auto p-4 md:p-6 mt-2">
        {player && (
          <div className="mb-6">
            <ScoreBoard
              name={player.name}
              avatar={player.avatar}
              profile={player.careerProfile}
              score={player.score}
              lives={player.lives}
              timeRemaining={player.timeRemaining}
              phaseProgress={player.phaseProgress}
              soundEnabled={soundEnabled}
              onToggleSound={toggleSound}
              onShowRanking={() => setShowRankingModal(true)}
            />
          </div>
        )}

        {/* STATE SCREEN ROADS */}

        {/* 1. INTRO SCREEN */}
        {activeScreen === "intro" && (
          <NarrativeIntro onStart={handleStartGame} />
        )}

        {/* 2. QUIZ SCREEN */}
        {activeScreen === "quiz" && player && (
          <div className="space-y-4">
            <div className="bg-[#101222] border border-gray-800 rounded-2xl p-4 flex justify-between items-center text-xs font-mono">
              <span className="text-indigo-300 font-bold uppercase tracking-wider">
                Fase {player.phaseProgress} - Questão {activeQuestionIdx + 1} de {currentQuestionsList.length}
              </span>
              <span className="text-gray-400">
                Combo Atual: <strong className="text-emerald-400 font-mono">x{player.streak}</strong> 🔥
              </span>
            </div>

            {currentQuestionsList[activeQuestionIdx] && (
              <QuizCard
                question={currentQuestionsList[activeQuestionIdx]}
                onAnswer={handleAnswerSubmit}
              />
            )}

            {/* Advance bottom trigger */}
            {player.completedQuestions.includes(currentQuestionsList[activeQuestionIdx]?.id) && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-3 cursor-pointer bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 text-white font-extrabold rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.25)] flex items-center gap-2 text-xs uppercase"
                >
                  Seguir Questão <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. PHASE COMPLETE SCREEN */}
        {activeScreen === "phase_complete" && player && (
          <div className="bg-[#0b0c16] border-2 border-emerald-500/30 rounded-3xl p-6 md:p-8 text-center max-w-xl mx-auto shadow-2xl">
            <Award className="w-16 h-16 text-yellow-400 mx-auto mb-4 animate-bounce" />
            <h2 className="text-2xl font-black text-white tracking-tight uppercase">
              Fase {player.phaseProgress} Concluída!
            </h2>
            <p className="text-xs text-[#ff007f] font-mono tracking-widest font-black uppercase mt-1">
              Excelente Desempenho Civil
            </p>

            <div className="my-6 grid grid-cols-2 gap-3 max-w-sm mx-auto text-left text-xs font-mono">
              <div className="bg-gray-950/40 p-3 rounded-xl border border-gray-800">
                <span className="text-gray-400 text-[10px] block">Pontuação Atual</span>
                <span className="text-lg font-bold text-emerald-400">{player.score} XP</span>
              </div>
              <div className="bg-gray-950/40 p-3 rounded-xl border border-gray-800 border-l-4 border-l-indigo-500">
                <span className="text-gray-400 text-[10px] block">Streak Máximo</span>
                <span className="text-lg font-bold text-indigo-400">{player.maxStreak} 🔥</span>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed mb-6 max-w-md mx-auto">
              Você provou ter bases sólidas sobre as responsabilidades de trabalho e cidadania! <br />
              Antes de seguir para a próxima fase, as diretrizes pedagógicas oferecem um <strong>Desafio Bônus</strong> para você descansar, recuperar vidas perdidas e faturar pontos XP adicionais!
            </p>

            <button
              onClick={handlePhaseCompleteTransition}
              className="px-6 py-4.5 cursor-pointer bg-gradient-to-r from-emerald-400 to-indigo-500 hover:from-emerald-300 hover:to-indigo-400 text-black font-extrabold uppercase tracking-widest rounded-xl text-xs transition-all shadow-lg w-full flex items-center justify-center gap-2"
            >
              Liberar Meu Desafio Bônus <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>
        )}

        {/* 4. BONUS GAME SELECTOR */}
        {activeScreen === "bonus_select" && player && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
                Escolha o Seu Desafio Bônus
              </h2>
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">Selecione o minijogo que você mais tem facilidade para pontuar!</p>
            </div>

            <div className="space-y-3 pb-8">
              {/* Game 1 Selector */}
              <button
                type="button"
                onClick={() => handleSelectBonusGame("memory")}
                className="w-full text-left bg-white dark:bg-[#121424] border-2 border-slate-200 dark:border-gray-800 hover:border-emerald-500/75 p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm text-slate-800 dark:text-gray-200"
              >
                <span className="text-4xl bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-xl text-emerald-600 dark:text-emerald-400 shrink-0">🧠</span>
                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-900 dark:text-white">Jogo da Memória dos Direitos</h3>
                  <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-snug mt-1">
                    Encontre os pares das siglas de direitos do trabalhador (CLT, FGTS, Férias). Excelente para fixar termos!
                  </p>
                  <span className="text-[10px] font-mono text-emerald-500 dark:text-emerald-400 font-bold block mt-2">Recompensa: +150 XP e +1 Coração ❤️</span>
                </div>
              </button>

              {/* Game 2 Selector */}
              <button
                type="button"
                onClick={() => handleSelectBonusGame("math")}
                className="w-full text-left bg-white dark:bg-[#121424] border-2 border-slate-200 dark:border-gray-800 hover:border-indigo-500/75 p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm text-slate-800 dark:text-gray-200"
              >
                <span className="text-4xl bg-indigo-50 dark:bg-indigo-950/40 p-2.5 rounded-xl text-indigo-650 dark:text-indigo-400 shrink-0">📐</span>
                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-900 dark:text-white">Tabuada do Trabalhador</h3>
                  <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-snug mt-1">
                    Calcule rápido horas extras, taxas de desconto e benefícios do jovem aprendiz. Prático e rápido!
                  </p>
                  <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold block mt-2">Recompensa: Até +200 XP e +1 Coração ❤️</span>
                </div>
              </button>

              {/* Game 3 Selector */}
              <button
                type="button"
                onClick={() => handleSelectBonusGame("tictactoe")}
                className="w-full text-left bg-white dark:bg-[#121424] border-2 border-slate-200 dark:border-gray-800 hover:border-[#ff007f]/75 p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm text-slate-800 dark:text-gray-200"
              >
                <span className="text-4xl bg-[#ff007f]/5 dark:bg-rose-950/40 p-2.5 rounded-xl text-[#ff007f] shrink-0">❌</span>
                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-900 dark:text-white">Jogo da Velha da Ética</h3>
                  <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-snug mt-1">
                    Derrote o Robô da Fraude & Gambiarra gerando 3 atitudes éticas alinhadas no tabuleiro standard!
                  </p>
                  <span className="text-[10px] font-mono text-[#ff007f] font-bold block mt-2">Recompensa: +150 XP e +1 Coração ❤️</span>
                </div>
              </button>

              {/* Game 4 Selector (Fake News Game) */}
              <button
                type="button"
                onClick={() => handleSelectBonusGame("fakenews")}
                className="w-full text-left bg-white dark:bg-[#121424] border-2 border-slate-200 dark:border-gray-800 hover:border-amber-500/75 p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm text-slate-800 dark:text-gray-200"
              >
                <span className="text-4xl bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-xl text-amber-500 shrink-0">📰</span>
                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-900 dark:text-white">Detector de Mentiras do Trabalho</h3>
                  <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-snug mt-1">
                    Desmascare boatos sobre leis trabalhistas, horas de estudo, licenças e direitos reais. Pensamento crítico!
                  </p>
                  <span className="text-[10px] font-mono text-amber-600 dark:text-amber-500 font-bold block mt-2">Recompensa: +150 XP e +1 Coração ❤️</span>
                </div>
              </button>

              {/* Game 5 Selector (Ethical Decisions Game) */}
              <button
                type="button"
                onClick={() => handleSelectBonusGame("ethics")}
                className="w-full text-left bg-white dark:bg-[#121424] border-2 border-slate-200 dark:border-gray-800 hover:border-cyan-500/75 p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:scale-[1.01] shadow-sm text-slate-800 dark:text-gray-200"
              >
                <span className="text-4xl bg-cyan-50 dark:bg-cyan-950/40 p-2.5 rounded-xl text-cyan-500 shrink-0">⚖️</span>
                <div>
                  <h3 className="text-sm font-bold uppercase text-slate-900 dark:text-white">Julgamento Ético Profissional</h3>
                  <p className="text-[11px] text-slate-600 dark:text-gray-400 leading-snug mt-1">
                    Decida em simulações reais corporativas de ética, assédio, mentiras e integridade de dados.
                  </p>
                  <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-500 font-bold block mt-2">Recompensa: Até +200 XP e +1 Coração ❤️</span>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* 5. BONUS GAME ACTIVE CONSOLE */}
        {activeScreen === "bonus_active" && selectedBonusGame && (
          <div className="max-w-md mx-auto">
            {selectedBonusGame === "memory" && (
              <MemoryGame
                onComplete={handleBonusGameComplete}
                onClose={() => handleBonusGameComplete(50, 0)}
              />
            )}
            {selectedBonusGame === "math" && (
              <MathGame
                onComplete={handleBonusGameComplete}
                onClose={() => handleBonusGameComplete(50, 0)}
              />
            )}
            {selectedBonusGame === "tictactoe" && (
              <TicTacToeGame
                onComplete={handleBonusGameComplete}
                onClose={() => handleBonusGameComplete(55, 0)}
              />
            )}
            {selectedBonusGame === "fakenews" && (
              <FakeNewsGame
                onComplete={handleBonusGameComplete}
                onClose={() => handleBonusGameComplete(55, 0)}
              />
            )}
            {selectedBonusGame === "ethics" && (
              <EthicalDecisionGame
                onComplete={handleBonusGameComplete}
                onClose={() => handleBonusGameComplete(60, 0)}
              />
            )}
          </div>
        )}

        {/* 6. LIVES EXHAUSTED RECOVERY PANEL */}
        {activeScreen === "lives_out" && player && (
          <div className="bg-[#0b0c16] border-2 border-rose-500/40 rounded-3xl p-6 md:p-8 text-center max-w-md mx-auto shadow-2xl">
            <ShieldAlert className="w-14 h-14 text-rose-500 mx-auto mb-4 animate-pulse" />
            <h2 className="text-xl font-black text-white uppercase">Vidas Esgotadas!</h2>
            <p className="text-xs text-rose-400 font-mono uppercase tracking-widest block mb-4">Dificuldades com Postura ou Leis</p>
            
            <p className="text-xs text-gray-300 leading-relaxed mb-6">
              A sua integridade corporativa está fragilizada por excesso de erros na avaliação! <br />
              Nas diretrizes profissionais brasileiras, todo trabalhador tem direito a uma <strong>segunda chance</strong> e reciclagem educativa. 
            </p>

            <div className="space-y-3">
              <button
                onClick={handleEmergencyRecovery}
                className="w-full py-3.5 cursor-pointer bg-gradient-to-r from-rose-550 to-indigo-650 hover:from-rose-500 text-white font-extrabold uppercase rounded-xl text-xs tracking-wider shadow-lg flex items-center justify-center gap-1.5"
              >
                Fazer Reciclagem de Ética (+2 ❤️ Vidas)
              </button>
              <button
                onClick={finalizeGame}
                className="w-full py-3.5 cursor-pointer bg-gray-950 hover:bg-gray-920 border border-gray-800 text-gray-400 font-extrabold rounded-xl text-xs tracking-wider transition-all"
              >
                Submeter Minha Pontuação Atual
              </button>
            </div>
          </div>
        )}

        {/* 7. VICTORY & EDUCATION CERTIFICATE */}
        {activeScreen === "victory" && player && (
          <div className="max-w-2xl mx-auto space-y-6">
            
            {/* DIGITAL BADGE */}
            <div className="bg-[#121020] border-2 border-[#ff007f] rounded-3xl p-6 text-center shadow-[0_0_25px_rgba(255,0,127,0.2)]">
              <ShieldCheck className="w-16 h-16 text-emerald-400 mx-auto mb-3 animate-ping-delayed" />
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">CERTIFICADO APRENDIZ CIDADÃO</h2>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff007f] font-black bg-[#ff007f]/10 py-1 px-3.5 rounded-full inline-block mt-2">
                Qualificação em Direitos CLT, CF/88 e Ética
              </span>

              <div className="my-6 p-4 bg-black/40 rounded-2xl max-w-md mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
                <div>
                  <span className="text-gray-500 text-[9px] block">Aproveitamento</span>
                  <span className="text-lg font-bold text-gray-150">
                    {Math.round((player.correctCount / 40) * 100)}%
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-[9px] block">Sucessos</span>
                  <span className="text-lg font-bold text-emerald-400">
                    {player.correctCount}/40
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-[9px] block">Escore Final</span>
                  <span className="text-lg font-bold text-yellow-400">
                    {player.score} XP
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-[9px] block">Tempo Gasto</span>
                  <span className="text-lg font-bold text-indigo-400">
                    {timeTakenMinutes || "---"}
                  </span>
                </div>
              </div>

              <div className="text-left text-xs bg-gray-900/60 p-4 rounded-xl space-y-2 mb-6 text-gray-300">
                <p>
                  Certificamos que <strong>{player.name}</strong> concluiu com sucesso a atividade avaliativa em tempo ágil, demonstrando proficiência essencial sobre a CLT, os termos de aprendizagem e os deveres éticos exigidos pelas principais praças laborais do país.
                </p>
                <p className="text-[10px] text-gray-500 font-mono text-center pt-2">
                  ID Verificação: CF88-CLT-{Math.floor(Math.random() * 89999 + 10000)}
                </p>
              </div>

              {/* Leaderboard sync block */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleRegisterRanking}
                  className="px-6 py-3 cursor-pointer bg-gradient-to-r from-emerald-400 to-[#ff007f] hover:from-emerald-300 text-black font-extrabold uppercase tracking-widest rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                >
                  Registrar no Ranking Geral <Trophy className="w-4 h-4 text-black font-extrabold" />
                </button>
                <button
                  onClick={handleRestartEverything}
                  className="px-6 py-3 cursor-pointer bg-slate-900 hover:bg-slate-800 border border-gray-800 text-white font-extrabold uppercase rounded-xl text-xs tracking-wider transition-all"
                >
                  Jogar Novamente <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Ranking Display standard bottom page */}
            <Ranking highlightPlayerName={player.name} />

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="mt-12 text-center text-[10px] text-gray-600 font-mono">
        <p>Cultura Cidadã &copy; 2026 - Desenvolvido para Formação Pedagógica e Avaliações de Aprendizagem.</p>
        <p className="mt-1">Compatível com Vercel, GitHub e Visual Premium de Computador & Smartphone.</p>
      </footer>

      {/* OVERLAY PANEL MODAL FOR LEADERBOARD */}
      {showRankingModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="max-w-xl w-full max-h-[90vh] overflow-hidden rounded-2xl">
            <Ranking
              highlightPlayerName={player?.name}
              onClose={() => setShowRankingModal(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
}
