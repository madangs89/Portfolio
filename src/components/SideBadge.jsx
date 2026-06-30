import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy } from "lucide-react";
import { profile, achievements } from "../data";

export default function SideBadge({ currentPage, navigateTo }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.div
        className="fixed right-0 top-1/2 z-40 -translate-y-1/2 hidden sm:flex flex-col cursor-pointer select-none"
        whileHover={{ x: -3 }}
        transition={{ duration: 0.2 }}
        onClick={() => setOpen(true)}
        title="Click to see achievements"
      >
        <div className="flex h-14 w-14 items-center justify-center bg-ink font-display text-paper text-sm">
          {profile.badgeTop}
        </div>
        <div className="relative flex h-44 w-14 items-center justify-center bg-ink overflow-hidden group">
          <span className="font-body text-[12px] tracking-[0.18em] text-paper/70 [writing-mode:vertical-rl] rotate-180 group-hover:text-yellow transition-colors duration-200">
            {profile.badgeBottom}
          </span>
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-yellow animate-pulse" />
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-ink/30 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 60 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-1/2 z-[75] -translate-y-1/2 w-[min(90vw,320px)] rounded-l-[20px] bg-ink text-paper shadow-[-8px_0_40px_rgba(17,17,17,0.3)] p-7"
            >
              <div className="flex items-center justify-between mb-7">
                <div className="flex items-center gap-2">
                  <Trophy size={15} className="text-yellow" />
                  <span className="font-mono text-[10px] tracking-[0.22em] text-paper/40">ACHIEVEMENTS</span>
                </div>
                <button onClick={() => setOpen(false)} className="text-paper/30 hover:text-yellow transition-colors">
                  <X size={13} />
                </button>
              </div>

              <div className="space-y-6">
                {achievements.map((a, i) => (
                  <motion.div
                    key={a.title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.07 + i * 0.08 }}
                    className="flex gap-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow text-ink font-display text-sm font-bold">
                      {a.place}
                    </span>
                    <div>
                      <p className="font-body text-sm font-semibold text-paper leading-snug">{a.title}</p>
                      <p className="font-body text-xs text-paper/45 mt-1">{a.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5 flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-[0.15em] text-paper/25">MADANA GS</p>
                {/* <button
                  onClick={() => { setOpen(false); navigateTo("works"); }}
                  className="font-body text-xs text-yellow hover:text-yellow-deep transition-colors"
                >
                  View projects →
                </button> */}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}