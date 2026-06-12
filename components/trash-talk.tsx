"use client";

import { motion, AnimatePresence } from "framer-motion";

interface TrashTalkProps {
  message: string;
}

export function TrashTalk({ message }: TrashTalkProps) {
  return (
    <div className="w-full max-w-[min(90vw,500px)] mx-auto h-20 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 20, scale: 0.9, rotate: -1 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="text-center px-4"
        >
          <motion.p
            animate={{ x: [0, -2, 2, -1, 1, 0] }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-sm sm:text-base font-bold text-white/90 tracking-wide leading-tight"
          >
            {message}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
