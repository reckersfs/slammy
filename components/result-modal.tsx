"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Player } from "@/lib/game-logic";

interface ResultModalProps {
  winner: Player | "draw" | null;
  mode: "local" | "ai";
  onPlayAgain: () => void;
  onHome: () => void;
}

function getMessage(winner: Player | "draw", mode: "local" | "ai"): string {
  if (winner === "draw") return "DRAW";
  if (mode === "ai") {
    return winner === "X" ? "YOU WIN" : "AI WINS";
  }
  return `PLAYER ${winner === "X" ? "1" : "2"} WINS`;
}

export function ResultModal({ winner, mode, onPlayAgain, onHome }: ResultModalProps) {
  return (
    <AnimatePresence>
      {winner && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass p-8 sm:p-12 text-center relative z-10 max-w-sm w-full"
          >
            <motion.h2
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className={`text-4xl sm:text-5xl font-black mb-6 ${
                winner === "draw"
                  ? "text-white/80"
                  : winner === "X"
                    ? "text-[var(--color-x)] glow-x"
                    : "text-[var(--color-o)] glow-o"
              }`}
            >
              {getMessage(winner, mode)}
            </motion.h2>

            {/* Particle burst */}
            {winner !== "draw" && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-2 h-2 rounded-full ${
                      winner === "X" ? "bg-[var(--color-x)]" : "bg-[var(--color-o)]"
                    }`}
                    initial={{
                      x: "50%",
                      y: "50%",
                      opacity: 1,
                      scale: 1,
                    }}
                    animate={{
                      x: `${50 + (Math.random() - 0.5) * 100}%`,
                      y: `${50 + (Math.random() - 0.5) * 100}%`,
                      opacity: 0,
                      scale: 0,
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.3 + i * 0.05,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>
            )}

            <div className="flex flex-col gap-3">
              <button
                onClick={onPlayAgain}
                className="w-full py-3 px-6 rounded-xl bg-white/10 hover:bg-white/20 
                  transition-colors font-bold text-lg cursor-pointer"
              >
                PLAY AGAIN
              </button>
              <button
                onClick={onHome}
                className="w-full py-3 px-6 rounded-xl bg-white/5 hover:bg-white/10 
                  transition-colors text-white/60 hover:text-white cursor-pointer"
              >
                HOME
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
