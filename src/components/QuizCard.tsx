/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Question } from "../types";
import { playSound } from "../utils/audio";
import { HelpCircle, CheckCircle2, XCircle, ChevronRight, HelpCircle as HelpIcon, ArrowRight, Layers, FileText, Check } from "lucide-react";

interface QuizCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean, scoreGained: number) => void;
}

export function QuizCard({ question, onAnswer }: QuizCardProps) {
  // Common states
  const [hasAnswered, setHasAnswered] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  
  // Specific states for "multiple-choice" or "true-false"
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);

  // Dynamic Shuffled alternatives state to satisfy real shuffling requirement
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [shuffledCorrectIdx, setShuffledCorrectIdx] = useState<number | null>(null);

  // States for "matching" (Association)
  const [matchingLeftSelected, setMatchingLeftSelected] = useState<string | null>(null);
  const [matchedPairsLeft, setMatchedPairsLeft] = useState<string[]>([]);
  const [matchingStates, setMatchingStates] = useState<{ [key: string]: string }>({}); // left -> right match list
  const [matchingFeedback, setMatchingFeedback] = useState<"connecting" | "ideal" | "wrong">("ideal");

  // States for "sorting" (Categorization Sorter)
  const [sortingItemsLeft, setSortingItemsLeft] = useState<{ text: string; category: string }[]>([]);
  const [currentSortingIdx, setCurrentSortingIdx] = useState(0);
  const [sortingAnswers, setSortingAnswers] = useState<{ [text: string]: string }>({}); // text -> chosen category
  const [sortingScore, setSortingScore] = useState(0);

  // Reset states on question change
  useEffect(() => {
    setHasAnswered(false);
    setAnsweredCorrectly(false);
    setSelectedIndex(null);
    setSelectedBool(null);
    
    // Dynamic real shuffling of alternatives on question loading
    if (question.options) {
      const optionsWithIndices = question.options.map((option, idx) => ({ option, idx }));
      const shuffled = [...optionsWithIndices].sort(() => Math.random() - 0.5);
      
      setShuffledOptions(shuffled.map(item => item.option));
      const newCorrectIdx = shuffled.findIndex(item => item.idx === question.correctOptionIndex);
      setShuffledCorrectIdx(newCorrectIdx >= 0 ? newCorrectIdx : question.correctOptionIndex);
    } else {
      setShuffledOptions([]);
      setShuffledCorrectIdx(null);
    }

    // Reset Association matchers
    setMatchingLeftSelected(null);
    setMatchedPairsLeft([]);
    setMatchingStates({});
    setMatchingFeedback("ideal");

    // Reset Sorter item database
    if (question.type === "sorting" && question.sortingItems) {
      setSortingItemsLeft([...question.sortingItems]);
      setCurrentSortingIdx(0);
      setSortingAnswers({});
      setSortingScore(0);
    }
  }, [question]);

  // CATEGORY STYLING UTILS
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "Constituição":
        return "bg-indigo-950/50 border-indigo-500/40 text-indigo-300";
      case "Direitos Sociais":
        return "bg-cyan-950/50 border-cyan-500/40 text-cyan-300";
      case "Legislação Trabalhista":
        return "bg-amber-950/50 border-amber-500/40 text-amber-300";
      case "Jovem Aprendiz":
        return "bg-emerald-950/50 border-emerald-500/40 text-emerald-300";
      case "Ética e Postura":
        return "bg-rose-950/50 border-[#f43f5e]/40 text-rose-300";
      default:
        return "bg-gray-950/50 border-gray-500/40 text-gray-300";
    }
  };

  // 1. MULTIPLE CHOICE OR SCENARIO HANDLER
  const handleOptionClick = (idx: number) => {
    if (hasAnswered) return;
    setSelectedIndex(idx);
    setHasAnswered(true);

    const isCorrect = shuffledCorrectIdx !== null ? idx === shuffledCorrectIdx : idx === question.correctOptionIndex;
    setAnsweredCorrectly(isCorrect);
    
    if (isCorrect) {
      playSound.playSuccess();
    } else {
      playSound.playFailure();
    }
  };

  // 2. TRUE OR FALSE HANDLER
  const handleTrueFalseClick = (val: boolean) => {
    if (hasAnswered) return;
    setSelectedBool(val);
    setHasAnswered(true);

    const isCorrect = val === question.correctValue;
    setAnsweredCorrectly(isCorrect);

    if (isCorrect) {
      playSound.playSuccess();
    } else {
      playSound.playFailure();
    }
  };

  // 3. ASSOCIATION: MATCH CARDS ACTION
  const handleLeftClickMatching = (leftText: string) => {
    if (hasAnswered || matchedPairsLeft.includes(leftText)) return;
    playSound.playClick();
    setMatchingLeftSelected(leftText);
  };

  const handleRightClickMatching = (rightText: string) => {
    if (hasAnswered || !matchingLeftSelected || !question.matchingPairs) return;
    playSound.playClick();

    // Verify if matchingLeftSelected and rightText are correct pairs
    const targetPair = question.matchingPairs.find(
      (p) => p.left === matchingLeftSelected && p.right === rightText
    );

    if (targetPair) {
      // MATCH FOUND!
      setMatchedPairsLeft((prev) => [...prev, matchingLeftSelected]);
      setMatchingStates((prev) => ({
        ...prev,
        [matchingLeftSelected!]: rightText,
      }));
      setMatchingLeftSelected(null);
      playSound.playSuccess();

      // Check if all matched
      if (matchedPairsLeft.length + 1 === question.matchingPairs.length) {
        setHasAnswered(true);
        setAnsweredCorrectly(true);
      }
    } else {
      // MISMATCH FEEDBACK
      setMatchingFeedback("wrong");
      playSound.playFailure();
      setTimeout(() => {
        setMatchingFeedback("ideal");
        setMatchingLeftSelected(null);
      }, 800);
    }
  };

  // 4. SORTING / CATEGORIZATION SORTER ACTION
  const handleSortChoice = (chosenCategory: string) => {
    if (hasAnswered || !question.sortingItems) return;
    playSound.playClick();

    const currentItem = question.sortingItems[currentSortingIdx];
    const isCorrectCategory = currentItem.category === chosenCategory;

    // Track state
    setSortingAnswers((prev) => ({
      ...prev,
      [currentItem.text]: chosenCategory,
    }));

    if (isCorrectCategory) {
      setSortingScore((score) => score + 1);
    }

    if (currentSortingIdx < question.sortingItems.length - 1) {
      setCurrentSortingIdx((idx) => idx + 1);
    } else {
      // Finished all items! Let's submit
      setHasAnswered(true);
      // Perfect score count required to win full points, or at least 4 items sorted right
      const finalScoreCount = sortingScore + (isCorrectCategory ? 1 : 0);
      const isOverallCorrect = finalScoreCount >= 4; // Passing score
      setAnsweredCorrectly(isOverallCorrect);

      if (isOverallCorrect) {
        playSound.playSuccess();
      } else {
        playSound.playFailure();
      }
    }
  };

  // COMPLETE / EMIT RESULT TO HUB
  const handleAdvance = () => {
    playSound.playClick();
    let scoreGained = 0;
    if (answeredCorrectly) {
      scoreGained = question.points;
    }
    onAnswer(answeredCorrectly, scoreGained);
  };

  return (
    <div id="quiz_card_pane" className="bg-white dark:bg-[#0b0c16] border border-slate-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden transition-all text-slate-800 dark:text-gray-100">
      {/* Decors glow according to category */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-[#ff007f] to-emerald-500"></div>

      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className={`px-3 py-1 font-sans rounded-full border text-[10px] font-black uppercase tracking-widest ${getCategoryTheme(question.category)}`}>
          {question.category}
        </span>
        <span className="text-[10px] font-bold font-mono text-slate-500 dark:text-gray-500 tracking-wider">
          Fase {question.phaseId} / Prêmio: <span className="text-emerald-500 dark:text-emerald-400 font-mono">+{question.points} XP</span>
        </span>
      </div>

      {/* Scenario / Dialogue Display if any */}
      {question.scenario && (
        <div className="mb-4 p-3.5 bg-slate-100 dark:bg-[#121424] border-l-4 border-indigo-500 rounded-r-xl italic text-xs text-slate-700 dark:text-gray-300 leading-relaxed font-sans">
          "{question.scenario}"
        </div>
      )}

      {/* Main Question Text */}
      <h3 className="text-md md:text-lg font-bold font-sans text-slate-950 dark:text-white leading-snug mb-6">
        {question.title}
      </h3>

      {/* RENDER CHANNELS */}

      {/* 1. LAYOUT: MULTIPLE CHOICE */}
      {(question.type === "multiple-choice" || question.type === "problem-solving") && question.options && (
        <div className="space-y-2.5">
          {(shuffledOptions.length > 0 ? shuffledOptions : question.options).map((opt, i) => {
            const isSelected = selectedIndex === i;
            const isCorrectIndex = shuffledCorrectIdx !== null ? i === shuffledCorrectIdx : i === question.correctOptionIndex;
            let btnClass = "border-slate-200 dark:border-gray-800 bg-[#121424] text-gray-200 hover:bg-[#181a2e] hover:border-indigo-500/40";
            
            if (hasAnswered) {
              if (isCorrectIndex) {
                btnClass = "border-emerald-500 bg-emerald-950/40 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]";
              } else if (isSelected) {
                btnClass = "border-rose-500 bg-rose-950/40 text-rose-300";
              } else {
                btnClass = "border-gray-900 bg-gray-950/25 text-gray-650 opacity-40";
              }
            }

            return (
              <button
                key={i}
                type="button"
                onClick={() => handleOptionClick(i)}
                disabled={hasAnswered}
                className={`w-full text-left py-3.5 px-4 rounded-xl border-2 font-medium text-xs leading-relaxed transition-all cursor-pointer flex items-start gap-3 ${btnClass}`}
              >
                <span className="w-5 h-5 rounded-lg bg-black/40 border border-gray-700 font-bold font-mono text-[10px] flex items-center justify-center shrink-0">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-sans leading-tight mt-0.5">{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. LAYOUT: TRUE OR FALSE */}
      {question.type === "true-false" && (
        <div className="grid grid-cols-2 gap-4">
          {[true, false].map((val) => {
            const isSelected = selectedBool === val;
            const isCorrectVal = val === question.correctValue;
            let btnClass = val 
              ? "border-emerald-900/40 bg-emerald-950/10 text-emerald-400 hover:bg-emerald-950/20 hover:border-emerald-500/40"
              : "border-rose-900/40 bg-rose-950/10 text-rose-400 hover:bg-rose-950/20 hover:border-rose-500/40";

            if (hasAnswered) {
              if (isCorrectVal) {
                btnClass = val 
                  ? "border-emerald-500 bg-emerald-950/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  : "border-emerald-500 bg-emerald-950/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]";
              } else if (isSelected) {
                btnClass = val 
                  ? "border-rose-550 bg-rose-950/50 text-rose-300"
                  : "border-rose-550 bg-rose-950/50 text-rose-300";
              } else {
                btnClass = "border-gray-900 bg-gray-950/25 text-gray-700 opacity-30";
              }
            }

            return (
              <button
                key={val ? "true" : "false"}
                type="button"
                onClick={() => handleTrueFalseClick(val)}
                disabled={hasAnswered}
                className={`py-8 rounded-2xl border-2 font-black tracking-widest text-center uppercase cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${btnClass}`}
              >
                <span className="text-2xl font-mono">{val ? "✔️" : "❌"}</span>
                <span className="text-xs font-sans tracking-widest font-extrabold">{val ? "Verdadeiro" : "Falso"}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 3. LAYOUT: ASSOCIATION / MATCHING */}
      {question.type === "matching" && question.matchingPairs && (
        <div className="space-y-4">
          <div className="bg-slate-950/50 border border-gray-800 rounded-xl p-3 text-center mb-2">
            <p className="text-[10px] text-gray-400">
              <Layers className="inline w-3.5 h-3.5 text-indigo-400 mr-1 pb-0.5" /> Clique em um termo da coluna <strong>Esquerda</strong> e depois na sua descrição correspondente na <strong>Direita</strong>!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Left Options Column */}
            <div className="space-y-2">
              <span className="block text-[10px] font-black uppercase text-gray-500 mb-1 font-mono text-center">Termo de Direito</span>
              {question.matchingPairs.map((pair) => {
                const isMatched = matchedPairsLeft.includes(pair.left);
                const isSelected = matchingLeftSelected === pair.left;
                
                let btnOutline = "border-gray-800 bg-[#121424] text-gray-300 hover:border-indigo-500/40";
                if (isMatched) {
                  btnOutline = "border-emerald-500 bg-emerald-950/30 text-emerald-400";
                } else if (isSelected) {
                  btnOutline = "border-[#ff007f] bg-purple-950/20 text-[#ff007f] animate-pulse";
                }

                return (
                  <button
                    key={pair.left}
                    type="button"
                    onClick={() => handleLeftClickMatching(pair.left)}
                    disabled={isMatched || hasAnswered}
                    className={`w-full py-3 px-3 cursor-pointer rounded-xl border-2 text-[11px] font-bold font-sans text-center transition-all ${btnOutline}`}
                  >
                    {pair.left} {isMatched && "✓"}
                  </button>
                );
              })}
            </div>

            {/* Right Descriptions Column */}
            <div className="space-y-2">
              <span className="block text-[10px] font-black uppercase text-gray-500 mb-1 font-mono text-center">Definição / Conceito</span>
              {question.matchingPairs.map((pair) => {
                // To support true randomized order of descriptions, we search who is matched by value
                const isMatched = Object.values(matchingStates).includes(pair.right);
                
                let btnOutline = "border-gray-800 bg-[#121424] text-gray-300 hover:border-[#ff007f]/40";
                if (isMatched) {
                  btnOutline = "border-emerald-500/70 bg-emerald-950/20 text-emerald-400/80";
                } else if (matchingLeftSelected) {
                  btnOutline = "border-indigo-500/30 bg-[#15172b] text-indigo-200 hover:bg-slate-800/80 cursor-pointer";
                }

                if (matchingFeedback === "wrong" && matchingLeftSelected) {
                  btnOutline = "border-rose-500/50 bg-rose-950/10 text-rose-300 animate-shake";
                }

                return (
                  <button
                    key={pair.right}
                    type="button"
                    onClick={() => handleRightClickMatching(pair.right)}
                    disabled={isMatched || !matchingLeftSelected || hasAnswered}
                    className={`w-full py-3 px-3 rounded-xl border-2 text-[10px] font-sans text-left leading-tight transition-all ${btnOutline}`}
                  >
                    {pair.right}
                  </button>
                );
              })}
            </div>
            
          </div>
        </div>
      )}

      {/* 4. LAYOUT: SORTING / CATEGORIZATION */}
      {question.type === "sorting" && question.sortingItems && question.sortingCategories && (
        <div className="space-y-4">
          <div className="bg-[#121424] border border-gray-800 p-4 rounded-2xl text-center shadow-inner relative overflow-hidden">
            <span className="text-[9px] font-bold text-indigo-400 font-mono block uppercase mb-1">
              Item {currentSortingIdx + 1} de {question.sortingItems.length}
            </span>
            <div className="w-full bg-gray-900 h-1 rounded-full mb-3 overflow-hidden">
              <div
                className="bg-indigo-500 h-full transition-all duration-300"
                style={{ width: `${(currentSortingIdx / question.sortingItems.length) * 100}%` }}
              ></div>
            </div>

            <AnimatePresence mode="wait">
              {!hasAnswered ? (
                <motion.div
                  key={currentSortingIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="py-4 px-3"
                >
                  <FileText className="w-8 h-8 text-[#ff007f] mx-auto mb-2 animate-bounce" />
                  <p className="text-xs font-semibold text-gray-150 max-w-sm mx-auto leading-relaxed">
                    "{question.sortingItems[currentSortingIdx].text}"
                  </p>
                </motion.div>
              ) : (
                <div className="py-4 font-sans">
                  <Check className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-300">
                    Você classificou corretamente <strong>{sortingScore} de {question.sortingItems.length}</strong> itens!
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Sorter Class Selection Buttons */}
          {!hasAnswered && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {question.sortingCategories.map((cat, idx) => (
                <button
                  key={cat}
                  onClick={() => handleSortChoice(cat)}
                  className={`py-3.5 px-4 rounded-xl border-2 text-center text-xs font-extrabold uppercase tracking-wide cursor-pointer transition-all ${
                    idx === 0
                      ? "border-emerald-900/50 bg-emerald-950/15 text-emerald-400 hover:border-emerald-500 hover:bg-emerald-950/30 shadow-[0_0_10px_rgba(16,185,129,0.05)]"
                      : "border-rose-900/50 bg-rose-950/15 text-rose-400 hover:border-rose-500 hover:bg-rose-950/30 shadow-[0_0_10px_rgba(239,68,68,0.05)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* FEEDBACK & EXPLANATION ROW (APPEARS AFTER USER SUBMITS / ANSWERS) */}
      <AnimatePresence>
        {hasAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className={`mt-6 p-4 rounded-2xl border ${
              answeredCorrectly
                ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-300"
                : "bg-rose-950/40 border-rose-500/50 text-rose-300"
            }`}
          >
            <div className="flex items-start gap-3">
              {answeredCorrectly ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 animate-bounce" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
              )}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider font-sans mb-1.5 flex items-center gap-1.5">
                  {answeredCorrectly ? "Mandou Super Bem! + XP" : "Desta Vez Não Deu..."}
                  <span className="text-[9px] font-mono lowercase normal-case py-0.5 px-2 bg-black/20 rounded font-normal text-gray-300">
                    {answeredCorrectly ? `Gargalhou +${question.points} XP` : "Perdeu -1 Vida"}
                  </span>
                </h4>
                <p className="text-xs leading-relaxed text-gray-200">
                  {question.explanation}
                </p>
              </div>
            </div>

            <button
              onClick={handleAdvance}
              className={`mt-4 w-full cursor-pointer py-3 text-xs font-black uppercase tracking-widest rounded-xl text-center transition-all flex items-center justify-center gap-1.5 ${
                answeredCorrectly
                  ? "bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.35)] hover:bg-emerald-400"
                  : "bg-rose-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.35)] hover:bg-rose-400"
              }`}
            >
              Avançar Jornada <ArrowRight className="w-4 h-4 text-inherit" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
