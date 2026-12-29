import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  FiUser,
  FiBriefcase,
  FiFolder,
  FiCode,
  FiBookOpen,
  FiSettings,
  FiMessageSquare,
  FiArrowUpRight,
  FiAlertTriangle,
  FiCheckCircle,
} from "react-icons/fi";

const ROUTE_MAP = {
  profile: "/admin/profile",
  experience: "/admin/experience",
  project: "/admin/projects",
  skills: "/admin/skills",
  education: "/admin/education",
  services: "/admin/service",
  reviews: "/admin/reviews",
};

const SECTION_META = [
  {
    key: "experiences",
    aliases: ["experience", "experienceList", "workExperience"],
    label: "Experience",
    tab: "experience",
    icon: FiBriefcase,
  },
  {
    key: "projects",
    aliases: ["project", "projectList"],
    label: "Projects",
    tab: "project",
    icon: FiFolder,
  },
  {
    key: "skills",
    aliases: ["skill", "skillList"],
    label: "Skills",
    tab: "skills",
    icon: FiCode,
  },
  {
    key: "educations",
    aliases: ["education", "educationList"],
    label: "Education",
    tab: "education",
    icon: FiBookOpen,
  },
  {
    key: "services",
    aliases: ["service", "serviceList"],
    label: "Services",
    tab: "services",
    icon: FiSettings,
  },
  {
    key: "reviews",
    aliases: ["review", "reviewList", "testimonials"],
    label: "Reviews",
    tab: "reviews",
    icon: FiMessageSquare,
  },
];

const getSliceListCount = (userState, meta) => {
  if (!userState) return 0;
  const candidateKeys = [meta.key, ...(meta.aliases || [])];

  for (const k of candidateKeys) {
    if (Array.isArray(userState[k])) return userState[k].length;
  }

  const nested = userState.userData;
  if (nested && typeof nested === "object") {
    for (const k of candidateKeys) {
      if (Array.isArray(nested[k])) return nested[k].length;
    }
  }

  return 0;
};

const Dashboard = ({ onNavigate }) => {
  const navigate = useNavigate();
  const userState = useSelector((state) => state.user || {});
  const { userData, loading } = userState;

  const counts = useMemo(
    () =>
      SECTION_META.reduce((acc, item) => {
        acc[item.key] = getSliceListCount(userState, item);
        return acc;
      }, {}),
    [userState]
  );

  const totalItems = useMemo(
    () => Object.values(counts).reduce((sum, n) => sum + n, 0),
    [counts]
  );

  const introValue = userData?.intro?.trim() || "";
  const hasPlaceholderIntro =
    !introValue || introValue.toLowerCase() === "hero";

  const checklist = [
    {
      label: "Display Name & Role",
      done: Boolean(userData?.name?.trim() && userData?.role?.trim()),
      tab: "profile",
    },
    {
      label: "Real Bio / Intro (not placeholder)",
      done: !hasPlaceholderIntro,
      tab: "profile",
    },
    {
      label: "At least 1 Project added",
      done: counts.projects > 0,
      tab: "project",
    },
    {
      label: "Skills & Experience populated",
      done: counts.skills > 0 && counts.experiences > 0,
      tab: "skills",
    },
  ];

  const completedCount = checklist.filter((c) => c.done).length;

  const handleGo = (tab) => {
    const target = ROUTE_MAP[tab] || "/admin";
    navigate(target);
    if (typeof onNavigate === "function") {
      onNavigate(tab);
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-indigo-400 uppercase">
            Overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage your portfolio sections, verify content health, and jump to edits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleGo("profile")}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none sm:self-auto"
        >
          <FiUser className="h-4 w-4" aria-hidden="true" />
          Edit Profile
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 md:flex-row md:items-center"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-600/20 text-lg font-semibold text-indigo-300">
            {(userData?.name || "P").charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              {userData?.name || "Portfolio Owner"}
            </h2>
            <p className="text-sm text-slate-400">
              {userData?.role || "Full Stack Developer"} •{" "}
              {loading ? "Syncing..." : `${totalItems} total entries`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 text-right">
            <span className="block text-[11px] text-slate-400 uppercase">
              Readiness
            </span>
            <span className="text-sm font-semibold text-indigo-400">
              {completedCount}/{checklist.length} ready
            </span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SECTION_META.map((item, idx) => {
          const Icon = item.icon;
          const count = counts[item.key] ?? 0;

          return (
            <motion.button
              key={item.key}
              type="button"
              onClick={() => handleGo(item.tab)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
              className="group flex cursor-pointer items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-left transition-all hover:border-indigo-500/50 hover:bg-slate-900 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 text-indigo-400 transition-colors group-hover:border-indigo-500/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-300">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-2xl font-semibold text-white">
                    {loading ? "—" : count}
                  </p>
                </div>
              </div>

              <FiArrowUpRight
                className="h-5 w-5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-400"
                aria-hidden="true"
              />
            </motion.button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
            Portfolio Checklist
          </h2>
          {hasPlaceholderIntro && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300">
              <FiAlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Intro needs update
            </span>
          )}
        </div>

        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {checklist.map((entry) => (
            <li key={entry.label}>
              <button
                type="button"
                onClick={() => handleGo(entry.tab)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-800/90 bg-slate-950/60 px-4 py-3 text-left text-sm transition-colors hover:border-slate-700"
              >
                <span className="flex items-center gap-2.5 text-slate-200">
                  {entry.done ? (
                    <FiCheckCircle
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <FiAlertTriangle
                      className="h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                  )}
                  {entry.label}
                </span>
                <span className="text-xs font-medium text-indigo-400">
                  {entry.done ? "Done" : "Fix"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;