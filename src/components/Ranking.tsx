/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { RankingEntry } from "../types";
import { Trophy, Users, Award, Shield, UserX, Calendar, Star, Check } from "lucide-react";
import { playSound } from "../utils/audio";

interface RankingProps {
  currentScore?: number;
  highlightPlayerName?: string;
  onClose?: () => void;
}

// Initial seed mock rankings to give the game a live target competitive feel
const INITIAL_SEED: RankingEntry[] = [
  { id: "seed-1", name: "Ana Luiza (Jovem Aprendiz)", avatar: "🐼", careerProfile: "Tecnologia & Dev", score: 4850, correctCount: 39, timeTaken: "38:45", date: "05/06/2026" },
  { id: "seed-2", name: "Carlos_Edu_CLT", avatar: "🦁", careerProfile: "Corporate & Gestão", score: 4500, correctCount: 37, timeTaken: "44:12", date: "05/06/2026" },
  { id: "seed-3", name: "Vitória_Estudiosa", avatar: "🐱", careerProfile: "Trilha Geral Multitask", score: 4100, correctCount: 34, timeTaken: "52:10", date: "04/06/2026" },
  { id: "seed-4", name: "Guga_CLT", avatar: "🦊", careerProfile: "Comércio, Artes & Vendas", score: 3800, correctCount: 31, timeTaken: "49:30", date: "04/06/2026" },
  { id: "seed-5", name: "Rafa_Estagiario", avatar: "🐧", careerProfile: "Tecnologia & Dev", score: 3200, correctCount: 26, timeTaken: "58:12", date: "03/06/2026" }
];

export function Ranking({ currentScore, highlightPlayerName, onClose }: RankingProps) {
  const [leaderboard, setLeaderboard] = useState<RankingEntry[]>([]);

  useEffect(() => {
    const rawData = localStorage.getItem("cidadania_game_leaderboard");
    if (!rawData) {
      localStorage.setItem("cidadania_game_leaderboard", JSON.stringify(INITIAL_SEED));
      setLeaderboard(INITIAL_SEED);
    } else {
      try {
        const parsed = JSON.parse(rawData) as RankingEntry[];
        // Sort by score desc, then by date/name
        const sorted = parsed.sort((a, b) => b.score - a.score);
        setLeaderboard(sorted);
      } catch (e) {
        setLeaderboard(INITIAL_SEED);
      }
    }
  }, []);

  const handleClearRanking = () => {
    if (window.confirm("Deseja realmente limpar as pontuações e reiniciar o ranking padrão?")) {
      playSound.playClick();
      localStorage.setItem("cidadania_game_leaderboard", JSON.stringify(INITIAL_SEED));
      setLeaderboard(INITIAL_SEED);
    }
  };

  return (
    <div id="leaderboard_root" className="bg-[#0b0d18] border-2 border-indigo-500/35 rounded-2xl p-6 shadow-[0_0_20px_rgba(99,102,241,0.1)]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 border-b border-gray-800 pb-4">
        <div>
          <h2 className="text-2xl font-black text-indigo-400 flex items-center gap-2 tracking-tight uppercase">
            <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" /> Leaderboard Local
          </h2>
          <p className="text-xs text-gray-400">Classificação dos melhores estudantes de Cidadania do Brasil.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleClearRanking}
            className="px-3 py-1.5 cursor-pointer bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 text-gray-400 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all"
          >
            Limpar Ranking
          </button>
          {onClose && (
            <button
              onClick={() => {
                playSound.playClick();
                onClose();
              }}
              className="px-4 py-1.5 cursor-pointer bg-indigo-500 hover:bg-indigo-400 text-black font-extrabold rounded-lg text-xs transition-all uppercase tracking-wider"
            >
              Fechar Painel
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
        {leaderboard.map((entry, index) => {
          const isTop3 = index < 3;
          const isPlayer = highlightPlayerName && entry.name.toLowerCase().startsWith(highlightPlayerName.toLowerCase());
          
          let cardBg = "bg-[#111324] border-gray-900";
          let indexGlow = "text-gray-500";
          let medalIcon = "";

          if (isPlayer) {
            cardBg = "bg-[#1f1638] border-2 border-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.2)]";
          }

          if (index === 0) {
            indexGlow = "text-yellow-400 font-bold bg-yellow-950/40 px-2 py-0.5 rounded";
            medalIcon = "👑";
          } else if (index === 1) {
            indexGlow = "text-indigo-300 font-bold bg-indigo-950/40 px-2 py-0.5 rounded";
            medalIcon = "🥈";
          } else if (index === 2) {
            indexGlow = "text-emerald-300 font-bold bg-emerald-950/40 px-2 py-0.5 rounded";
            medalIcon = "🥉";
          }

          return (
            <div
              key={entry.id || index}
              className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${cardBg}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`text-xs font-mono w-10 text-center shrink-0 ${indexGlow}`}>
                  #{index + 1} {medalIcon && <span className="ml-1 shrink-0">{medalIcon}</span>}
                </span>

                <span className="text-2xl select-none shrink-0 bg-gray-900/40 p-2 rounded-lg leading-none">{entry.avatar}</span>

                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-gray-100 truncate flex items-center gap-1.5">
                    {entry.name}{" "}
                    {isPlayer && (
                      <span className="text-[9px] bg-indigo-500 text-black font-bold uppercase py-0.5 px-1.5 rounded tracking-widest shrink-0 font-mono">
                        Você
                      </span>
                    )}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-indigo-400 bg-indigo-950/50 border border-indigo-900/30 font-semibold px-2 py-0.5 rounded-full font-sans max-w-[150px] truncate">
                      {entry.careerProfile}
                    </span>
                    <span className="text-[9px] text-gray-500 font-mono flex items-center gap-1">
                      <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                      {entry.correctCount}/40 quest.
                    </span>
                    <span className="text-[9px] text-gray-500 font-mono hidden sm:inline">
                      {entry.timeTaken} min
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-gray-400 text-[10px] font-mono block">Pontuação</span>
                <span className="text-sm font-black font-mono text-emerald-400">{entry.score} XP</span>
              </div>
            </div>
          );
        })}

        {leaderboard.length === 0 && (
          <div className="p-8 text-center bg-[#111324] border border-gray-900 rounded-xl">
            <UserX className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <span className="text-xs text-gray-400">Nenhum registro ainda. Finalize o jogo e registre seu score!</span>
          </div>
        )}
      </div>
    </div>
  );
}
