import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "motion/react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiGithub,
  FiFolder,
  FiImage,
  FiX,
} from "react-icons/fi";

const STACK_KEYWORDS = [
  "MongoDB",
  "Express.js",
  "Express",
  "React.js",
  "React",
  "Node.js",
  "Node",
  "JWT",
  "REST",
  "Redux",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "GraphQL",
  "Stripe",
];

function extractTags(project) {
  const haystack = `${project?.title || ""} ${project?.description || ""}`;
  const found = [];
  STACK_KEYWORDS.forEach((kw) => {
    const isSubstring = found.some((f) => kw !== f && kw.includes(f));
    if (
      haystack.toLowerCase().includes(kw.toLowerCase()) &&
      !found.some((f) => f.toLowerCase() === kw.toLowerCase()) &&
      !isSubstring
    ) {
      found.push(kw);
    }
  });
  return found
    .filter(
      (kw, i) =>
        !found.some(
          (other, j) =>
            i !== j &&
            other.length > kw.length &&
            other.toLowerCase().includes(kw.toLowerCase()),
        ),
    )
    .slice(0, 5);
}

function getDomain(url) {
  if (!url) return "";
  try {
    const { hostname } = new URL(url);
    return hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ProjectImage({ src, alt, className }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-slate-950 text-slate-600`}
        aria-label={alt}
      >
        <FiImage className="h-10 w-10" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || "Project preview"}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

function BrowserChrome({ url }) {
  const domain = getDomain(url) || "preview";
  return (
    <div className="flex items-center gap-2 border-b border-slate-800/90 bg-slate-950/80 px-3.5 py-2.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
      </div>
      <div className="flex flex-1 items-center justify-center">
        <span className="max-w-[72%] truncate rounded-md border border-slate-800 bg-slate-900 px-3 py-0.5 font-mono text-[11px] tracking-tight text-slate-400">
          {domain}
        </span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const tags = useMemo(() => extractTags(project), [project]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && onOpen(project)
      }
      className="group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-lg shadow-black/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-700 hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <BrowserChrome url={project?.live} />

      <div className="relative h-48 overflow-hidden border-b border-slate-800/80 bg-slate-950">
        <ProjectImage
          src={project?.projectImage}
          alt={project?.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="truncate text-lg font-semibold tracking-tight text-white">
            {project?.title}
          </h3>
          <p className="mt-2 line-clamp-2 wrap-break-word text-sm leading-relaxed text-slate-400">
            {project?.description}
          </p>

          {tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-1 font-mono text-[10.5px] tracking-tight text-indigo-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 transition-colors group-hover:text-indigo-200">
            <span>View details</span>
            <FiArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>

          <div className="flex items-center gap-2.5">
            {project?.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Open GitHub repository"
                title="GitHub Repository"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/70 text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
              >
                <FiGithub className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project?.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Open live site"
                title="Live Demo"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-indigo-200"
              >
                <FiExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  const tags = useMemo(() => extractTags(project), [project]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-999 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project?.title || "Project details"}
    >
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800/90 bg-slate-900 text-slate-100 shadow-2xl shadow-black/60"
      >
        <div className="relative border-b border-slate-800/90 bg-slate-950">
          <ProjectImage
            src={project?.projectImage}
            alt={project?.title}
            className="h-64 w-full object-cover sm:h-80"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-700/80 bg-slate-950/90 text-slate-100 shadow-lg backdrop-blur-sm transition-colors hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="wrap-break-word text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {project?.title}
          </h2>

          {tags.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] tracking-tight text-indigo-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <p className="mt-5 whitespace-pre-line wrap-break-word text-sm leading-relaxed text-slate-300 sm:text-base">
            {project?.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800/80 pt-6">
            {project?.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500"
              >
                <span>Visit live site</span>
                <FiExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project?.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white"
              >
                <FiGithub className="h-4 w-4" aria-hidden="true" />
                <span>Source code</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export default function Projects() {
  const { projects } = useSelector((state) => state.user);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  const projectList = Array.isArray(projects) ? projects : [];
  const count = projectList.length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pt-32 pb-24 text-slate-100 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Link
          to="/"
          className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
        >
          <FiArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Back to home</span>
        </Link>

        <div className="mt-8 mb-14 border-b border-slate-800/90 pb-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-indigo-500" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-indigo-400 uppercase">
              <FiFolder className="h-3.5 w-3.5" aria-hidden="true" />
              Complete Archive · {count} {count === 1 ? "build" : "builds"}
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Projects.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Every product I&apos;ve shipped end to end — architecture,
            interface, and the details in between. Tap a card for the full
            story.
          </p>
        </div>

        {count > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectList.map((project, index) => (
              <ProjectCard
                key={project?._id || project?.title || index}
                project={project}
                index={index}
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 py-20 text-center">
            <p className="text-sm text-slate-400">No projects to show yet.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}