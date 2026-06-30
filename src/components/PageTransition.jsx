import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

/**
 * A full-screen "curtain" sweep that plays on every route change.
 * This recreates the classic Barba.js page-wipe feel inside a React SPA
 * (Barba itself intercepts <a> navigation and swaps raw DOM containers,
 * which conflicts with React Router's virtual-DOM model — this gives the
 * same visual result without fighting React).
 */
export default function PageTransitionCurtain() {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] bg-ink"
      initial={{ y: "100%" }}
      animate={{ y: ["100%", "0%", "0%", "-100%"] }}
      transition={{ duration: 0.95, times: [0, 0.4, 0.58, 1], ease: [0.76, 0, 0.24, 1] }}
    />
  );
}
