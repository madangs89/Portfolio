import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";

function ProjectCard({ p, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col border-b border-line sm:border-r"
    >
      <div className="flex items-center justify-between px-7 pt-6 font-mono text-xs text-ink-soft">
        <span>{p.year}</span>
        <span className="opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <Link to={`/project/${p.slug}`} className="mx-7 mt-4 block">
        <div className="relative aspect-[4/3] overflow-hidden bg-line">
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[12%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />

          {/* hover overlay: title + view project */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/55 group-hover:opacity-100">
            <span className="translate-y-3 font-display text-2xl uppercase tracking-wide text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {p.name}
            </span>
            <span className="flex translate-y-3 items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink opacity-0 shadow-lg transition-all delay-[40ms] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              View project <ArrowUpRight size={15} />
            </span>
          </div>

          <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper">
            {p.icon}
          </span>
        </div>
      </Link>

      <Link
        to={`/project/${p.slug}`}
        className="flex items-center justify-between border-t border-line px-7 py-5"
      >
        <span className="font-display text-lg uppercase tracking-tight">{p.name}</span>
        <span className="hidden font-mono text-[11px] tracking-[0.12em] text-ink-soft sm:block">
          {p.meta}
        </span>
      </Link>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="works" className="relative grid-paper">
      <div className="rail mx-auto max-w-[1500px] px-[5%] py-28 sm:py-36">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center font-display text-[12vw] uppercase leading-[0.95] sm:text-[5vw] md:text-6xl"
        >
          Curated Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-xl text-center font-body text-base text-ink-soft"
        >
          A selection of systems across AI pipelines, backend architecture, and
          real-time platforms — each one engineered with intention.
        </motion.p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 border-x border-line sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
