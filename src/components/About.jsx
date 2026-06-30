import { motion } from "framer-motion";
import { skillGroups, achievements, experience, education } from "../data";

function SkillMarquee() {
  const allSkills = skillGroups.flatMap((g) => g.items);
  const loop = [...allSkills, ...allSkills];

  return (
    <div className="relative mt-12 overflow-hidden border-y border-line py-4">
      <div className="absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent" />
      <motion.div
        className="flex w-max gap-8 font-mono text-sm text-ink-soft"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((s, i) => (
          <span key={`${s}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
            {s}
            <span className="text-line">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative border-t border-line">
      <div className="rail mx-auto max-w-[1500px] px-[5%] py-28 sm:py-36">
        <div className="grid grid-cols-1 gap-16 sm:grid-cols-[1fr_1.3fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-ink-soft">
              ABOUT
            </span>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[1.02] sm:text-5xl">
              Systems first, <br /> interfaces second.
            </h2>
            <p className="mt-6 max-w-md font-body text-base text-ink-soft">
              B.Tech CSE student building AI-powered systems, distributed
              architecture, and real-time applications — from RAG pipelines
              to async job queues. I care about what happens when the
              traffic spikes.
            </p>

            <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8">
              {achievements.map((a) => (
                <div key={a.title} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm">
                    {a.place}
                  </span>
                  <div>
                    <p className="font-body text-sm font-semibold text-ink">{a.title}</p>
                    <p className="font-body text-sm text-ink-soft">{a.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-ink-soft">
                  EXPERIENCE
                </span>
                <p className="mt-3 font-body text-sm font-semibold">{experience.role}</p>
                <p className="font-body text-sm text-ink-soft">{experience.org}</p>
                <p className="mt-1 font-mono text-xs text-ink-soft">{experience.period}</p>
              </div>
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-ink-soft">
                  EDUCATION
                </span>
                <p className="mt-3 font-body text-sm font-semibold">{education.school}</p>
                <p className="font-body text-sm text-ink-soft">{education.degree}</p>
                <p className="mt-1 font-mono text-xs text-ink-soft">
                  {education.cgpa} · {education.period}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="min-w-0"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-ink-soft">
              TOOLKIT
            </span>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {skillGroups.map((g, i) => (
                <motion.div
                  key={g.category}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl border border-line p-5 transition-colors hover:border-ink"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm uppercase tracking-wide text-ink">
                      {g.category}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-line text-xs text-ink-soft transition-colors group-hover:bg-ink group-hover:text-yellow">
                      {g.icon}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-line/60 px-3 py-1 font-body text-[12.5px] text-ink-soft"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <SkillMarquee />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
