import { useState, useEffect, useRef } from "react";
import { Link } from "react-scroll";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeColorPicker from "./ThemeColorPicker";

const Navbar = () => {
  const { userData } = useSelector((state) => state.user || {});
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Close mobile menu on scroll
  useEffect(() => {
    if (!isOpen) return;
    const handleScroll = () => setIsOpen(false);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // Close mobile menu on outside click + Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const leftLinks = [
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Experience", to: "experience" },
  ];

  const rightLinks = [
    { name: "Reviews", to: "reviews" },
    { name: "Projects", to: "projects" },
    { name: "Education", to: "education" },
  ];

  const firstInitial = userData?.name
    ? userData.name.charAt(0).toUpperCase()
    : "P";
  const firstName = userData?.name ? userData.name.split(" ")[0] : "Portfolio";

  const renderLink = (link, isMobile = false) => (
    <Link
      key={`${link.to}-${link.name}`}
      to={link.to}
      smooth={true}
      duration={500}
      spy={true}
      offset={-90}
      activeClass="text-(--accent-400) font-semibold"
      onClick={() => isMobile && setIsOpen(false)}
      className={
        isMobile
          ? "w-full cursor-pointer rounded-xl px-4 py-3 text-center text-sm font-medium text-slate-300 transition-all duration-150 hover:bg-slate-800/80 hover:text-white active:scale-[0.98]"
          : "group relative cursor-pointer py-1 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-none"
      }
    >
      {link.name}
      {!isMobile && (
        <span className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-(--accent-500) transition-transform duration-200 ease-out group-hover:scale-x-100" />
      )}
    </Link>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 pb-3 sm:px-6">
      {/* Floating Pill Nav */}
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        aria-label="Primary Navigation"
        className="pointer-events-auto relative flex w-full max-w-6xl items-center justify-between rounded-full border border-slate-800/90 bg-slate-900/85 px-5 py-3 text-slate-200 shadow-2xl shadow-black/40 backdrop-blur-xl md:px-8"
      >
        {/* Left Links (Desktop) */}
        <div className="hidden items-center justify-start gap-6 md:flex md:w-1/3 lg:gap-8">
          {leftLinks.map((link) => renderLink(link))}
        </div>

        {/* Center Brand Logo */}
        <div className="flex w-auto items-center justify-start md:w-1/3 md:justify-center">
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="group flex cursor-pointer items-center gap-2.5 focus-visible:outline-none"
          >
            <div
              style={{ boxShadow: "0 10px 25px -5px var(--accent-ring)" }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-(--accent-600) text-sm font-semibold text-white transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
            >
              {firstInitial}
            </div>
            <span className="truncate text-base font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-(--accent-400)">
              {firstName}
            </span>
          </Link>
        </div>

        {/* Right Links + Color Picker (Desktop) */}
        <div className="hidden items-center justify-end gap-5 md:flex md:w-1/3 lg:gap-7">
          {rightLinks.map((link) => renderLink(link))}
          <ThemeColorPicker />
        </div>

        {/* Mobile Color Picker + Hamburger Button */}
        <div className="flex items-center justify-end gap-2 md:hidden">
          <ThemeColorPicker />
          <motion.button
            ref={btnRef}
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-slate-950/70 text-slate-200 transition-colors hover:border-(--accent-500)/40 hover:text-(--accent-400) focus-visible:ring-2 focus-visible:ring-(--accent-ring) focus-visible:outline-none"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex"
              >
                {isOpen ? (
                  <FiX className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <FiMenu className="h-5 w-5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto absolute top-19 right-4 left-4 mx-auto flex max-w-6xl flex-col items-center gap-1 rounded-2xl border border-slate-800/90 bg-slate-900/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:right-6 sm:left-6 md:hidden"
          >
            {[...leftLinks, ...rightLinks].map((link) => renderLink(link, true))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;