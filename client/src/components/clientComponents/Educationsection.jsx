import { useSelector } from "react-redux";
import { motion } from "motion/react";
import moment from "moment";
import { FiBookOpen, FiAward, FiClock } from "react-icons/fi";

// Formats an ISO date string into "MMM YYYY" (e.g. "Jul 2026")
const formatDate = (isoString) => {
  if (!isoString) return "";
  const parsed = moment(isoString);
  return parsed.isValid() ? parsed.format("MMM YYYY") : "";
};

const EducationSection = () => {
  const { educations = [] } = useSelector((state) => state.user);
  const educationList = Array.isArray(educations) ? educations : [];

  if (!educationList.length) {
    return (
      <section
        id="education"
        className="w-full bg-slate-950 py-20 text-slate-100 md:py-28"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-indigo-500" />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase">
              <FiBookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Academic Journey
            </span>
            <span className="h-px w-10 bg-indigo-500" />
          </div>

          <h2 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
            My Education
          </h2>

          <div className="mt-10 rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
            <FiBookOpen
              className="mx-auto mb-2.5 h-8 w-8 text-slate-600"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-300">
              No education added yet.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="education"
      className="relative w-full overflow-hidden bg-slate-950 py-20 text-slate-100 md:py-28"
    >
      {/* Subtle Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="mb-14 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-indigo-500" />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase">
              <FiBookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Academic Journey
            </span>
            <span className="h-px w-10 bg-indigo-500" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            My Education
          </h2>
        </motion.div>

        {/* Connected Timeline */}
        <div className="mx-auto max-w-5xl">
          {educationList.map((edu, index) => {
            const isLast = index === educationList.length - 1;
            const isActive = index % 2 === 0;
            const startLabel = formatDate(edu?.startDate);
            const endLabel = edu?.endDate ? formatDate(edu.endDate) : "Present";

            return (
              <motion.div
                key={edu?._id ?? index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.3) }}
                className="relative grid grid-cols-[auto_1fr] gap-x-5 md:grid-cols-[1fr_auto_1.4fr] md:gap-x-8"
              >
                {/* Left (Desktop): school + dates */}
                <div className="hidden pt-1 md:block md:text-right">
                  <h3 className="`wrap-break-word` text-lg font-semibold text-white md:text-xl">
                    {edu?.school}
                  </h3>
                  {(startLabel || edu?.endDate) && (
                    <p className="mt-1.5 inline-flex items-center justify-end gap-1.5 text-xs font-medium text-slate-400 sm:text-sm">
                      <FiClock
                        className="h-3.5 w-3.5 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span>
                        {startLabel || "N/A"} —{" "}
                        <span
                          className={!edu?.endDate ? "text-emerald-400" : ""}
                        >
                          {endLabel}
                        </span>
                      </span>
                    </p>
                  )}
                </div>

                {/* Middle: marker + connecting line */}
                <div className="flex flex-col items-center">
                  <span
                    className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                      isActive
                        ? "border-indigo-400/50 bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                        : "border-slate-700 bg-slate-900 text-slate-400"
                    }`}
                    aria-hidden="true"
                  >
                    <FiBookOpen className="h-3.5 w-3.5" />
                  </span>

                  {!isLast && (
                    <span
                      className="my-1.5 w-px flex-1 border-l-2 border-dotted border-slate-700/90"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Right: card with mobile school/date + degree */}
                <div className={`min-w-0 ${isLast ? "" : "pb-8 md:pb-10"}`}>
                  <div className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/25 backdrop-blur-md transition-colors hover:border-slate-700">
                    {/* Mobile school & dates */}
                    <div className="mb-3 border-b border-slate-800/80 pb-3 md:hidden">
                      <h3 className="`wrap-break-word` text-base font-semibold text-white">
                        {edu?.school}
                      </h3>
                      {(startLabel || edu?.endDate) && (
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                          <FiClock
                            className="h-3.5 w-3.5 text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>
                            {startLabel || "N/A"} —{" "}
                            <span
                              className={!edu?.endDate ? "text-emerald-400" : ""}
                            >
                              {endLabel}
                            </span>
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="inline-flex max-w-full items-start gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-sm font-semibold text-indigo-200">
                      <FiAward
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 `wrap-break-word`">{edu?.degree}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;