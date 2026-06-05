/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playSound } from "../utils/audio";
import { Trophy, RefreshCw, Zap, Award, Target, CheckCircle2, AlertTriangle, Play, HelpCircle } from "lucide-react";

interface MiniGameProps {
  onComplete: (xpEarned: number, livesEarned: number) => void;
  onClose: () => void;
}

// ==========================================
// 1. GAME 1: JOGO DA MEMÓRIA DOS DIREITOS
// ==========================================
export function MemoryGame({ onComplete, onClose }: MiniGameProps) {
  const cardsData = [
    { text: "CF/88", icon: "⚖️", desc: "Constituição Cidadã" },
    { text: "CLT", icon: "💼", desc: "Leis do Trabalho" },
    { text: "FÉRIAS", icon: "📅", desc: "30 dias de descanso" },
    { text: "13º SALÁRIO", icon: "💰", desc: "Gratificação natalina" },
    { text: "APRENDIZ", icon: "🎓", desc: "Formação técnica" },
    { text: "ÉTICA", icon: "🤝", desc: "Postura e valores" },
  ];

  interface Card {
    id: number;
    text: string;
    icon: string;
    desc: string;
    isFlipped: boolean;
    isMatched: boolean;
  }

  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [xpBonus, setXpBonus] = useState(150);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    // Duplicate and shuffle cards
    const duplicated = [...cardsData, ...cardsData].map((card, idx) => ({
      ...card,
      id: idx,
      isFlipped: false,
      isMatched: false,
    }));
    
    // Fisher-Yates shuffle
    for (let i = duplicated.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [duplicated[i], duplicated[j]] = [duplicated[j], duplicated[i]];
    }

    setCards(duplicated);
    setSelectedCards([]);
    setMoves(0);
    setIsFinished(false);
    setXpBonus(150);
  };

  const handleCardClick = (id: number) => {
    if (selectedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    playSound.playClick();
    const updatedCards = [...cards];
    updatedCards[id].isFlipped = true;
    setCards(updatedCards);

    const newSelected = [...selectedCards, id];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newSelected;

      if (cards[firstIdx].text === cards[secondIdx].text) {
        // MATCH!
        setTimeout(() => {
          playSound.playSuccess();
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstIdx || idx === secondIdx
                ? { ...card, isMatched: true, isFlipped: true }
                : card
            )
          );
          setSelectedCards([]);
          // Decrease bonus slowly for more moves
          setXpBonus((xp) => Math.max(50, xp - 5));
        }, 500);
      } else {
        // MISMATCH
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstIdx || idx === secondIdx
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setSelectedCards([]);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setIsFinished(true);
      playSound.playPowerup();
    }
  }, [cards]);

  const handleFinalize = () => {
    onComplete(xpBonus, 1); // 1 extra heart reward too!
  };

  return (
    <div id="memory_game_root" className="bg-[#0f111a] border-2 border-emerald-500/30 rounded-2xl p-6 shadow-[0_0_20px_rgba(16,185,129,0.15)] max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-xl font-bold font-sans text-emerald-400 flex items-center gap-2">
            <Zap className="w-5 h-5 animate-pulse" /> Jogo da Memória dos Direitos
          </h3>
          <p className="text-xs text-gray-400">Encontre os pares de conceitos trabalhistas e éticos!</p>
        </div>
        <button
          onClick={initializeGame}
          className="p-2 cursor-pointer bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/30 rounded-lg text-emerald-400 transition-all"
          title="Reiniciar Jogo"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-around bg-[#151724] border border-gray-800 rounded-xl p-3 mb-4 text-xs text-center text-gray-300">
        <div>
          <span className="text-gray-400 block font-mono">Movimentos</span>
          <span className="text-lg font-bold font-mono text-emerald-300">{moves}</span>
        </div>
        <div className="border-r border-gray-800"></div>
        <div>
          <span className="text-gray-400 block font-mono">Prêmio Atual</span>
          <span className="text-lg font-bold font-mono text-emerald-300">+{xpBonus} XP</span>
        </div>
        <div className="border-r border-gray-800"></div>
        <div>
          <span className="text-gray-400 block font-mono">Bônus Adicional</span>
          <span className="text-lg font-bold font-mono text-emerald-400">❤️ +1 Vida</span>
        </div>
      </div>

      <div id="memory_cards_grid" className="grid grid-cols-4 gap-2.5 mb-6 max-w-sm mx-auto touch-manipulation">
        {cards.map((card) => {
          const isOpen = card.isFlipped || card.isMatched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card.id)}
              className="aspect-square relative w-full h-full cursor-pointer focus:outline-none select-none rounded-xl active:scale-95 transition-transform"
              style={{ minHeight: "64px" }}
            >
              <div
                className={`absolute inset-0 rounded-xl transition-all duration-300 border-2 flex flex-col items-center justify-center text-center p-1 ${
                  isOpen
                    ? "bg-[#182a20] dark:bg-[#182a20] light:bg-[#e6f4ea] border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                    : "bg-[#1e2030] dark:bg-[#1e2030] light:bg-[#e2e8f0] border-gray-700 dark:border-gray-700 light:border-gray-300 hover:border-emerald-500/50 text-gray-400 light:text-gray-700"
                }`}
              >
                {isOpen ? (
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-lg sm:text-xl mb-0.5">{card.icon}</span>
                    <span className="text-[8px] sm:text-[10px] font-black text-emerald-300 dark:text-emerald-300 light:text-emerald-700 font-mono tracking-tight uppercase leading-none truncate max-w-full">
                      {card.text}
                    </span>
                  </div>
                ) : (
                  <span className="text-xl sm:text-2xl text-emerald-500/80 font-bold font-mono">
                    ?
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {isFinished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-4 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-center"
          >
            <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-2 animate-bounce" />
            <h4 className="text-md font-bold text-white mb-1">Excelente! Você Desbloqueou a Memória de Direitos!</h4>
            <p className="text-xs text-gray-300 mb-3">
              Você completou o desafio em <strong>{moves} eixos de movimento</strong> e sua pontuação de recompensa final está pronta!
            </p>
            <div className="flex gap-2 justify-center">
              <button
                onClick={handleFinalize}
                className="px-4 py-2 cursor-pointer bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg text-sm transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)]"
              >
                Coletar +{xpBonus} XP & Vida
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// 2. GAME 2: TABUADA DO TRABALHADOR
// ==========================================
export function MathGame({ onComplete, onClose }: MiniGameProps) {
  interface MathChallenge {
    id: number;
    question: string;
    options: number[];
    answer: number;
    explanation: string;
  }

  const mathQuestions: MathChallenge[] = [
    {
      id: 1,
      question: "Se o salário bruto mensal de um jovem aprendiz é de R$ 1.500,00, qual é o valor recolhido do FGTS (alíquota especial de 2%) pelo empregador?",
      options: [15, 30, 120, 150],
      answer: 30,
      explanation: "Parabéns! Para contratos de Jovem Aprendiz, a taxa de recolhimento de FGTS é de apenas 2% sobre o salário bruto. Logo, 1500 x 0,02 = R$ 30,00."
    },
    {
      id: 2,
      question: "Se a hora extra do seu cargo vale R$ 12,00 na escala normal e você realizou o limite legal máximo de 2 horas extras diárias por 5 dias seguidos, qual o valor extra arrecadado?",
      options: [60, 120, 150, 180],
      answer: 120,
      explanation: "Isso aí! Fazer 2 horas por dia durante 5 dias equivale a 10 horas extras. Ao preço de R$ 12,00 por hora extra, 10 x 12 = R$ 120,00."
    },
    {
      id: 3,
      question: "Comer e descansar é de lei! Em uma jornada padrão acima de 6 horas, o intervalo mínimo intrajornada para alimentação é de 1 hora. Se você trabalha há 1 ano (12 meses) e folga aos domingos, quantas horas de descanso de almoço fez aproximadamente no ano (considere 300 dias úteis)?",
      options: [100, 200, 300, 400],
      answer: 300,
      explanation: "Corretíssimo! Se em cada dia útil das 300 jornadas você faz 1 hora obrigatória de descanso de refeição, você teve exatamente 300 horas de bem-estar acumuladas para sua saúde."
    },
    {
      id: 4,
      question: "Se um vale-transporte mensal consome no máximo o limite de 6% do seu salário fixo bruto de R$ 1.200,00, qual é o desconto de coparticipação máxima que poderá vir anotado no seu holerite?",
      options: [36, 48, 60, 72],
      answer: 72,
      explanation: "Mandou bem! O desconto do VT nunca pode ultrapassar o limite fixo de 6% do salário base bruto do trabalhador. Logo, 1200 x 0,06 = R$ 72,00."
    },
    {
      id: 5,
      question: "Você trabalha em jornada de Jovem Aprendiz por exatamente 4 horas diárias, 5 dias por semana. Se no mês você teve no total 4 semanas inteiras, quantas horas práticas trabalhou no período total do mês?",
      options: [60, 80, 100, 120],
      answer: 80,
      explanation: "Cheio na mosca! 4 horas diárias x 5 dias por semana = 20 horas por semana. Com 4 semanas no mês, 20 h/semana x 4 semanas = 80 horas mensais."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [gameState, setGameState] = useState<"intro" | "playing" | "finished">("intro");

  const startPlaying = () => {
    playSound.playClick();
    setGameState("playing");
  };

  const handleSelectOption = (opt: number) => {
    if (showExplanation) return;
    setSelectedOpt(opt);
    setShowExplanation(true);

    const isCorrect = opt === mathQuestions[currentIndex].answer;
    if (isCorrect) {
      playSound.playSuccess();
      setCorrectCount((c) => c + 1);
    } else {
      playSound.playFailure();
    }
  };

  const handleNext = () => {
    playSound.playClick();
    setSelectedOpt(null);
    setShowExplanation(false);

    if (currentIndex < mathQuestions.length - 1) {
      setCurrentIndex((idx) => idx + 1);
    } else {
      setGameState("finished");
      playSound.playPowerup();
    }
  };

  const claimRewards = () => {
    const calculatedXP = correctCount * 40; // max +200 XP
    // Earned health bonus if they got at least 4 out of 5 right
    const earnedHearts = correctCount >= 4 ? 1 : 0;
    onComplete(calculatedXP, earnedHearts);
  };

  return (
    <div id="math_game_root" className="bg-[#0f111a] border-2 border-indigo-500/30 rounded-2xl p-6 shadow-[0_0_20px_rgba(99,102,241,0.15)] max-w-lg mx-auto">
      {gameState === "intro" && (
        <div className="text-center py-4">
          <Award className="w-12 h-12 text-indigo-400 mx-auto mb-3 animate-pulse" />
          <h3 className="text-xl font-bold text-white mb-2 font-sans">Tabuada Prática do Trabalhador</h3>
          <p className="text-sm text-gray-300 mb-6 max-w-sm mx-auto">
            Resolva rapidinho 5 cálculos práticos e reais que afetam diretamente o seu salário, FGTS, vales e horas contratuais no trabalho!
          </p>
          <button
            onClick={startPlaying}
            className="px-6 py-3 cursor-pointer bg-indigo-500 hover:bg-indigo-400 text-black font-bold uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.5)] flex items-center gap-2 mx-auto"
          >
            <Play className="w-4 h-4 fill-black" /> Começar Desafio Math
          </button>
        </div>
      )}

      {gameState === "playing" && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Cálculo Trabalhista {currentIndex + 1} de 5</span>
            <span className="text-xs text-gray-400 font-mono">Sucessos: {correctCount}/5</span>
          </div>

          <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden mb-6">
            <div
              className="bg-indigo-500 h-full transition-all duration-300"
              style={{ width: `${((currentIndex) / 5) * 100}%` }}
            ></div>
          </div>

          <div className="bg-[#151724] border border-gray-800 p-4 rounded-xl mb-4 min-h-[100px] flex items-center">
            <p className="text-sm text-gray-100 font-medium leading-relaxed">
              {mathQuestions[currentIndex].question}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {mathQuestions[currentIndex].options.map((opt) => {
              const isSelected = selectedOpt === opt;
              const isAnswer = opt === mathQuestions[currentIndex].answer;
              let btnClass = "border-gray-800 bg-[#121420] text-gray-200 hover:bg-[#1a1c2e] hover:border-indigo-500/50";
              
              if (showExplanation) {
                if (isAnswer) {
                  btnClass = "border-emerald-500 bg-emerald-950/40 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]";
                } else if (isSelected) {
                  btnClass = "border-rose-500 bg-rose-950/40 text-rose-300";
                } else {
                  btnClass = "border-gray-900 bg-gray-950/20 text-gray-600 opacity-60";
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleSelectOption(opt)}
                  disabled={showExplanation}
                  className={`py-3 px-4 rounded-xl border-2 text-center text-sm font-bold font-mono transition-all cursor-pointer ${btnClass}`}
                >
                  R$ {opt},00 / {opt} hrs
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`p-4 rounded-xl border text-xs mb-4 ${
                  selectedOpt === mathQuestions[currentIndex].answer
                    ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-300"
                    : "bg-rose-950/30 border-rose-500/40 text-rose-300"
                }`}
              >
                <div className="flex items-start gap-2">
                  {selectedOpt === mathQuestions[currentIndex].answer ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <h5 className="font-bold mb-1">
                      {selectedOpt === mathQuestions[currentIndex].answer ? "Cálculo Perfeito!" : "Cálculo Incorreto..."}
                    </h5>
                    <p className="leading-relaxed">{mathQuestions[currentIndex].explanation}</p>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="mt-3 block w-full py-2 cursor-pointer bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-center"
                >
                  {currentIndex < mathQuestions.length - 1 ? "Próxima Questão" : "Ver Resultados"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {gameState === "finished" && (
        <div className="text-center py-4">
          <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-3 animate-bounce" />
          <h3 className="text-xl font-bold text-white mb-2">Desafio Concluído!</h3>
          <p className="text-sm text-gray-300 mb-4">
            Você acertou <strong>{correctCount} de 5</strong> cálculos práticos de escritório!
          </p>

          <div className="bg-[#151724] border border-gray-800 rounded-xl p-4 mb-6 max-w-xs mx-auto text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Pontuação adquirida:</span>
              <span className="text-indigo-300 font-bold">+{correctCount * 40} XP</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Bônus de Perfeição (4 ou 5 acertos):</span>
              <span className={correctCount >= 4 ? "text-emerald-400 font-bold" : "text-gray-500"}>
                {correctCount >= 4 ? "+1 Vida ❤️" : "Não elegível (-4)"}
              </span>
            </div>
          </div>

          <button
            onClick={claimRewards}
            className="px-6 py-2.5 cursor-pointer bg-indigo-500 hover:bg-indigo-400 text-black font-bold uppercase rounded-lg text-sm transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
          >
            Resgatar Minhas Recompensas
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3. GAME 3: JOGO DA VELHA DA ÉTICA
// ==========================================
export function TicTacToeGame({ onComplete, onClose }: MiniGameProps) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [userTurn, setUserTurn] = useState(true);
  const [winner, setWinner] = useState<string | null>(null); // "User", "Bot", "Draw", or null
  const [isFinished, setIsFinished] = useState(false);

  // Win combinations
  const winLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  const checkWinner = (grid: (string | null)[]) => {
    for (const line of winLines) {
      const [a, b, c] = line;
      if (grid[a] && grid[a] === grid[b] && grid[a] === grid[c]) {
        return grid[a]; // "✔️" or "❌"
      }
    }
    if (grid.every((cell) => cell !== null)) {
      return "Draw";
    }
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || !userTurn || isFinished) return;

    playSound.playClick();
    const newBoard = [...board];
    newBoard[index] = "✔️"; // Ethics
    setBoard(newBoard);

    const winResult = checkWinner(newBoard);
    if (winResult) {
      handleGameEnd(winResult);
    } else {
      setUserTurn(false);
    }
  };

  // Bot logic
  useEffect(() => {
    if (!userTurn && !isFinished) {
      const timer = setTimeout(() => {
        makeBotMove();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [userTurn, isFinished]);

  const makeBotMove = () => {
    const emptyIndices = board
      .map((val, idx) => (val === null ? idx : null))
      .filter((v) => v !== null) as number[];

    if (emptyIndices.length === 0 || isFinished) return;

    // 1. Check if Bot can win immediately
    for (const line of winLines) {
      const [a, b, c] = line;
      const vals = [board[a], board[b], board[c]];
      const botCount = vals.filter((v) => v === "❌").length;
      const emptyCount = vals.filter((v) => v === null).length;
      if (botCount === 2 && emptyCount === 1) {
        const target = [a, b, c].find((idx) => board[idx] === null)!;
        applyBotMove(target);
        return;
      }
    }

    // 2. Check if user is about to win and block them
    for (const line of winLines) {
      const [a, b, c] = line;
      const vals = [board[a], board[b], board[c]];
      const userCount = vals.filter((v) => v === "✔️").length;
      const emptyCount = vals.filter((v) => v === null).length;
      if (userCount === 2 && emptyCount === 1) {
        const target = [a, b, c].find((idx) => board[idx] === null)!;
        applyBotMove(target);
        return;
      }
    }

    // 3. Just play center or random
    if (board[4] === null) {
      applyBotMove(4);
    } else {
      const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
      applyBotMove(randomIdx);
    }
  };

  const applyBotMove = (index: number) => {
    const newBoard = [...board];
    newBoard[index] = "❌"; // Fraud Bot
    setBoard(newBoard);

    const winResult = checkWinner(newBoard);
    if (winResult) {
      handleGameEnd(winResult);
    } else {
      setUserTurn(true);
    }
  };

  const handleGameEnd = (result: string) => {
    setIsFinished(true);
    if (result === "✔️") {
      setWinner("User");
      playSound.playSuccess();
    } else if (result === "❌") {
      setWinner("Bot");
      playSound.playFailure();
    } else {
      setWinner("Draw");
      playSound.playClick();
    }
  };

  const claimRewards = () => {
    let xp = 0;
    if (winner === "User") xp = 150;
    else if (winner === "Draw") xp = 60;
    
    // Win grants a life
    const lives = winner === "User" ? 1 : 0;
    onComplete(xp, lives);
  };

  const resetGame = () => {
    playSound.playClick();
    setBoard(Array(9).fill(null));
    setUserTurn(true);
    setWinner(null);
    setIsFinished(false);
  };

  return (
    <div id="tictactoe_root" className="bg-[#0f111a] border-2 border-rose-500/30 rounded-2xl p-6 shadow-[0_0_20px_rgba(239,68,68,0.15)] max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-xl font-bold font-sans text-rose-400 flex items-center gap-2">
            <Target className="w-5 h-5" /> Jogo da Velha da Ética
          </h3>
          <p className="text-xs text-gray-400">Você (Atitude Ética ✔️) contra o Robô da Fraude (❌)!</p>
        </div>
        <button
          onClick={resetGame}
          className="p-2 cursor-pointer bg-rose-950 hover:bg-rose-900 border border-rose-500/30 rounded-lg text-rose-400 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-center gap-4 bg-[#141622] rounded-xl border border-gray-800 p-2 text-center text-xs text-gray-300 mb-4 font-mono">
        <span className={userTurn && !isFinished ? "text-rose-400 font-bold" : "text-gray-500"}>
          SEU TURNO: ATITUDE ÉTICA (✔️)
        </span>
        <span>|</span>
        <span className={!userTurn && !isFinished ? "text-rose-400 font-bold animate-pulse" : "text-gray-500"}>
          ROBÔ DA FRAUDE (❌)
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 max-w-[260px] mx-auto mb-5">
        {board.map((cell, idx) => {
          return (
            <button
              key={idx}
              onClick={() => handleCellClick(idx)}
              disabled={cell !== null || !userTurn || isFinished}
              className={`aspect-square cursor-pointer rounded-xl border-2 text-2xl font-bold flex items-center justify-center transition-all ${
                cell === "✔️"
                  ? "bg-emerald-950/40 border-emerald-500 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.2)]"
                  : cell === "❌"
                  ? "bg-rose-950/40 border-rose-500 text-rose-400 shadow-[0_0_8px_rgba(239,68,68,0.2)]"
                  : "bg-[#181a28] hover:bg-[#1f2136] border-gray-800 hover:border-gray-700"
              }`}
            >
              <AnimatePresence mode="popLayout">
                {cell && (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                  >
                    {cell}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {isFinished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-xl text-center border ${
              winner === "User"
                ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300"
                : winner === "Draw"
                ? "bg-[#181c30] border-gray-700 text-gray-200"
                : "bg-rose-950/50 border-rose-500/40 text-rose-300"
            }`}
          >
            {winner === "User" ? (
              <>
                <Award className="w-10 h-10 text-yellow-400 mx-auto mb-2 animate-bounce" />
                <h4 className="text-sm font-bold mb-1">A Ética Prevaleceu! O Robô da Fraude foi Derrotado!</h4>
                <p className="text-xs text-gray-300 mb-3">Você ganhou +150 XP e +1 Vida de Integridade!</p>
              </>
            ) : winner === "Draw" ? (
              <>
                <HelpCircle className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold mb-1">Empate Técnico! O Compliance barrou o golpe!</h4>
                <p className="text-xs text-gray-300 mb-3">Sua postura firme garantiu +60 XP de compensação.</p>
              </>
            ) : (
              <>
                <AlertTriangle className="w-10 h-10 text-rose-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold mb-1">A Fraude Passou! Vacilo...</h4>
                <p className="text-xs text-rose-300 mb-3">O Robô burlou o sistema. Estude e treine mais atitudes éticas.</p>
              </>
            )}

            <div className="flex gap-2 justify-center">
              <button
                onClick={claimRewards}
                className="px-5 py-2 cursor-pointer bg-white text-black font-bold rounded-lg text-xs hover:bg-gray-200 transition-all shadow-md"
              >
                Resgatar e Sair
              </button>
              {winner === "Bot" && (
                <button
                  onClick={resetGame}
                  className="px-5 py-2 cursor-pointer bg-rose-550 border border-rose-400 text-white font-bold rounded-lg text-xs hover:bg-rose-600 transition-all"
                >
                  Tentar de Novo
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// 4. GAME 4: DETETOR DE FAKE NEWS
// ==========================================
interface FakeNewsItem {
  id: number;
  statement: string;
  isReal: boolean;
  explanation: string;
}

export function FakeNewsGame({ onComplete, onClose }: MiniGameProps) {
  const fakeNewsQuestions: FakeNewsItem[] = [
    {
      id: 1,
      statement: "Jovem Aprendiz pode voluntariamente fazer até 2 horas extras por dia se a empresa pagar com adicional de 50%.",
      isReal: false,
      explanation: "É terminantemente proibido ao aprendiz fazer horas extras! A lei garante que a carga horária seja de no máximo 6h ou 8h diárias para fins educacionais."
    },
    {
      id: 2,
      statement: "A Carteira de Trabalho Digital substitui integralmente a carteira física de papel para contratos novos.",
      isReal: true,
      explanation: "Fato real! A CTPS digital unificou tudo e agora o patrão registra o contrato diretamente no sistema do E-social usando seu CPF."
    },
    {
      id: 3,
      statement: "Se você assinar documentos em branco ou folha de ponto rasurada, você poderá perder direitos que provam sua rotina.",
      isReal: true,
      explanation: "Verdadeiro e perigoso! Nunca assine documentos em branco ou pontos fictícios. É direito seu checar todas as anotações."
    },
    {
      id: 4,
      statement: "O patrão pode confiscar ou reter sua Carteira de Trabalho física nacional por até 2 semanas para controle de admissão.",
      isReal: false,
      explanation: "Fake! Reter documentos originais por mais de 5 dias úteis é ilegal, inclusive configurando contravenção penal por parte da firma."
    },
    {
      id: 5,
      statement: "As férias do Jovem Aprendiz devem coincidir obrigatoriamente com o período de férias escolares.",
      isReal: true,
      explanation: "Fato legal! O artigo 428 da CLT garante expressamente este benefício pedagógico para que o recesso não prejudique os estudos."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleDecision = (userChoice: boolean) => {
    if (showFeedback) return;
    setSelectedBool(userChoice);
    setShowFeedback(true);
    const item = fakeNewsQuestions[currentIndex];
    const isCorrect = userChoice === item.isReal;

    if (isCorrect) {
      playSound.playSuccess();
      setScore((s) => s + 40);
    } else {
      playSound.playFailure();
    }
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelectedBool(null);
    if (currentIndex < fakeNewsQuestions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsFinished(true);
      playSound.playPowerup();
    }
  };

  const claimRewards = () => {
    // Earn life if got at least 4 out of 5 right (> 120 points)
    const livesEarned = score >= 160 ? 1 : 0;
    onComplete(score, livesEarned);
  };

  const activeItem = fakeNewsQuestions[currentIndex];

  return (
    <div id="fakenews_game_root" className="bg-[#0f111a] border-2 border-cyan-500/35 rounded-2xl p-5 shadow-[0_0_20px_rgba(6,182,212,0.15)] max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-lg font-black text-cyan-400 font-sans tracking-tight uppercase flex items-center gap-1.5">
            🔍 Detetor de Fake News
          </h3>
          <p className="text-[11px] text-gray-400">Classifique boatos corporativos contra a lei real!</p>
        </div>
        <span className="text-[10px] font-mono font-bold bg-[#151724] border border-gray-800 text-gray-400 py-1 px-2.5 rounded-lg shrink-0">
          Reclame: {currentIndex + 1} / 5
        </span>
      </div>

      {!isFinished ? (
        <div className="space-y-4">
          <div className="bg-[#151724] border border-gray-800 rounded-xl p-4 min-h-[90px] flex flex-col justify-center">
            <span className="text-[8px] font-mono text-cyan-400 block uppercase font-bold tracking-widest mb-1.5">Alegação Trabalhista</span>
            <p className="text-xs sm:text-xs text-gray-150 leading-relaxed font-sans font-medium">
              "{activeItem.statement}"
            </p>
          </div>

          {!showFeedback ? (
            <div className="grid grid-cols-2 gap-3 pb-2">
              <button
                onClick={() => handleDecision(true)}
                className="py-4 rounded-xl cursor-pointer bg-emerald-950/20 border-2 border-emerald-900 hover:border-emerald-500 hover:bg-emerald-950/40 text-emerald-400 font-bold text-xs uppercase tracking-wider transition-all"
              >
                FATO / LEI (✔️)
              </button>
              <button
                onClick={() => handleDecision(false)}
                className="py-4 rounded-xl cursor-pointer bg-rose-950/20 border-2 border-rose-900 hover:border-rose-500 hover:bg-rose-950/40 text-rose-400 font-bold text-xs uppercase tracking-wider transition-all"
              >
                FAKE NEWS (❌)
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3.5 rounded-xl border text-xs ${
                selectedBool === activeItem.isReal
                  ? "bg-emerald-950/30 border-emerald-500/50 text-emerald-300"
                  : "bg-rose-950/30 border-rose-500/50 text-rose-300"
              }`}
            >
              <h4 className="font-bold uppercase text-[10px] tracking-wide mb-1 flex items-center gap-1">
                {selectedBool === activeItem.isReal ? "✔️ Acertou! Fato Identificado!" : "❌ Errou... Cuidado!"}
                <span className="text-[9px] lowercase font-normal text-gray-300 font-mono">
                  ({activeItem.isReal ? "Isso é Lei Garantida" : "Isso é Lenda do Mercado"})
                </span>
              </h4>
              <p className="leading-relaxed text-gray-200 text-[11px]">{activeItem.explanation}</p>
              
              <button
                onClick={handleNext}
                className="mt-3 block w-full py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-center font-mono text-[10px]"
              >
                {currentIndex < fakeNewsQuestions.length - 1 ? "Ir para Próximo Boato" : "Concluir Auditoria"}
              </button>
            </motion.div>
          )}
        </div>
      ) : (
        <div className="text-center py-4 space-y-3">
          <Award className="w-12 h-12 text-yellow-400 mx-auto animate-bounce" />
          <h4 className="text-md font-bold text-white uppercase">Boatos Auditados!</h4>
          <p className="text-xs text-gray-300">
            Você garantiu com sucesso <strong className="text-cyan-400 font-mono">+{score} XP</strong> analisando os mitos corporativos brasileiros.
          </p>
          <div className="bg-[#151724] border border-gray-800 rounded-xl p-3 max-w-sm mx-auto text-left text-xs text-gray-400 space-y-1">
            <div className="flex justify-between">
              <span>Classificação Correcta:</span>
              <span className="text-white font-bold">{score / 40} / 5</span>
            </div>
            <div className="flex justify-between">
              <span>Bônus de Integridade (4+ certos):</span>
              <span className={score >= 160 ? "text-emerald-400 font-bold" : "text-gray-500"}>
                {score >= 160 ? "❤️ +1 Coração Restabelecido" : "Pontos OK"}
              </span>
            </div>
          </div>
          <button
            onClick={claimRewards}
            className="px-6 py-2.5 cursor-pointer bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase rounded-lg text-xs tracking-wider"
          >
            Resgatar XP bônus
          </button>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 5. GAME 5: JOGO DE DECISÃO ÉTICA NO TRABALHO
// ==========================================
interface EthicalScenario {
  id: number;
  situation: string;
  options: {
    key: string;
    text: string;
    rewardXP: number;
    feedback: string;
  }[];
}

export function EthicalDecisionGame({ onComplete, onClose }: MiniGameProps) {
  const ethicalScenarios: EthicalScenario[] = [
    {
      id: 1,
      situation: "Um colega sugere copiar e colar um código proprietário de outra empresa de internet para cumprir um prazo apertado de um grande cliente, dizendo que 'ninguém vai perceber'.",
      options: [
        {
          key: "A",
          text: "Recusar, explicar o risco legal de plágio e sugerir usar bibliotecas open-source autorizadas ou pedir apoio ao gestor.",
          rewardXP: 50,
          feedback: "Postura Exemplar! Respeito à propriedade intelectual e honestidade evitam riscos jurídicos pesados e constroem integridade."
        },
        {
          key: "B",
          text: "Concordar em segredo. Afinal, o cliente quer pressa e manter a meta de entrega garante elogios no trimestre.",
          rewardXP: 10,
          feedback: "Postura Frágil... Copiar propriedade intelectual de outrem sem licença expõe o negócio a multas e mancha sua carreira na auditoria."
        }
      ]
    },
    {
      id: 2,
      situation: "Você nota fios expostos e risco iminente na fiação do refeitório de jovens funcionários, mas o supervisor pede para esquecer para não atrapalhar a entrega de amanhã.",
      options: [
        {
          key: "A",
          text: "Ignorar o supervisor e registrar um alerta formal no canal interno de Segurança do Trabalho/CIPA imediatamente.",
          rewardXP: 50,
          feedback: "Excelente! A segurança humana no meio ambiente do trabalho é prioridade máxima garantida por lei e se sobrepõe a qualquer escala."
        },
        {
          key: "B",
          text: "Ignorar e voltar a trabalhar para não criar inimizade ou desgaste político com sua liderança direta.",
          rewardXP: 10,
          feedback: "Incorreto... Negligenciar segurança de vida pode originar graves acidentes de trabalho. O silêncio cúmplice gera coresponsabilidade."
        }
      ]
    },
    {
      id: 3,
      situation: "Um colega de equipe pede para você bater o ponto digital dele fingindo presença, porque ele vai se atrasar 2 horas resolvendo problemas pessoais.",
      options: [
        {
          key: "A",
          text: "Negar amigavelmente, alertar sobre as sanções de fraude de ponto eletrônico e orientar a justificar as horas diretamente com o RH.",
          rewardXP: 50,
          feedback: "Certeiro! Bater ponto por colega é fraude de folha de presença, o que caracteriza falta grave passível de demissão por justa causa."
        },
        {
          key: "B",
          text: "Fazer o favor de bater o ponto para o colega. Amigos devem proteger de qualquer jeito as faltas dos outros.",
          rewardXP: 10,
          feedback: "Sério desvio! A cumplicidade em fraudes eletrônicas de ponto quebra as cláusulas éticas essenciais do contrato de trabalho e gera demissão imediata."
        }
      ]
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [accumulatedXP, setAccumulatedXP] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (key: string, xpEarned: number) => {
    setSelectedKey(key);
    setAccumulatedXP((prev) => prev + xpEarned);
    if (xpEarned === 50) {
      playSound.playSuccess();
    } else {
      playSound.playFailure();
    }
  };

  const handleNext = () => {
    setSelectedKey(null);
    if (currentIndex < ethicalScenarios.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsFinished(true);
      playSound.playPowerup();
    }
  };

  const claimRewards = () => {
    // Perfect ethics (150 XP) gives +1 life ❤️
    const extraLife = accumulatedXP >= 140 ? 1 : 0;
    onComplete(accumulatedXP, extraLife);
  };

  const currentScen = ethicalScenarios[currentIndex];

  return (
    <div id="ethics_decision_root" className="bg-[#0f111a] border-2 border-purple-500/35 rounded-2xl p-5 shadow-[0_0_20px_rgba(168,85,247,0.15)] max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-lg font-black text-purple-400 font-sans tracking-tight uppercase flex items-center gap-1.5">
            🤝 Julgamento Ético
          </h3>
          <p className="text-[11px] text-gray-400">Decida de acordo com integridade profissional!</p>
        </div>
        <span className="text-[10px] font-mono font-bold bg-[#151724] border border-gray-800 text-gray-400 py-1 px-2.5 rounded-lg shrink-0">
          Cenário: {currentIndex + 1} / 3
        </span>
      </div>

      {!isFinished ? (
        <div className="space-y-4">
          <div className="bg-[#151724] border border-gray-800 p-4 rounded-xl leading-relaxed text-xs text-gray-200 font-sans">
            <span className="text-[#ff007f] font-mono block text-[8px] uppercase tracking-wider mb-1 font-extrabold">Cenário Conflituoso</span>
            "{currentScen.situation}"
          </div>

          <div className="space-y-2">
            {currentScen.options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              const isPerfect = opt.rewardXP === 50;
              let choiceStyle = "border-gray-800 bg-[#121424] text-gray-200 hover:border-purple-500/45 cursor-pointer";
              
              if (selectedKey) {
                if (isSelected) {
                  choiceStyle = isPerfect 
                    ? "border-emerald-500 bg-emerald-950/40 text-emerald-300"
                    : "border-rose-500 bg-rose-950/40 text-rose-300";
                } else {
                  choiceStyle = "border-gray-900 bg-gray-950/20 text-gray-650 opacity-40";
                }
              }

              return (
                <button
                  key={opt.key}
                  disabled={selectedKey !== null}
                  onClick={() => handleOptionSelect(opt.key, opt.rewardXP)}
                  className={`w-full py-3.5 px-4 rounded-xl border-2 text-left text-xs font-semibold leading-relaxed transition-all ${choiceStyle} flex items-start gap-2.5`}
                >
                  <span className="w-5 h-5 rounded bg-black/30 font-black text-[10px] font-mono flex items-center justify-center shrink-0">
                    {opt.key}
                  </span>
                  <span className="font-sans leading-snug">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {selectedKey && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                currentScen.options.find((o) => o.key === selectedKey)?.rewardXP === 50
                  ? "bg-[#183a24]/30 border-emerald-500/50 text-emerald-300"
                  : "bg-rose-950/30 border-rose-500/50 text-rose-300"
              }`}
            >
              <p className="text-[11px] text-gray-150">
                {currentScen.options.find((o) => o.key === selectedKey)?.feedback}
              </p>
              
              <button
                onClick={handleNext}
                className="mt-3.5 block w-full py-2 cursor-pointer bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-center text-[10px]"
              >
                {currentIndex < ethicalScenarios.length - 1 ? "Próximo Dilema" : "Ver Balanço Ético"}
              </button>
            </motion.div>
          )}
        </div>
      ) : (
        <div className="text-center py-4 space-y-3">
          <Award className="w-12 h-12 text-yellow-400 mx-auto animate-bounce" />
          <h4 className="text-md font-bold text-white uppercase">Decisões Concluídas!</h4>
          <p className="text-xs text-gray-300">
            Você garantiu com sucesso <strong className="text-purple-400 font-mono">+{accumulatedXP} XP</strong> provando suas decisões éticas.
          </p>
          <div className="bg-[#151724] border border-gray-800 rounded-xl p-3 max-w-sm mx-auto text-left text-xs text-gray-400 space-y-1">
            <div className="flex justify-between">
              <span>XP Ético Adquirido:</span>
              <span className="text-purple-300 font-bold font-mono">{accumulatedXP} / 150</span>
            </div>
            <div className="flex justify-between">
              <span>Bônus de Integridade Perfeita:</span>
              <span className={accumulatedXP >= 150 ? "text-emerald-400 font-bold" : "text-gray-500"}>
                {accumulatedXP >= 150 ? "❤️ +1 Coração Adicional" : "X"}
              </span>
            </div>
          </div>
          <button
            onClick={claimRewards}
            className="px-6 py-2.5 cursor-pointer bg-purple-500 hover:bg-purple-400 text-black font-bold uppercase rounded-lg text-xs tracking-wider"
          >
            Resgatar XP bônus
          </button>
        </div>
      )}
    </div>
  );
}

