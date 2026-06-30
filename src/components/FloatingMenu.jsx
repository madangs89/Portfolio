import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const LINKS = [
  {
    label: "HOME",
    href: "#home",
    visible: (pathname) => pathname.startsWith("/project") || pathname === "/",
  },
  {
    label: "WORKS",
    href: "#works",
    visible: (pathname) => pathname === "/",
  },
  {
    label: "CONTACT",
    href: "#contact",
    visible: (pathname) => pathname === "/",
  },
];

const spring = { type: "spring", stiffness: 340, damping: 30, mass: 0.8 };

export default function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const go = (href) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 500);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="fixed bottom-7 left-1/2 z-[60] -translate-x-1/2">
        <motion.button
          onClick={() => setOpen((v) => !v)}
          layout
          transition={spring}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          className="flex items-center gap-3 rounded-full bg-yellow py-2.5 pl-6 pr-2.5 shadow-[0_8px_30px_rgba(17,17,17,0.16)] ring-1 ring-black/[0.06]"
        >
          <motion.span
            layout
            className="font-body text-[15px] font-medium text-ink"
          >
            {open ? "Close" : "Menu"}
          </motion.span>
          <motion.span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-yellow">
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={spring}
              className="flex items-center justify-center"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="x"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.18 }}
                    className="flex"
                  >
                    <X size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.18 }}
                    className="flex"
                  >
                    <MenuIcon size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.span>
          </motion.span>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.94 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 26,
                mass: 0.9,
              }}
              className="fixed bottom-24 left-1/2 z-[55] w-[min(90vw,420px)] -translate-x-1/2 rounded-[28px] bg-ink px-10 pt-10 pb-6 text-paper"
            >
              <nav className="flex flex-col items-center gap-7">
                {LINKS.map((l, i) => {
                  return (
                    <motion.button
                      key={l.label}
                      onClick={() => go(l.href)}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.1 + i * 0.07,
                        type: "spring",
                        stiffness: 300,
                        damping: 24,
                      }}
                      whileHover={{ x: 6 }}
                      hidden={!l.visible(location.pathname)}
                      className="font-display text-2xl tracking-wide text-paper/90 transition-colors hover:text-yellow"
                    >
                      {l.label}
                    </motion.button>
                  );
                })}
              </nav>
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-body text-sm text-paper/60">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-paper/70 transition-colors hover:text-yellow"
                >
                  <X size={15} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
