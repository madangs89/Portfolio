import { useRef, useCallback } from "react";

/**
 * Per-letter magnetic heading: letters lift, scale and tilt toward the
 * cursor the closer it gets, and ease back to rest on mouse-leave.
 * Transforms are written directly to each span's style (no React re-render)
 * so it stays smooth even with frequent mousemove events.
 */
export default function MagneticHeading({ text, className = "", radius = 140, strength = 22 }) {
  const containerRef = useRef(null);
  const letterRefs = useRef([]);

  const handleMouseMove = useCallback(
    (e) => {
      const container = containerRef.current;
      if (!container) return;
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      letterRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mouseX - cx, mouseY - cy);

        if (dist < radius) {
          const power = 1 - dist / radius;
          const lift = -strength * power;
          const scale = 1 + 0.22 * power;
          const skew = ((mouseX - cx) / radius) * 6 * power;
          el.style.transform = `translateY(${lift}px) scale(${scale}) skewX(${skew}deg)`;
          el.style.color = power > 0.55 ? "var(--color-yellow-deep)" : "";
        } else {
          el.style.transform = "";
          el.style.color = "";
        }
      });
    },
    [radius, strength]
  );

  const handleMouseLeave = useCallback(() => {
    letterRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = "";
      el.style.color = "";
    });
  }, []);

  letterRefs.current = [];

  return (
    <h1
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          ref={(el) => (letterRefs.current[i] = el)}
          className="inline-block transition-transform duration-300 ease-out [transition-property:transform,color] will-change-transform"
          style={{ transitionDuration: "320ms" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </h1>
  );
}
