"use client";

import { Cell } from "./cell";
import type { Board, WinLine } from "@/lib/game-logic";

interface BoardProps {
  board: Board;
  winLine: WinLine | null;
  onCellClick: (index: number) => void;
  disabled: boolean;
}

export function GameBoard({ board, winLine, onCellClick, disabled }: BoardProps) {
  return (
    <div className="glass p-4 sm:p-6 relative">
      <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-[min(80vw,400px)] mx-auto relative z-10">
        {board.map((value, i) => (
          <Cell
            key={i}
            value={value}
            index={i}
            onClick={() => onCellClick(i)}
            isWinning={winLine?.includes(i) ?? false}
            disabled={disabled}
          />
        ))}
      </div>
      {/* Grid lines overlay */}
      <div className="absolute inset-0 pointer-events-none p-4 sm:p-6">
        <div className="relative w-full h-full max-w-[min(80vw,400px)] mx-auto">
          {/* Vertical lines */}
          <div className="absolute left-1/3 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="absolute left-2/3 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          {/* Horizontal lines */}
          <div className="absolute top-1/3 left-2 right-2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute top-2/3 left-2 right-2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}
