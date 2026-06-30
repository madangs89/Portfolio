import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, Check, X } from "lucide-react";
import { projects } from "../data";
import cartoonMe from "../assets/cartoon-me.webp";
import { GithubIcon } from "../components/icons";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  const [modalMedia, setModalMedia] = useState(null); // { type: "image" | "video", src: string }

  if (!project) return <Navigate to="/" replace />;

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const openModal = (type, src) => setModalMedia({ type, src });
  const closeModal = () => setModalMedia(null);

  return (
    <article>
      {/* yellow intro band */}
      <section className="relative overflow-hidden bg-yellow dot-paper pb-36 pt-28 sm:pb-44">
        <div className="rail mx-auto max-w-[1500px] px-[5%]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body text-sm text-ink/70 transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} />
          </Link>

          {/* brush scribble like the reference */}
          <svg
            viewBox="0 0 700 240"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[90%] max-w-3xl -translate-x-1/2 -translate-y-1/2 opacity-90"
          >
            <motion.path
              d="M40 170 C 130 30, 220 30, 260 150 C 290 230, 320 70, 380 60 C 430 52, 450 180, 520 150 C 580 124, 600 40, 660 50"
              fill="none"
              stroke="#fcfbfc"
              strokeWidth="22"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: "easeInOut", delay: 0.1 }}
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-14"
          >
            {project.techStack.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full bg-ink px-5 py-2.5 font-body text-sm text-paper"
              >
                {t}
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 mt-10 text-center font-display uppercase leading-[0.95] text-ink text-[14vw] sm:text-[6vw] md:text-7xl"
          >
            {project.name}
          </motion.h1>
        </div>

        {/* avatar bleeding down into the next section */}
        <div className="absolute bottom-[-110px] left-1/2 z-20 -translate-x-1/2 sm:bottom-[-150px]">
          <img
            src={cartoonMe}
            alt="Madana GS"
            className="h-[230px] w-auto object-contain drop-shadow-[0_20px_30px_rgba(17,17,17,0.25)] sm:h-[320px]"
          />
        </div>
      </section>

      {/* content band */}
      <section className="relative border-t border-line bg-paper pt-32 sm:pt-44">
        <div className="rail mx-auto max-w-[1500px] px-[5%] pb-28">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center font-display text-[9vw] uppercase leading-[1.05] sm:text-[3.4vw] md:text-5xl"
          >
            <span className="text-ink">
              {project.highlights.length} core systems
            </span>
            <span className="text-ink-soft"> power this build — </span>
            <span className="text-ink-soft">{project.longDescription}</span>
          </motion.h2>

          <div className="mt-16 mb-6 grid grid-cols-1 gap-14 sm:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs tracking-[0.2em] text-ink-soft">
                WHAT WAS BUILT
              </span>
              <ul className="mt-5 flex flex-col gap-5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line">
                      <Check size={12} />
                    </span>
                    <span className="font-body text-[15px] leading-relaxed text-ink-soft">
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              {project.honor && (
                <div className="mt-8 rounded-2xl border border-line p-5">
                  <span className="font-mono text-xs tracking-[0.15em] text-ink-soft">
                    ★ HONOR
                  </span>
                  <p className="mt-2 font-body text-sm text-ink">
                    {project.honor}
                  </p>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="font-mono text-xs tracking-[0.2em] text-ink-soft">
                STACK
              </span>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3.5 py-1.5 font-body text-[13px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  className="flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-body text-sm text-paper transition-opacity hover:opacity-85"
                >
                  <GithubIcon /> Source
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm text-ink transition-colors hover:border-ink"
                  >
                    Live demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {project.video && project.video.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2"
            >
              {project.video.map((src) => (
                <div
                  key={src}
                  className="aspect-[4/3] overflow-hidden border border-line cursor-pointer"
                  onClick={() => openModal("video", src)}
                >
                  <video
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  >
                    <source src={src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            {project.gallery.map((src) => (
              <div
                key={src}
                className="aspect-[4/3] overflow-hidden border border-line cursor-pointer"
                onClick={() => openModal("image", src)}
              >
                <img
                  src={src}
                  alt={`${project.name} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </motion.div>

          <div className="mt-20 grid grid-cols-1 gap-px border border-line sm:grid-cols-2">
            <Link
              to={`/project/${prev.slug}`}
              className="group flex flex-col gap-1 px-7 py-8 transition-colors hover:bg-line/30"
            >
              <span className="font-mono text-[11px] tracking-[0.15em] text-ink-soft">
                PREV
              </span>
              <span className="flex items-center gap-2 font-display text-xl uppercase">
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1"
                />
                {prev.name}
              </span>
            </Link>
            <Link
              to={`/project/${next.slug}`}
              className="group flex flex-col items-end gap-1 px-7 py-8 text-right transition-colors hover:bg-line/30"
            >
              <span className="font-mono text-[11px] tracking-[0.15em] text-ink-soft">
                NEXT
              </span>
              <span className="flex items-center gap-2 font-display text-xl uppercase">
                {next.name}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* lightbox modal */}
      <AnimatePresence>
        {modalMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 px-4 py-8 sm:px-10"
            onClick={closeModal}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:bg-paper/10 sm:right-8 sm:top-8"
            >
              <X size={18} />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative flex max-h-[90vh] w-full max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {modalMedia.type === "image" ? (
                <img
                  src={modalMedia.src}
                  alt={`${project.name} screenshot full view`}
                  className="max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
                />
              ) : (
                <video
                  src={modalMedia.src}
                  className="max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
                  controls
                  autoPlay
                  playsInline
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
