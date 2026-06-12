"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="bg-mesh" />
      <main className="relative z-10 min-h-dvh flex flex-col items-center justify-center p-6 gap-12">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-7xl sm:text-9xl font-black tracking-tighter text-glow">
            SLAMMY
          </h1>
          <p className="text-white/50 mt-3 text-lg tracking-wide">
            TIC-TAC-TOE WITH ATTITUDE
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
        >
          <Link
            href="/game?mode=local"
            className="glass flex-1 py-6 px-8 text-center hover:bg-white/10 transition-all 
              duration-200 group cursor-pointer no-underline"
          >
            <div className="text-2xl font-bold text-white group-hover:text-glow transition-all">
              2 PLAYER
            </div>
            <div className="text-white/40 text-sm mt-1">Pass &amp; Play</div>
          </Link>

          <Link
            href="/game?mode=ai"
            className="glass flex-1 py-6 px-8 text-center hover:bg-white/10 transition-all 
              duration-200 group cursor-pointer no-underline"
          >
            <div className="text-2xl font-bold text-white group-hover:text-glow transition-all">
              VS AI
            </div>
            <div className="text-white/40 text-sm mt-1">Unbeatable Machine</div>
          </Link>
        </motion.div>
      </main>
    </>
  );
}
