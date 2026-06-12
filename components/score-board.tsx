"use client";

import type { Player } from "@/lib/game-logic";

interface ScoreBoardProps {
  currentPlayer: Player;
  scores: { X: number; O: number };
  mode: "local" | "ai";
}

export function ScoreBoard({ currentPlayer, scores, mode }: ScoreBoardProps) {
  const xLabel = mode === "ai" ? "YOU" : "P1 (X)";
  const oLabel = mode === "ai" ? "AI" : "P2 (O)";

  return (
    <div className="flex items-center justify-between w-full max-w-[min(80vw,400px)] mx-auto gap-4">
      <div
        className={`glass px-4 py-2 flex-1 text-center transition-all duration-300 ${
          currentPlayer === "X" ? "ring-2 ring-[var(--color-x)] shadow-[0_0_20px_var(--color-x)]" : ""
        }`}
      >
        <div className="text-xs uppercase tracking-wider text-white/60">{xLabel}</div>
        <div className="text-2xl font-bold text-[var(--color-x)]">{scores.X}</div>
      </div>

      <div className="text-white/40 text-sm font-mono">VS</div>

      <div
        className={`glass px-4 py-2 flex-1 text-center transition-all duration-300 ${
          currentPlayer === "O" ? "ring-2 ring-[var(--color-o)] shadow-[0_0_20px_var(--color-o)]" : ""
        }`}
      >
        <div className="text-xs uppercase tracking-wider text-white/60">{oLabel}</div>
        <div className="text-2xl font-bold text-[var(--color-o)]">{scores.O}</div>
      </div>
    </div>
  );
}
