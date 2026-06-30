import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./icons";
import cartoonMe from "../assets/cartoon-me.webp";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-yellow">
      <div className="pointer-events-none absolute inset-0 dot-paper" />

      {/* avatar bleeds up across the seam from the section above */}
      <div className="relative z-20 flex justify-center">
        <img
          src={cartoonMe}
          alt="Madana GS"
          className="-mt-[120px]  h-[200px]  w-auto object-contain drop-shadow-[0_18px_28px_rgba(17,17,17,0.22)] sm:-mt-[170px] sm:h-[300px]"
        />
      </div>

      {/* floating role pills */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 px-[5%] pt-6 sm:flex-nowrap sm:justify-between"
      >
        <span className="rounded-full bg-ink px-5 py-2.5 font-body text-sm text-paper sm:text-base">
          Backend Engineer
        </span>
        <span className="rounded-full bg-ink px-5 py-2.5 font-body text-sm text-paper sm:text-base">
          AI / LLM Engineer
        </span>
        <span className="rounded-full bg-ink px-5 py-2.5 font-body text-sm text-paper sm:text-base">
          Full-Stack Developer
        </span>
      </motion.div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center">
          <span className="font-display text-[22vw] leading-none text-ink/[0.07] whitespace-nowrap">
            {profile.name}
          </span>
        </div>

        <div className="rail relative mx-auto max-w-[1500px] px-[5%] pb-14 pt-16 sm:pt-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center font-body text-base text-ink/70"
          >
            Let's build something
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-center font-display text-[13vw] uppercase leading-[0.95] text-ink sm:text-[6vw] md:text-7xl"
          >
            Scalable and Smart
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-14 flex flex-col items-center justify-between gap-8 border-t border-ink/15 pt-8 sm:flex-row"
          >
            <a
              href={`mailto:${profile.email}`}
              className="font-body text-sm text-ink/70 transition-colors hover:text-ink"
            >
              Reach out — {profile.email}
            </a>

            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-yellow"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-yellow"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-yellow"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-6 font-mono text-[11px] tracking-[0.1em] text-ink/70 sm:flex-row">
            <span>
              BUILT WITH <span className="text-ink">REACT + TAILWIND</span>
            </span>
            <span>
              DESIGNED &amp; DEVELOPED BY <span className="text-ink">MADANA GS</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
