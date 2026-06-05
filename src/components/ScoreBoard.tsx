/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Heart, Trophy, Clock, Milestone, Zap, Volume2, VolumeX, Award } from "lucide-react";
import { playSound } from "../utils/audio";

interface ScoreBoardProps {
  name: string;
  avatar: string;
  profile: string;
  score: number;
  lives: number;
  timeRemaining: number; // in seconds
  phaseProgress: number; // 1 to 5
  soundEnabled: boolean;
  onToggleSound: () => void;
  onShowRanking: () => void;
}

const PHASES_INFO = [
  { id: 1, name: "CF/88 & Cidadania" },
  { id: 2, name: "Legislação Trabalhista & CLT" },
  { id: 3, name: "Direitos do Aprendiz" },
  { id: 4, name: "Ética e Postura" },
  { id: 5, name: "Casos Complexos & Decisões" },
];

export function ScoreBoard({
  name,
  avatar,
  profile,
  score,
  lives,
  timeRemaining,
  phaseProgress,
  soundEnabled,
  onToggleSound,
  onShowRanking,
}: ScoreBoardProps) {
  // Format seconds to HH:MM:SS
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [
      h.toString().padStart(2, "0"),
      m.toString().padStart(2, "0"),
      s.toString().padStart(2, "0"),
    ].join(":");
  };

  const currentPhaseName = PHASES_INFO.find((p) => p.id === phaseProgress)?.name || "Avaliação";

  return (
    <div id="scoreboard_wrapper" className="bg-[#0b0c16] border border-gray-800 p-4 md:p-5 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center shadow-lg">
      
      {/* Player Header Card */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        <span className="text-3xl bg-indigo-950/50 p-2.5 rounded-xl border border-indigo-500/20 select-none leading-none">
          {avatar}
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-black text-gray-100 flex items-center gap-1.5 truncate">
            {name}
          </h3>
          <p className="text-[10px] uppercase font-mono tracking-wider text-[#ff007f] font-bold truncate">
            {profile}
          </p>
        </div>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto shrink-0">
        
        {/* Phase progress */}
        <div className="bg-[#121424] border border-gray-800 rounded-xl p-2 flex items-center gap-2">
          <Milestone className="w-5 h-5 text-indigo-400 shrink-0" />
          <div>
            <span className="text-[9px] text-gray-400 block font-mono">Fase Atual</span>
            <span className="text-xs font-bold text-gray-200">
              {phaseProgress}/5: <span className="text-indigo-300 text-[10px] block truncate max-w-[120px]">{currentPhaseName}</span>
            </span>
          </div>
        </div>

        {/* XP Status bar */}
        <div className="bg-[#121424] border border-gray-800 rounded-xl p-2 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400 shrink-0" />
          <div>
            <span className="text-[9px] text-gray-400 block font-mono">Pontuação</span>
            <span className="text-sm font-black text-yellow-400 font-mono">
              {score} XP
            </span>
          </div>
        </div>

        {/* Lives / Integrity Hearts */}
        <div className="bg-[#121424] border border-gray-800 rounded-xl p-2 flex items-center gap-2">
          <Heart className={`w-5 h-5 ${lives > 0 ? "text-rose-500 fill-rose-500 animate-pulse" : "text-gray-600"} shrink-0`} />
          <div>
            <span className="text-[9px] text-gray-400 block font-mono">Vidas / Corações</span>
            <div className="flex gap-0.5 mt-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-[9px] ${
                    i < lives ? "text-rose-500 font-mono" : "text-gray-700 font-mono text-[8px]"
                  }`}
                >
                  {i < lives ? "❤️" : "🖤"}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Countdown timer */}
        <div className="bg-[#121424] border border-gray-800 rounded-xl p-2 flex items-center gap-2">
          <Clock className={`w-5 h-5 ${timeRemaining < 300 ? "text-rose-500 animate-ping" : "text-[#ff007f]"} shrink-0`} />
          <div>
            <span className="text-[9px] text-gray-400 block font-mono">Tempo Restante</span>
            <span className={`text-xs font-black font-mono block tracking-widest ${timeRemaining < 300 ? "text-rose-400" : "text-emerald-400"}`}>
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>

      </div>

      {/* Leaderboard & Utility Controls */}
      <div className="flex gap-2 w-full md:w-auto items-center justify-end">
        <button
          onClick={onShowRanking}
          className="px-3 py-2 cursor-pointer bg-indigo-950 hover:bg-indigo-900 border border-indigo-500/25 rounded-xl text-xs text-indigo-300 font-bold tracking-tight transition-all flex items-center gap-1.5"
        >
          <Award className="w-4 h-4 text-indigo-400" /> Leaderboard
        </button>

        <button
          onClick={() => {
            playSound.playClick();
            onToggleSound();
          }}
          className={`p-2 cursor-pointer border rounded-xl transition-all ${
            soundEnabled
              ? "bg-slate-900 border-gray-850 hover:bg-slate-800 text-gray-300 hover:text-white"
              : "bg-rose-950/20 border-rose-900/30 text-rose-400 hover:bg-rose-950/30"
          }`}
          title={soundEnabled ? "Mutar Efeitos" : "Habilitar Efeitos"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

    </div>
  );
}
