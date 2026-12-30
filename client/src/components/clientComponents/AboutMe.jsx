import { useSelector } from "react-redux";
import { motion } from "motion/react";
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
import { FiUser, FiExternalLink } from "react-icons/fi";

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

const AboutMe = () => {
  const { userData, loading } = useSelector((state) => state.user);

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
      {/* Subtle Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-80 w-80 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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
          {/* Left: Profile Card */}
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

                {/* Contact Details */}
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
                    <a
                      href={`mailto:${email}`}
                      className="group -mx-1 flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-slate-800/60 hover:text-indigo-300"
                    >
                      <FaEnvelope
                        className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 truncate">{email}</span>
                      <FiExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-indigo-300"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="-mx-1 flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-slate-800/60 hover:text-indigo-300"
                    >
                      <FaPhoneAlt
                        className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="truncate">{phone}</span>
                    </a>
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

                {/* Social Links */}
                {socialLinks.length > 0 && (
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
                  </div>
                )}
              </div>
            </div>
          </motion.aside>

          {/* Right: Intro & Bio Card */}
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
    </section>
  );
};

export default AboutMe;