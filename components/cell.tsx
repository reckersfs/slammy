"use client";

import { motion } from "framer-motion";
import type { Player } from "@/lib/game-logic";

interface CellProps {
  value: Player | null;
  index: number;
  onClick: () => void;
  isWinning: boolean;
  disabled: boolean;
}

function XMark() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full glow-x">
      <motion.line
        x1="20" y1="20" x2="80" y2="80"
        stroke="var(--color-x)"
        strokeWidth="10"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
      <motion.line
        x1="80" y1="20" x2="20" y2="80"
        stroke="var(--color-x)"
        strokeWidth="10"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
      />
    </svg>
  );
}

function OMark() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full glow-o">
      <motion.circle
        cx="50" cy="50" r="30"
        stroke="var(--color-o)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
    </svg>
  );
}

export function Cell({ value, onClick, isWinning, disabled }: CellProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || value !== null}
      className={`
        aspect-square flex items-center justify-center p-3 sm:p-4
        rounded-xl transition-colors duration-200
        ${!value && !disabled ? "hover:bg-white/5 cursor-pointer" : "cursor-default"}
        ${isWinning ? "bg-white/10" : ""}
      `}
      whileTap={!value && !disabled ? { scale: 0.92 } : undefined}
    >
      {value && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-full h-full"
        >
          {value === "X" ? <XMark /> : <OMark />}
        </motion.div>
      )}
    </motion.button>
  );
}
