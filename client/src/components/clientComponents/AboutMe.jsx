import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  FiUser,
  FiExternalLink,
  FiFileText,
  FiDownload,
  FiX,
  FiZoomIn,
  FiZoomOut,
  FiRotateCcw,
  FiMaximize2,
  FiMinimize2,
  FiCopy,
  FiCheck,
} from "react-icons/fi";

const PUBLIC_CV_PATH = "/cv-dipak singh.pdf";
const DEFAULT_CV_FILE_NAME = "cv-dipak singh.pdf";

// Builds a clean wa.me link from a raw phone/whatsapp number string.
const buildWhatsAppLink = (number) => {
  if (!number) return null;
  const digits = String(number).replace(/[^\d]/g, "");
  return digits ? `https://wa.me/${digits}` : null;
};

// Normalizes social URLs and avoids relative-path redirects to the site root.
const normalizeUrl = (url) => {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (
    /^(www\.)?(github|linkedin|instagram|facebook|twitter|x|youtube)\./i.test(
      trimmed,
    )
  ) {
    return `https://${trimmed}`;
  }
  return null;
};

const isPdfSource = (src = "") => /\.pdf($|[?#])/i.test(src);

const getSocialLinks = (userData) => [
  {
    href: normalizeUrl(userData?.github),
    icon: FaGithub,
    label: "GitHub",
    hoverBg: "hover:bg-slate-800 hover:border-slate-600",
  },
  {
    href: normalizeUrl(userData?.linkedin),
    icon: FaLinkedin,
    label: "LinkedIn",
    hoverBg: "hover:bg-[#0A66C2] hover:border-[#0A66C2]",
  },
  {
    href: normalizeUrl(userData?.facebook),
    icon: FaFacebook,
    label: "Facebook",
    hoverBg: "hover:bg-[#1877F2] hover:border-[#1877F2]",
  },
  {
    href: normalizeUrl(userData?.instagram),
    icon: FaInstagram,
    label: "Instagram",
    hoverBg:
      "hover:border-pink-500/60 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]",
  },
  {
    href: normalizeUrl(userData?.twitter),
    icon: FaTwitter,
    label: "Twitter",
    hoverBg: "hover:bg-[#1DA1F2] hover:border-[#1DA1F2]",
  },
];

export function CvModal({
  open,
  onClose,
  cvSrc = PUBLIC_CV_PATH,
  fileName = DEFAULT_CV_FILE_NAME,
}) {
  const [zoom, setZoom] = useState(1);
  const [fullScreen, setFullScreen] = useState(true);

  const encodedSrc = encodeURI(cvSrc || PUBLIC_CV_PATH);
  const isPdf = isPdfSource(encodedSrc);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const handleDownload = async () => {
    try {
      const res = await fetch(encodedSrc);
      if (!res.ok) throw new Error("Failed to fetch CV");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName || DEFAULT_CV_FILE_NAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      toast.success("CV download started!");
    } catch {
      const a = document.createElement("a");
      a.href = encodedSrc;
      a.download = fileName || DEFAULT_CV_FILE_NAME;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.click();
    }
  };

  const zoomPercent = Math.round(zoom * 100);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-999 flex items-center justify-center bg-slate-950/90 p-2 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="CV Viewer"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        onClick={(e) => e.stopPropagation()}
        className={`flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 shadow-2xl transition-all ${
          fullScreen
            ? "h-[96vh] w-[98vw] max-w-none"
            : "h-[86vh] w-full max-w-5xl"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <FiFileText className="h-4 w-4 text-indigo-400" />
            <span className="text-sm font-semibold text-white">
              Curriculum Vitae
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-1.5 py-1">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))
                }
                aria-label="Zoom out"
                className="cursor-pointer rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <FiZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-11 text-center text-xs text-slate-200">
                {zoomPercent}%
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))
                }
                aria-label="Zoom in"
                className="cursor-pointer rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <FiZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="cursor-pointer rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <FiRotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFullScreen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              {fullScreen ? (
                <>
                  <FiMinimize2 className="h-3.5 w-3.5" />
                  <span>Exit Full Screen</span>
                </>
              ) : (
                <>
                  <FiMaximize2 className="h-3.5 w-3.5" />
                  <span>Full Screen</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV viewer"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-950 text-slate-300 hover:text-white"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950 p-3 sm:p-4">
          {isPdf ? (
            <div className="flex min-h-full w-full justify-center">
              <iframe
                src={`${encodedSrc}#view=FitH`}
                title="CV PDF Preview"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "top center",
                  width: `${100 / zoom}%`,
                  height: `${100 / zoom}%`,
                }}
                className="min-h-[78vh] rounded-xl border border-slate-800 bg-white transition-transform duration-150"
              />
            </div>
          ) : (
            <div className="flex min-h-full items-start justify-center">
              <img
                src={encodedSrc}
                alt="CV Preview"
                style={{ width: `${zoomPercent}%`, maxWidth: "none" }}
                className="h-auto rounded-xl bg-white shadow-2xl"
              />
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

const AboutMe = () => {
  const { userData, loading } = useSelector((state) => state.user);
  const [cvOpen, setCvOpen] = useState(false);
  const [cvSession, setCvSession] = useState(0);
  const [copiedField, setCopiedField] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const openCvModal = () => {
    setCvSession((n) => n + 1);
    setCvOpen(true);
  };

  const handleCopy = async (value, field, label) => {
    if (!value) return;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(String(value));
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = String(value);
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }

      setCopiedField(field);
      toast.success(`${label} copied!`);

      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 1800);
    } catch {
      toast.error(`Could not copy ${label.toLowerCase()}.`);
    }
  };

  if (loading || !userData) {
    return (
      <section
        id="about"
        className="w-full bg-slate-950 py-20 text-slate-100 md:py-28"
      >
        <div className="mx-auto max-w-6xl animate-pulse px-4 sm:px-6 lg:px-8">
          <div className="mb-12 h-6 w-36 rounded-full bg-slate-900" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="h-112 rounded-2xl border border-slate-800/80 bg-slate-900/70 lg:col-span-5" />
            <div className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 lg:col-span-7">
              <div className="h-7 w-2/3 rounded bg-slate-800" />
              <div className="h-4 w-full rounded bg-slate-800" />
              <div className="h-4 w-5/6 rounded bg-slate-800" />
              <div className="h-4 w-4/6 rounded bg-slate-800" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const {
    name,
    title,
    intro,
    description,
    profilePic,
    city,
    state,
    country,
    address,
    email,
    phone,
    whatsappNumber,
    WhatsappNumber,
    isAvailable,
  } = userData;

  const whatsappLink = buildWhatsAppLink(
    whatsappNumber || WhatsappNumber || phone,
  );
  const socialLinks = getSocialLinks(userData).filter((s) => s.href);
  const locationText = [
    address,
    [city, state, country].filter(Boolean).join(", "),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-slate-950 py-20 text-slate-100 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-80 w-80 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-indigo-500" />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase">
              <FiUser className="h-3.5 w-3.5" aria-hidden="true" />
              About Me
            </span>
          </div>

          {typeof isAvailable === "boolean" && (
            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium ${
                isAvailable
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-slate-700 bg-slate-900 text-slate-400"
              }`}
            >
              <span className="relative flex h-2 w-2">
                {isAvailable && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    isAvailable ? "bg-emerald-400" : "bg-slate-500"
                  }`}
                />
              </span>
              {isAvailable ? "Available for work" : "Not available"}
            </span>
          )}
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-xl shadow-black/30 backdrop-blur-md">
              <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-950">
                {profilePic ? (
                  <img
                    src={profilePic}
                    alt={name || "Profile picture"}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-500">
                    <FiUser className="h-10 w-10" aria-hidden="true" />
                    <span className="text-sm">No profile photo</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-slate-900 to-transparent"
                />
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <h3 className="wrap-break-word text-xl font-bold tracking-tight text-white">
                    {name}
                  </h3>
                  {title && (
                    <p className="mt-1 text-xs font-semibold tracking-wider text-indigo-400 uppercase">
                      {title}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 border-t border-slate-800/80 pt-4 text-sm text-slate-300">
                  {locationText && (
                    <div className="flex items-start gap-3">
                      <FaMapMarkerAlt
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="wrap-break-word text-slate-400">
                        {locationText}
                      </span>
                    </div>
                  )}

                  {email && (
                    <div className="-mx-1 flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-slate-800/60">
                      <button
                        type="button"
                        onClick={() => handleCopy(email, "email", "Email")}
                        title="Click to copy email"
                        aria-label={`Copy email ${email}`}
                        className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left hover:text-indigo-300 focus:outline-none"
                      >
                        <FaEnvelope
                          className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1 truncate">{email}</span>
                        {copiedField === "email" ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                            <FiCheck className="h-3 w-3" aria-hidden="true" />
                            Copied
                          </span>
                        ) : (
                          <FiCopy
                            className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-indigo-300"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      <a
                        href={`mailto:${email}`}
                        title="Send email"
                        aria-label="Send email"
                        className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-700/60 hover:text-indigo-300"
                      >
                        <FiExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}

                  {phone && (
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(phone, "phone", "Phone number")
                      }
                      title="Click to copy phone number"
                      aria-label={`Copy phone number ${phone}`}
                      className="group -mx-1 flex w-full cursor-pointer items-center gap-3 rounded-lg p-1 text-left transition-colors hover:bg-slate-800/60 hover:text-indigo-300 focus:outline-none"
                    >
                      <FaPhoneAlt
                        className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 truncate">{phone}</span>
                      {copiedField === "phone" ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                          <FiCheck className="h-3 w-3" aria-hidden="true" />
                          Copied
                        </span>
                      ) : (
                        <FiCopy
                          className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-indigo-300"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )}

                  {whatsappLink && (
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mx-1 flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-emerald-500/10 hover:text-emerald-300"
                    >
                      <FaWhatsapp
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Chat on WhatsApp</span>
                    </a>
                  )}
                </div>

                {/* Social Links + CV Button */}
                <div className="flex flex-wrap gap-2.5 border-t border-slate-800/80 pt-4">
                  {socialLinks.map(({ href, icon: Icon, label, hoverBg }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950/70 text-slate-300 transition-all duration-200 hover:text-white focus:ring-2 focus:ring-indigo-500/40 focus:outline-none ${hoverBg}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={openCvModal}
                    aria-label="View and download CV"
                    title="View / Download CV"
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-3 text-xs font-semibold text-indigo-200 transition-all hover:bg-indigo-600 hover:text-white focus:ring-2 focus:ring-indigo-500/40 focus:outline-none"
                  >
                    <FiFileText className="h-4 w-4" aria-hidden="true" />
                    <span>CV</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-xl shadow-black/30 backdrop-blur-md sm:p-8">
              {intro && (
                <h2 className="wrap-break-word text-xl font-semibold leading-snug text-white sm:text-2xl md:text-3xl">
                  {intro}
                </h2>
              )}

              {description && (
                <div
                  className={`${
                    intro ? "mt-6 border-t border-slate-800/80 pt-6" : ""
                  }`}
                >
                  <p className="whitespace-pre-line wrap-break-word text-sm leading-relaxed text-slate-300 sm:text-base md:leading-7">
                    {description}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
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
    </section>
  );
};

export default AboutMe;