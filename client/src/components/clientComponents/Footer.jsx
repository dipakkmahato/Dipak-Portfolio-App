import { useState } from "react";
import { Link } from "react-scroll";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "motion/react";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiArrowUp,
  FiCompass,
  FiShare2,
  FiFileText,
} from "react-icons/fi";
import { CvModal } from "./AboutMe";

const PUBLIC_CV_PATH = "/cv-dipak singh.pdf";
const DEFAULT_CV_FILE_NAME = "cv-dipak singh.pdf";

const Footer = () => {
  const { userData } = useSelector((state) => state.user || {});
  const [cvOpen, setCvOpen] = useState(false);
  const [cvSession, setCvSession] = useState(0);

  const openCvModal = () => {
    setCvSession((n) => n + 1);
    setCvOpen(true);
  };

  const firstInitial = userData?.name
    ? userData.name.charAt(0).toUpperCase()
    : "P";
  const firstName = userData?.name ? userData.name.split(" ")[0] : "Portfolio";
  const year = new Date().getFullYear();

  const quickLinks = [
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Experience", to: "experience" },
    { name: "Education", to: "education" },
    { name: "Reviews", to: "reviews" },
    { name: "Projects", to: "projects" },
  ];

  const socials = [
    {
      key: "github",
      href: userData?.github,
      icon: FiGithub,
      label: "GitHub",
      hoverClass: "hover:bg-slate-800 hover:border-slate-600 hover:text-white",
    },
    {
      key: "linkedin",
      href: userData?.linkedin,
      icon: FiLinkedin,
      label: "LinkedIn",
      hoverClass: "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white",
    },
    {
      key: "twitter",
      href: userData?.twitter,
      icon: FiTwitter,
      label: "Twitter",
      hoverClass: "hover:bg-[#1DA1F2] hover:border-[#1DA1F2] hover:text-white",
    },
    {
      key: "instagram",
      href: userData?.instagram,
      icon: FiInstagram,
      label: "Instagram",
      hoverClass:
        "hover:border-pink-500/60 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white",
    },
  ].filter((s) => Boolean(s.href));

  return (
    <footer
      aria-label="Site Footer"
      className="relative w-full overflow-hidden border-t border-slate-800/90 bg-slate-950 pt-16 pb-8 text-slate-400"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-12"
        >
          {/* Brand Card */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-800/90 bg-slate-900/80 p-6 text-center shadow-lg shadow-black/20 backdrop-blur-md md:col-span-5 md:items-start md:text-left">
            <Link
              to="home"
              smooth={true}
              duration={500}
              className="group flex cursor-pointer items-center gap-3 focus-visible:outline-none"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-600 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition-transform duration-200 group-hover:scale-105">
                {firstInitial}
              </div>
              <div className="min-w-0">
                <span className="block truncate text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-indigo-400">
                  {userData?.name || firstName}
                </span>
                {userData?.title && (
                  <span className="block truncate text-xs font-medium text-indigo-400">
                    {userData.title}
                  </span>
                )}
              </div>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {userData?.intro ||
                "Building clean, reliable full-stack products — from first line of code to production."}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-lg shadow-black/20 backdrop-blur-md md:col-span-4 md:items-start">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-white uppercase">
              <FiCompass
                className="h-3.5 w-3.5 text-indigo-400"
                aria-hidden="true"
              />
              <span>Quick Links</span>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-center md:text-left">
              {quickLinks.map((link) => (
                <Link
                  key={`${link.to}-${link.name}`}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  offset={-90}
                  spy={true}
                  activeClass="text-indigo-400 font-semibold"
                  className="group relative cursor-pointer text-sm font-medium text-slate-400 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-none"
                >
                  {link.name}
                  <span className="pointer-events-none absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-indigo-500 transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-lg shadow-black/20 backdrop-blur-md md:col-span-3 md:items-start">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-white uppercase">
              <FiShare2
                className="h-3.5 w-3.5 text-indigo-400"
                aria-hidden="true"
              />
              <span>Connect</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
              {socials.map(({ key, href, icon: Icon, label, hoverClass }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950/70 text-slate-300 transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-indigo-500/40 focus:outline-none ${hoverClass}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}

              <button
                type="button"
                onClick={openCvModal}
                aria-label="View and download CV"
                title="View / Download CV"
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-3 text-xs font-semibold text-indigo-200 transition-all hover:scale-105 hover:bg-indigo-600 hover:text-white focus:ring-2 focus:ring-indigo-500/40 focus:outline-none"
              >
                <FiFileText className="h-4 w-4" aria-hidden="true" />
                <span>CV</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-slate-800/90 pt-6 sm:flex-row">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {year} {userData?.name || firstName}. All rights reserved.
          </p>

          <Link
            to="home"
            smooth={true}
            duration={500}
            aria-label="Back to top"
            title="Back to top"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white focus:ring-2 focus:ring-indigo-500/40 focus:outline-none"
          >
            <FiArrowUp className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {cvOpen && (
          <CvModal
            key={`${PUBLIC_CV_PATH}-${cvSession}`}
            open={cvOpen}
            onClose={() => setCvOpen(false)}
            cvSrc={PUBLIC_CV_PATH}
            fileName={DEFAULT_CV_FILE_NAME}
          />
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;