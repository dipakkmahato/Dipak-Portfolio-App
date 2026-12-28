import { useSelector } from "react-redux";
import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { Link } from "react-scroll";

const HeroSection = () => {
  const { userData } = useSelector((state) => state.user || {});

  const fullName = userData?.name || "Portfolio Owner";
  const firstName = fullName.split(" ")[0];
  const title = userData?.title || "Full-Stack Developer";
  const isAvailable = Boolean(userData?.isAvailable);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 pt-28 pb-20 text-slate-100 sm:px-6 lg:px-8"
    >
      {/* Ambient Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/15 blur-3xl"
      />

      {/* 1. Top Badge */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mb-6 inline-flex items-center gap-2.5 rounded-full border border-indigo-500/30 bg-slate-900/80 px-4 py-1.5 text-xs font-medium text-indigo-300 shadow-lg shadow-black/20 backdrop-blur-md"
      >
        <HiSparkles
          className="h-3.5 w-3.5 text-indigo-400"
          aria-hidden="true"
        />
        <span>Hello!</span>
        {typeof userData?.isAvailable === "boolean" && (
          <>
            <span className="h-3 w-px bg-slate-700" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-1.5 ${
                isAvailable ? "text-emerald-300" : "text-slate-400"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isAvailable ? "bg-emerald-400" : "bg-slate-500"
                }`}
              />
              {isAvailable ? "Available for work" : "Currently unavailable"}
            </span>
          </>
        )}
      </motion.div>

      {/* 2. Main Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="relative z-10 max-w-4xl text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.08]">
          I&apos;m <span className="text-indigo-400">{firstName}</span>,
          <br />
          <span className="bg-linear-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent capitalize">
            {title.toLowerCase()}
          </span>
        </h1>
      </motion.div>

      {/* 3. Center Image & Floating Elements Container */}
      <div className="relative z-10 mt-14 flex w-full max-w-6xl flex-col items-center justify-center lg:mt-20 lg:flex-row">
        {/* LEFT FLOATING CARD (Intro / Highlight) */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mb-8 hidden w-64 flex-col rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-xl shadow-black/30 backdrop-blur-md lg:absolute lg:top-1/4 lg:left-0 lg:mb-0 lg:flex"
        >
          <FaQuoteLeft
            className="mb-3 h-5 w-5 text-indigo-400"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed font-medium text-slate-300">
            {userData?.intro ||
              "Crafting scalable interfaces and reliable full-stack experiences."}
          </p>
          <div className="mt-5 border-t border-slate-800/80 pt-4">
            <h3 className="text-2xl font-bold text-white">20+</h3>
            <p className="text-xs font-medium text-slate-400">Clients Served</p>
          </div>
        </motion.div>

        {/* CENTER PROFILE IMAGE */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18, type: "spring" }}
          className="relative flex items-end justify-center"
        >
          {/* Indigo Glow Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[8%] -z-10 h-300px w-75 rounded-full bg-indigo-600/25 blur-2xl sm:h-105 sm:w-420px"
          />

          {/* Profile Avatar */}
          <div className="relative z-10 aspect-square h-65 w-65 shrink-0 overflow-hidden rounded-full border-4 border-slate-800/90 bg-slate-900 shadow-2xl shadow-black/50 ring-4 ring-indigo-500/20 sm:h-90 sm:w-90 lg:h-100 lg:w-100">
            {userData?.profilePic ? (
              <img
                src={userData.profilePic}
                alt={fullName}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-indigo-400">
                {firstName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Overlapping Action Pill */}
          <motion.div
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute -bottom-6 z-30 flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
          >
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-90}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-200 hover:bg-indigo-500 sm:px-7 sm:py-3 sm:text-sm"
            >
              <span>Projects</span>
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-90}
              className="cursor-pointer whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-800 hover:text-white sm:px-7 sm:py-3 sm:text-sm"
            >
              Hire Me
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT FLOATING CARD (Stats) */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-14 hidden w-56 flex-col items-end rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 text-right shadow-xl shadow-black/30 backdrop-blur-md lg:absolute lg:top-1/3 lg:right-0 lg:mt-0 lg:flex"
        >
          <div className="mb-3 flex items-center gap-1 text-sm text-indigo-400">
            <FaStar aria-hidden="true" />
            <FaStar aria-hidden="true" />
            <FaStar aria-hidden="true" />
            <FaStar aria-hidden="true" />
            <FaStar aria-hidden="true" />
          </div>
          <h3 className="text-3xl font-bold text-white">1+ Years</h3>
          <p className="mt-1 border-b border-indigo-500/50 pb-1 text-sm font-medium text-slate-400">
            Experience
          </p>
        </motion.div>
      </div>

      {/* Mobile Compact Summary Strip */}
      <div className="mt-16 grid w-full max-w-md grid-cols-2 gap-3 lg:hidden">
        <div className="rounded-xl border border-slate-800/90 bg-slate-900/80 p-3.5 text-center">
          <p className="text-lg font-bold text-white">20+</p>
          <p className="text-xs text-slate-400">Clients Served</p>
        </div>
        <div className="rounded-xl border border-slate-800/90 bg-slate-900/80 p-3.5 text-center">
          <p className="text-lg font-bold text-white">1+ Years</p>
          <p className="text-xs text-slate-400">Experience</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;