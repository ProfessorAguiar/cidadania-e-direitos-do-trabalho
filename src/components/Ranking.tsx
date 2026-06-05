/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { RankingEntry } from "../types";
import { Trophy, Users, Award, Shield, UserX, Calendar, Star, Check, FileSpreadsheet, Download, BarChart2, Trash2 } from "lucide-react";
import { playSound } from "../utils/audio";

interface RankingProps {
  currentScore?: number;
  highlightPlayerName?: string;
  onClose?: () => void;
}

// Initial seed mock rankings to give the game a live target competitive feel
const INITIAL_SEED: RankingEntry[] = [
  { id: "seed-1", name: "Ana Luiza (Jovem Aprendiz)", avatar: "🐼", careerProfile: "Tecnologia & Dev", score: 4850, correctCount: 39, timeTaken: "38:45", timeTakenSeconds: 2325, maxStreak: 12, date: "05/06/2026" },
  { id: "seed-2", name: "Carlos_Edu_CLT", avatar: "🦁", careerProfile: "Corporate & Gestão", score: 4500, correctCount: 37, timeTaken: "44:12", timeTakenSeconds: 2652, maxStreak: 10, date: "05/06/2026" },
  { id: "seed-3", name: "Vitória_Estudiosa", avatar: "🐱", careerProfile: "Trilha Geral Multitask", score: 4100, correctCount: 34, timeTaken: "52:10", timeTakenSeconds: 3130, maxStreak: 8, date: "04/06/2026" },
  { id: "seed-4", name: "Guga_CLT", avatar: "🦊", careerProfile: "Comércio, Artes & Vendas", score: 3800, correctCount: 31, timeTaken: "49:30", timeTakenSeconds: 2970, maxStreak: 6, date: "04/06/2026" },
  { id: "seed-5", name: "Rafa_Estagiario", avatar: "🐧", careerProfile: "Tecnologia & Dev", score: 3200, correctCount: 26, timeTaken: "58:12", timeTakenSeconds: 3492, maxStreak: 5, date: "03/06/2026" }
];

export function Ranking({ currentScore, highlightPlayerName, onClose }: RankingProps) {
  const [leaderboard, setLeaderboard] = useState<RankingEntry[]>([]);
  const [activeTab, setActiveTab] = useState<"ranking" | "teacher">("ranking");

  useEffect(() => {
    loadRankingData();
  }, []);

  const loadRankingData = () => {
    const rawData = localStorage.getItem("cidadania_game_leaderboard");
    if (!rawData) {
      localStorage.setItem("cidadania_game_leaderboard", JSON.stringify(INITIAL_SEED));
      setLeaderboard(INITIAL_SEED);
    } else {
      try {
        const parsed = JSON.parse(rawData) as RankingEntry[];
        
        // De-duplicate records: group by student name (lowercase trim) and keep ONLY their highest score!
        const map = new Map<string, RankingEntry>();
        parsed.forEach((entry) => {
          const key = entry.name.trim().toLowerCase();
          const existing = map.get(key);
          if (!existing || entry.score > existing.score) {
            map.set(key, entry);
          }
        });
        const deDuplicated = Array.from(map.values());

        // STRICT SORTING ALGORITHM:
        // 1. Highest Score desc
        // 2. Tiebreaker: Shortest Time taken (timeTakenSeconds) asc
        // 3. Tiebreaker: Highest maxStreak desc
        const sorted = deDuplicated.sort((a, b) => {
          if (b.score !== a.score) {
            return b.score - a.score;
          }
          const timeA = a.timeTakenSeconds || 99999;
          const timeB = b.timeTakenSeconds || 99999;
          if (timeA !== timeB) {
            return timeA - timeB; // Lower time wins
          }
          const streakA = a.maxStreak || 0;
          const streakB = b.maxStreak || 0;
          return streakB - streakA; // Higher streak wins
        });
        
        setLeaderboard(sorted);
      } catch (e) {
        setLeaderboard(INITIAL_SEED);
      }
    }
  };

  const handleClearRanking = () => {
    if (window.confirm("Deseja realmente limpar as pontuações e reiniciar o ranking padrão com os dados letivos simulados?")) {
      playSound.playClick();
      localStorage.setItem("cidadania_game_leaderboard", JSON.stringify(INITIAL_SEED));
      setLeaderboard(INITIAL_SEED);
    }
  };

  // CSV EXPORT FOR EXCEL
  const exportToCSV = () => {
    playSound.playClick();
    // Headers in Portuguese for smooth Excel integration
    const headers = ["Classificacao", "Nome do Aluno", "Avatar", "Trilha / Perfil", "Pontuacao XP", "Acertos (de 40)", "Tempo Gasto", "Data de Conclusao", "Maior Streak"];
    
    const rows = leaderboard.map((entry, idx) => [
      `${idx + 1}`,
      `"${entry.name.replace(/"/g, '""')}"`,
      entry.avatar,
      `"${entry.careerProfile}"`,
      `${entry.score}`,
      `${entry.correctCount}`,
      `"${entry.timeTaken}"`,
      `"${entry.date}"`,
      `${entry.maxStreak || entry.correctCount}`
    ]);

    // Use delimiter ; for Latin/BR Excel default compatibility
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(";"), ...rows.map(e => e.join(";"))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Ranking_Alunos_Cultura_Cidada_${new Date().toLocaleDateString("pt-BR")}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // JSON EXPORT 
  const exportToJSON = () => {
    playSound.playClick();
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(leaderboard, null, 2))}`;
    const link = document.createElement("a");
    link.setAttribute("href", jsonString);
    link.setAttribute("download", `Ranking_Alunos_Cultura_Cidada_${new Date().toLocaleDateString("pt-BR")}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Class metrics calculations for Teacher Panel
  const totalStudents = leaderboard.length;
  const averageScore = totalStudents > 0 
    ? Math.round(leaderboard.reduce((acc, current) => acc + current.score, 0) / totalStudents)
    : 0;
  const maxStreakAchieved = totalStudents > 0
    ? Math.max(...leaderboard.map(e => e.maxStreak || 4))
    : 0;
  
  const formatSecondsToMinSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const avgTimeTakenSec = totalStudents > 0
    ? Math.round(leaderboard.reduce((acc, current) => acc + (current.timeTakenSeconds || 2400), 0) / totalStudents)
    : 0;

  return (
    <div id="leaderboard_root" className="bg-white dark:bg-[#0b0d18] border-2 border-indigo-500/35 rounded-3xl p-5 md:p-6 shadow-[0_0_30px_rgba(99,102,241,0.15)] text-slate-800 dark:text-gray-100 transition-colors">
      
      {/* HEADER ROW */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 border-b border-slate-200 dark:border-gray-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-indigo-600 dark:text-indigo-400 flex items-center gap-2 tracking-tight uppercase">
            <Trophy className="w-5 md:w-6 h-5 md:h-6 text-yellow-500 dark:text-yellow-400 animate-pulse shrink-0" /> Painel de Desempenho
          </h2>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Gestão pedagógica de cidadania e resultados avaliativos.</p>
        </div>

        <div className="flex gap-2 shrink-0 self-end sm:self-auto">
          {onClose && (
            <button
              onClick={() => {
                playSound.playClick();
                onClose();
              }}
              className="px-3.5 py-1.5 cursor-pointer bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-lg text-xs transition-transform transform active:scale-95 uppercase tracking-wider"
            >
              Fechar
            </button>
          )}
        </div>
      </div>

      {/* TABS SELECTOR */}
      <div className="flex border-b border-slate-100 dark:border-slate-800/40 mb-4 text-xs font-mono">
        <button
          onClick={() => { playSound.playClick(); setActiveTab("ranking"); }}
          className={`px-4 py-2 font-bold uppercase border-b-2 transition-all ${
            activeTab === "ranking"
              ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
              : "border-transparent text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-gray-300"
          }`}
        >
          🏆 Ranking de Alunos
        </button>
        <button
          onClick={() => { playSound.playClick(); setActiveTab("teacher"); }}
          className={`px-4 py-2 font-bold uppercase border-b-2 transition-all flex items-center gap-1.5 ${
            activeTab === "teacher"
              ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
              : "border-transparent text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-gray-300"
          }`}
        >
          📊 Painel do Instrutor
        </button>
      </div>

      {/* TAB CONTENT: RANKING TAB */}
      {activeTab === "ranking" && (
        <div className="space-y-2">
          
          {/* TIEBREAKERS WARNING INDICATOR */}
          <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-gray-800 rounded-xl p-2.5 text-[10px] text-slate-600 dark:text-gray-400 flex items-center gap-1.5">
            <span className="text-emerald-500">ℹ️</span>
            <span>
              Ordenação unificada ativa: desempate automático por <strong>Pontuação</strong> &rarr; <strong>Menor Tempo</strong> &rarr; <strong>Maior Combo de Acertos</strong>.
            </span>
          </div>

          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
            {leaderboard.map((entry, index) => {
              const isPlayer = highlightPlayerName && entry.name.trim().toLowerCase().startsWith(highlightPlayerName.trim().toLowerCase());
              
              let cardBg = "bg-slate-50 dark:bg-[#111324] border-slate-200 dark:border-gray-900";
              let indexGlow = "text-slate-400 dark:text-gray-500";
              let medalIcon = "";

              if (isPlayer) {
                cardBg = "bg-indigo-50 dark:bg-[#1f1638] border-2 border-indigo-400 dark:border-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.15)]";
              }

              if (index === 0) {
                indexGlow = "text-yellow-600 dark:text-yellow-400 font-bold bg-yellow-100 dark:bg-yellow-950/40 px-2.5 py-0.5 rounded-lg";
                medalIcon = "👑";
              } else if (index === 1) {
                indexGlow = "text-indigo-650 dark:text-indigo-300 font-bold bg-indigo-100 dark:bg-indigo-950/40 px-2.5 py-0.5 rounded-lg";
                medalIcon = "🥈";
              } else if (index === 2) {
                indexGlow = "text-emerald-650 dark:text-emerald-300 font-bold bg-emerald-100 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-lg";
                medalIcon = "🥉";
              }

              return (
                <div
                  key={entry.id || `${entry.name}-${index}`}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${cardBg}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`text-[10px] sm:text-xs font-mono w-10 text-center shrink-0 flex items-center justify-center gap-0.5 ${indexGlow}`}>
                      #{index + 1} {medalIcon && <span className="shrink-0">{medalIcon}</span>}
                    </span>

                    <span className="text-xl sm:text-2.5xl select-none shrink-0 bg-slate-200/50 dark:bg-gray-900/40 p-1.5 rounded-lg leading-none">{entry.avatar}</span>

                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-850 dark:text-gray-100 truncate flex items-center gap-1">
                        {entry.name}{" "}
                        {isPlayer && (
                          <span className="text-[8px] bg-indigo-600 text-white font-bold uppercase py-0.5 px-1.5 rounded tracking-wider shrink-0 font-mono">
                            Você
                          </span>
                        )}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        <span className="text-[9px] text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/50 border border-indigo-200/40 dark:border-indigo-900/30 font-semibold px-2 py-0.5 rounded-full font-sans">
                          {entry.careerProfile}
                        </span>
                        <span className="text-[9px] text-slate-500 dark:text-gray-500 font-mono flex items-center gap-0.5">
                          <Check className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                          {entry.correctCount}/40 acertos
                        </span>
                        <span className="text-[9px] text-slate-500 dark:text-gray-500 font-mono">
                          ⏱️ {entry.timeTaken} min
                        </span>
                        {entry.maxStreak && (
                          <span className="text-[9px] text-amber-600 dark:text-amber-400 font-mono block">
                            🔥 Max: {entry.maxStreak}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-slate-400 dark:text-gray-500 text-[8px] font-mono block">Escore Final</span>
                    <span className="text-xs sm:text-sm font-black font-mono text-emerald-600 dark:text-emerald-400">{entry.score} XP</span>
                  </div>
                </div>
              );
            })}

            {leaderboard.length === 0 && (
              <div className="p-8 text-center bg-slate-50 dark:bg-[#111324] border border-slate-200 dark:border-gray-900 rounded-xl">
                <UserX className="w-8 h-8 text-slate-300 dark:text-gray-600 mx-auto mb-2" />
                <span className="text-xs text-slate-400 dark:text-gray-400">Nenhum registro ainda. Finalize o jogo para inaugurar o ranking!</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: TEACHER HUB / ADMINISTRATOR */}
      {activeTab === "teacher" && (
        <div className="space-y-4">
          
          {/* STATS TILES GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 dark:bg-[#111324] border border-slate-200 dark:border-gray-900 p-3 rounded-xl">
              <span className="text-[9px] text-slate-500 dark:text-gray-500 block uppercase font-mono font-bold">Total Alunos</span>
              <span className="text-lg md:text-2xl font-black text-indigo-650 dark:text-indigo-400 block mt-1">{totalStudents}</span>
            </div>

            <div className="bg-slate-50 dark:bg-[#111324] border border-slate-200 dark:border-gray-900 p-3 rounded-xl">
              <span className="text-[9px] text-slate-500 dark:text-gray-500 block uppercase font-mono font-bold">Média da Turma</span>
              <span className="text-lg md:text-2xl font-black text-emerald-600 dark:text-emerald-400 block mt-1">{averageScore} XP</span>
            </div>

            <div className="bg-slate-50 dark:bg-[#111324] border border-slate-200 dark:border-gray-900 p-3 rounded-xl">
              <span className="text-[9px] text-slate-500 dark:text-gray-500 block uppercase font-mono font-bold">Tempo Médio</span>
              <span className="text-lg md:text-2xl font-black text-cyan-600 dark:text-cyan-400 block mt-1">{formatSecondsToMinSec(avgTimeTakenSec)} min</span>
            </div>

            <div className="bg-slate-50 dark:bg-[#111324] border border-slate-200 dark:border-gray-900 p-3 rounded-xl">
              <span className="text-[9px] text-slate-500 dark:text-gray-500 block uppercase font-mono font-bold">Recorde de Combo</span>
              <span className="text-lg md:text-2xl font-black text-amber-600 dark:text-amber-400 block mt-1">{maxStreakAchieved} acertos</span>
            </div>
          </div>

          {/* EDUCATIONAL METRICS BRIEF */}
          <div className="bg-slate-50 dark:bg-[#121424] border border-slate-200 dark:border-gray-800 rounded-xl p-4 space-y-2 text-xs">
            <p className="font-bold flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
              <BarChart2 className="w-4 h-4" /> Diretrizes de Avaliação de Cidadania
            </p>
            <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
              O tempo da atividade é dimensionado para até <strong>1 hora e 30 minutos</strong> de atenção de jovens de 14 a 24 anos. Alunos mais precisos recebem maior pontuação integral. O painel compila desvios éticos e acertos práticos para fornecer ao professor um panorama de compreensão geral da turma sobre a CLT, segurança e a Constituição de 1988.
            </p>
          </div>

          {/* SYSTEM MANAGEMENT & DATA EXPORTS ACTIONS */}
          <div className="border-t border-slate-200 dark:border-gray-800 pt-4 flex flex-col sm:flex-row gap-2 justify-between items-center">
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={exportToCSV}
                className="px-4 py-2 cursor-pointer bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-lg text-xs tracking-wider transition-transform transform active:scale-95 flex items-center gap-1.5 uppercase font-mono"
              >
                <FileSpreadsheet className="w-4 h-4" /> Exportar para Excel (.CSV)
              </button>
              <button
                onClick={exportToJSON}
                className="px-4 py-2 cursor-pointer bg-slate-700 hover:bg-slate-650 text-white font-extrabold rounded-lg text-xs tracking-wider transition-transform transform active:scale-95 flex items-center gap-1.1 uppercase font-mono"
              >
                <Download className="w-4 h-4 text-slate-300" /> Exportar JSON
              </button>
            </div>

            <button
              onClick={handleClearRanking}
              className="px-4 py-2 cursor-pointer bg-red-150 border border-red-300 text-red-650 dark:border-red-900/40 dark:bg-red-950/10 dark:text-red-400 hover:bg-red-200 font-extrabold rounded-lg text-xs tracking-wider transition-all flex items-center gap-1.5 uppercase"
            >
              <Trash2 className="w-3.5 h-3.5" /> Zerar Banco de Dados
            </button>

          </div>

        </div>
      )}

      {/* FOOTER METRICS INFO */}
      <footer className="mt-5 border-t border-slate-100 dark:border-slate-800/40 pt-3 text-center text-[10px] text-slate-400 dark:text-gray-500">
        Desenvolvido para Atividades Práticas e Consolidação de Aprendizagem de Jovens Aprendizes.
      </footer>

    </div>
  );
}
