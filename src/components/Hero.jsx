import { motion } from "framer-motion";
import { profile, stats } from "../data";
import MagneticHeading from "./MagneticHeading";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden grid-paper"
    >
      <div className="rail mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-[5%]">
        {/* signature scribble */}
        <svg
          viewBox="0 0 1100 250"
          className="mx-auto mt-10 h-16 w-64 sm:mt-14"
        >
          <motion.path
            d="M5 232.011C10.5526 239.689 35.1972 245.877 106.412 204.939C195.43 153.767 451.305 9.67793 542.524 5.00003C508.22 34.6268 437.272 106.006 420.899 155.473C479.373 86.0837 577.609 36.1861 601.778 54.8977C613.288 63.8091 533.168 130.524 577.609 136.761C595.021 125.846 631.249 103.236 636.862 100.117C643.879 96.2191 632.964 135.981 664.929 129.744C696.895 123.507 719.505 100.117 727.301 100.117C735.098 100.117 728.861 121.948 742.115 122.727C765.617 124.11 793.795 100.117 799.716 102.785C815.487 109.89 814.903 124.191 835.245 122.727C846.624 117.822 873.77 108.428 891.326 110.1C913.27 112.19 903.865 120.201 924.416 120.201C944.967 120.201 959.945 112.538 969.35 113.235C978.755 113.932 982.586 126.819 1020.21 126.819C1057.82 126.819 1088.48 124.73 1096.49 126.819"
            fill="none"
            stroke="#E48F5B"
            strokeOpacity="0.8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          />
        </svg>

        {/* headline row with hairline crossbar */}
        <div className="relative mt-10 flex flex-col items-center sm:mt-16">
          <div className="absolute left-0 right-0 top-[46%] hidden h-px bg-line sm:block" />

          <div className="flex w-full items-center justify-between">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="relative z-10 hidden bg-paper pr-6 font-body text-lg text-ink-soft sm:block"
            >
              {profile.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="relative z-10 hidden bg-paper pl-6 font-body text-lg text-ink-soft sm:block"
            >
              {profile.location}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 -mt-10"
          >
            <MagneticHeading
              text={profile.name}
              className="cursor-default text-center font-display uppercase leading-[0.92] text-ink text-[16vw] sm:text-[8vw] md:text-[7.2rem]"
            />
          </motion.div>

          <div className="mt-6 flex flex-col items-center gap-1 font-body text-sm text-ink-soft sm:hidden">
            <span>{profile.role}</span>
            <span>{profile.location}</span>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mx-auto mt-10 max-w-xl text-center font-body text-base text-ink-soft sm:mt-14"
        >
          I design and build the systems behind the product — APIs, queues, and
          LLM pipelines that hold up in production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mx-auto mt-14 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden border border-line sm:mt-16 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 bg-paper px-4 py-6 text-center"
            >
              <span className="font-display text-2xl text-ink sm:text-3xl">
                {s.value}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-auto hidden flex-col items-center gap-2 self-center pb-28 pt-10 text-[11px] tracking-[0.25em] text-ink-soft sm:flex"
        >
          <span>SCROLL</span>
          <span className="h-8 w-px bg-line" />
        </motion.div>
      </div>
    </section>
  );
}
