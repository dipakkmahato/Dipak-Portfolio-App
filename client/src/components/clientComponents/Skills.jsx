import {  useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "motion/react";
import { FiCpu } from "react-icons/fi";

function SkillIcon({ skillImage, skillName }) {
  const [errored, setErrored] = useState(false);

  if (skillImage && !errored) {
    return (
      <img
        key={skillImage}
        src={skillImage}
        alt={skillName || "Skill icon"}
        loading="lazy"
        decoding="async"
        onError={() => setErrored(true)}
        className="h-7 w-7 object-contain"
      />
    );
  }
  return (
    <span className="text-sm font-semibold text-indigo-300">
      {skillName?.charAt(0)?.toUpperCase() || "?"}
    </span>
  );
}

function SkillCard({ skill, index }) {
  const level = Math.max(0, Math.min(100, Number(skill?.skillLevel) || 0));

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 px-5 py-5 shadow-lg shadow-black/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:bg-slate-900 hover:shadow-xl hover:shadow-indigo-600/10"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 transition-colors duration-300 group-hover:border-indigo-400/40 group-hover:bg-indigo-500/20">
          <SkillIcon
            skillImage={skill?.skillImage}
            skillName={skill?.skillName}
          />
        </div>
        <h3 className="min-w-0 truncate text-[15px] font-semibold tracking-tight text-white">
          {skill?.skillName}
        </h3>
      </div>

      <div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="h-full rounded-full bg-linear-to-r from-indigo-600 to-indigo-400"
          />
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>Proficiency</span>
          <span className="font-semibold text-indigo-300">{level}%</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const { skills } = useSelector((state) => state.user || {});
  const skillList = Array.isArray(skills) ? skills : [];

  if (skillList.length === 0) return null;

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-slate-950 py-20 text-slate-100 sm:py-28"
    >
      {/* Subtle Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-indigo-500" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-indigo-400 uppercase">
              <FiCpu className="h-3.5 w-3.5" aria-hidden="true" />
              Toolbox
            </span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skills
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            The languages, frameworks, and tools I reach for to take a product
            from idea to production.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {skillList.map((skill, index) => (
            <SkillCard
              key={skill?._id || skill?.skillName || index}
              skill={skill}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}