"use client";

import { AnimatePresence, motion } from "framer-motion";

type CopyToastProps = {
  message: string | null;
};

export function CopyToast({ message }: CopyToastProps) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          className="fixed bottom-6 left-1/2 z-[80] w-[min(92vw,420px)] -translate-x-1/2 rounded-full border border-white/15 bg-night/85 px-5 py-3 text-center text-sm text-mist shadow-glow backdrop-blur-xl"
          role="status"
          aria-live="polite"
        >
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
