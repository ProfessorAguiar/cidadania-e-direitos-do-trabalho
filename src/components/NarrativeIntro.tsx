/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { playSound } from "../utils/audio";
import { User, Shield, Briefcase, Play, Users, Award, BookOpen } from "lucide-react";

interface NarrativeIntroProps {
  onStart: (name: string, avatar: string, profile: string) => void;
}

const AVATARS = [
  { char: "🦊", name: "Zeca Coder" },
  { char: "🐱", name: "Mia Design" },
  { char: "🦁", name: "Léo Admin" },
  { char: "🐼", name: "Mari Dev" },
  { char: "🐨", name: "Kauã Sales" },
  { char: "🐧", name: "Rafa Tech" },
];

const CARREER_PROFILES = [
  { id: "Tecnologia", title: "Tecnologia & Dev", desc: "Sistemas, criação de códigos e inovação constante.", icon: "💻" },
  { id: "Administração", title: "Corporate & Gestão", desc: "Planilhas, controle administrativo e liderança de times.", icon: "📊" },
  { id: "Serviços", title: "Comércio, Artes & Vendas", desc: "Contato com clientes, marketing digital e negociações.", icon: "🎯" },
  { id: "Geral", title: "Trilha Geral Multitask", desc: "Para quem quer explorar de tudo no cotidiano profissional.", icon: "🚀" },
];

export function NarrativeIntro({ onStart }: NarrativeIntroProps) {
  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].char);
  const [selectedProfile, setSelectedProfile] = useState(CARREER_PROFILES[0].title);
  const [step, setStep] = useState(1); // Step 1: Narrative background, Step 2: Customization

  const handleNextStep = () => {
    playSound.playClick();
    setStep(2);
  };

  const handleStartGame = (e: React.FormEvent) => {
    e.preventDefault();
    playSound.playPowerup();
    const finalName = name.trim() || "Jovem Aprendiz";
    onStart(finalName, selectedAvatar, selectedProfile);
  };

  return (
    <div id="narrative_intro_container" className="max-w-2xl mx-auto bg-[#0a0c16] border-2 border-[#ff007f]/40 rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(255,0,127,0.15)]">
      {/* Banner de entrada cyber style */}
      <div className="relative h-44 bg-gradient-to-r from-purple-900 via-[#120a2e] to-pink-900 flex flex-col justify-end p-6 border-b border-gray-800">
        <div className="absolute top-4 right-4 bg-black/60 border border-[#ff007f]/40 rounded-full px-3 py-1 text-[10px] font-extrabold font-mono tracking-widest text-[#ff007f] uppercase animate-pulse">
          CONSTITUIÇÃO & CLT v2.0
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(255,0,127,0.5)]">
          Cidadania & <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-indigo-400">
            Direitos do Trabalho
          </span>
        </h1>
        <p className="text-xs text-gray-300 font-sans mt-1">Atividade Avaliativa Gamificada Especial para Jovens Aprendizes</p>
      </div>

      <div className="p-6 md:p-8">
        {step === 1 ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-[#ff007f] font-extrabold uppercase tracking-wider text-sm flex items-center gap-2">
                <Shield className="w-4 h-4" /> A Missão do Cidadão
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                Salve, <strong>Jovem Aprendiz</strong>! Seja muito bem-vindo ao teste de fogo da sua jornada profissional. No mercado de trabalho e na vida civil, quem conhece as regras joga melhor e protege seu amanhã.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Neste game educativo, você enfrentará um trajeto avaliativo de <strong>5 Fases (40 questões totais)</strong>. Você investigará os direitos da Constituição, regras da CLT, as leis de proteção do Aprendiz e as condutas éticas corporativas essenciais.
              </p>
            </div>

            {/* Bento cards format for rules */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#121424] border border-gray-800 rounded-xl p-3 text-center">
                <BookOpen className="w-6 h-6 text-indigo-400 mx-auto mb-1" />
                <h4 className="text-xs font-bold text-white mb-1">Questões Reais</h4>
                <p className="text-[10px] text-gray-400">Múltipla escolha, verdadeiro ou falso, associação e estudos de caso.</p>
              </div>
              <div className="bg-[#121424] border border-gray-800 rounded-xl p-3 text-center">
                <Award className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                <h4 className="text-xs font-bold text-white mb-1">XP & Minijogos</h4>
                <p className="text-[10px] text-gray-400">Entre as fases, jogue memória, velha ética ou tabuadas para recuperar vidas.</p>
              </div>
              <div className="bg-[#121424] border border-gray-800 rounded-xl p-3 text-center">
                <Users className="w-6 h-6 text-[#ff007f] mx-auto mb-1" />
                <h4 className="text-xs font-bold text-white mb-1">Ranking Local</h4>
                <p className="text-[10px] text-gray-400">Termine antes do cronômetro de 1h30 e dispute o topo do pódio!</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-900/60 flex justify-end">
              <button
                onClick={handleNextStep}
                className="px-6 py-3 cursor-pointer bg-gradient-to-r from-[#ff007f] to-purple-600 hover:from-[#ff1a8c] hover:to-purple-500 text-white font-extrabold rounded-xl transition-all shadow-[0_0_15px_rgba(255,0,127,0.4)] flex items-center gap-2 text-sm uppercase tracking-wider"
              >
                Configurar Avatar e Logar <Play className="w-4 h-4 fill-white" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleStartGame}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Input Name */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-400" /> Como podemos te chamar? (Seu Nome/Nickname)
              </label>
              <input
                type="text"
                placeholder="Ex: Pedro Henrique, Jovem_Ana"
                maxLength={25}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#111322] border-2 border-gray-800 focus:border-[#ff007f] text-white font-medium text-sm py-3 px-4 rounded-xl outline-none transition-all placeholder:text-gray-600 font-sans"
              />
            </div>

            {/* Avatars Grid */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">
                Escolha seu Avatar Cyber-Estudante
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar.name}
                    type="button"
                    onClick={() => {
                      playSound.playClick();
                      setSelectedAvatar(avatar.char);
                    }}
                    className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                      selectedAvatar === avatar.char
                        ? "bg-[#1d1238] border-[#ff007f] text-white shadow-[0_0_10px_rgba(255,0,127,0.3)] transform scale-105"
                        : "bg-[#111322] border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200"
                    }`}
                  >
                    <span className="text-3xl mb-1">{avatar.char}</span>
                    <span className="text-[9px] font-bold font-mono tracking-tighter uppercase whitespace-nowrap">{avatar.name.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Career Tracks */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-400" /> Qual sua Trilha de Capacitação?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CARREER_PROFILES.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => {
                      playSound.playClick();
                      setSelectedProfile(profile.title);
                    }}
                    className={`p-3.5 rounded-xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer ${
                      selectedProfile === profile.title
                        ? "bg-[#141235] border-[#ff007f] text-white shadow-[0_0_8px_rgba(255,0,127,0.15)]"
                        : "bg-[#111322] border-gray-800 text-gray-400 hover:border-gray-700"
                    }`}
                  >
                    <span className="text-2xl mt-1 select-none">{profile.icon}</span>
                    <div>
                      <h4 className="text-xs font-bold text-white">{profile.title}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">{profile.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-gray-900/60">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-indigo-500 via-purple-650 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-black font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.5)] text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                ACESSAR HUB DE FASES <Play className="w-4 h-4 fill-black text-black" />
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </div>
  );
}
