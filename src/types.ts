/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TargetAudience {
  Youth = "14-24"
}

export type QuestionType =
  | "multiple-choice"
  | "true-false"
  | "matching"
  | "sorting"
  | "problem-solving";

export interface Question {
  id: number;
  phaseId: number; // 1 to 5
  type: QuestionType;
  category: "Constituição" | "Direitos Sociais" | "Legislação Trabalhista" | "Jovem Aprendiz" | "Ética e Postura";
  title: string; // The text or scenario
  subtitle?: string; // Additional context
  scenario?: string; // Short dialogue or scenario text
  options?: string[]; // For multiple choice
  correctOptionIndex?: number; // Index for multiple choice
  correctValue?: boolean; // For true-false
  matchingPairs?: { left: string; right: string; matched?: boolean }[]; // For matching type
  sortingItems?: { text: string; category: string }[]; // For categorization sorting (e.g. "Direito" vs "Dever")
  sortingCategories?: string[]; // E.g., ["Direito do Trabalhador", "Dever do Trabalhador"]
  points: number;
  explanation: string;
}

export interface PlayerStats {
  name: string;
  avatar: string;
  careerProfile: string; // "Tecnologia" | "Administração" | "Saúde" | "Serviços" | "Geral"
  score: number;
  streak: number;
  maxStreak: number;
  lives: number;
  timeRemaining: number; // in seconds, starting from 1h 30m (5400 seconds)
  phaseProgress: number; // 1 to 5 representing active page/phase
  completedQuestions: number[]; // question IDs
  correctCount: number;
  incorrectCount: number;
}

export interface RankingEntry {
  id: string;
  name: string;
  avatar: string;
  careerProfile: string;
  score: number;
  correctCount: number;
  timeTaken: string; // e.g. "25:12"
  timeTakenSeconds?: number;
  maxStreak?: number;
  date: string;
}
