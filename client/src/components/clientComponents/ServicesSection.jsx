import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import moment from "moment";
import {
  FiBriefcase,
  FiArrowUpRight,
  FiArrowRight,
  FiX,
  FiClock,
  FiTag,
  FiDollarSign,
  FiCalendar,
  FiImage,
} from "react-icons/fi";

function parseDescription(description = "") {
  const marker = "What's Included:";
  const markerIndex = description.indexOf(marker);

  if (markerIndex === -1) {
    return { intro: description, features: [] };
  }

  const intro = description.slice(0, markerIndex).trim();
  const rest = description.slice(markerIndex + marker.length).trim();

  const features = rest
    .split(/(?=[A-Z][a-zA-Z]*(?:\.[a-zA-Z]+)?(?:\s&\s[A-Z][a-zA-Z]+)?\s)/)
    .map((f) => f.trim())
    .filter(Boolean)
    .reduce((acc, curr) => {
      if (acc.length && curr.split(" ").length <= 1 && !/^\d/.test(curr)) {
        acc[acc.length - 1] = `${acc[acc.length - 1]} ${curr}`.trim();
        return acc;
      }
      acc.push(curr);
      return acc;
    }, []);

  return { intro, features };
}

function formatDate(dateString) {
  if (!dateString) return null;
  const parsed = moment(dateString);
  return parsed.isValid() ? parsed.format("MMM D, YYYY") : null;
}

function ImageWithFallback({ src, alt, className = "" }) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-slate-950 text-slate-600 ${className}`}
        aria-label={alt}
      >
        <FiImage className="h-8 w-8" aria-hidden="true" />
        <span className="text-xs font-medium">Image not available</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || "Service preview"}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

function ServiceModal({ service, onClose }) {
  const { intro, features } = parseDescription(service?.description || "");
  const postedDate = formatDate(service?.createdAt);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-999 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800/90 bg-slate-900 text-slate-100 shadow-2xl shadow-black/60"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-700/80 bg-slate-950/90 text-slate-100 shadow-lg backdrop-blur-sm transition-all duration-200 hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white"
        >
          <FiX className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-VIDEO w-full overflow-hidden bg-slate-950 sm:aspect-21/9">
          <ImageWithFallback
            src={service?.serviceImage}
            alt={service?.title}
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent" />
        </div>

        <div className="relative -mt-6 px-6 pb-8 sm:px-8">
          {service?.category && (
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase">
              <FiTag className="h-3 w-3" aria-hidden="true" />
              {service.category}
            </span>
          )}

          <h2
            id="service-modal-title"
            className="mb-4 wrap-break-word text-2xl font-bold leading-snug text-white sm:text-3xl"
          >
            {service?.title}
          </h2>

          <div className="mb-6 flex flex-wrap gap-3">
            {service?.price !== undefined && service?.price !== "" && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                <FiDollarSign className="h-4 w-4" aria-hidden="true" />
                <span className="font-semibold">${service.price}</span>
              </div>
            )}
            {service?.deliveryTime && (
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-200">
                <FiClock
                  className="h-4 w-4 text-indigo-400"
                  aria-hidden="true"
                />
                <span>{service.deliveryTime} delivery</span>
              </div>
            )}
            {postedDate && (
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-400">
                <FiCalendar
                  className="h-4 w-4 text-indigo-400"
                  aria-hidden="true"
                />
                <span>Posted {postedDate}</span>
              </div>
            )}
          </div>

          {intro && (
            <p className="mb-5 whitespace-pre-line wrap-break-word text-sm leading-relaxed text-slate-300 sm:text-base">
              {intro}
            </p>
          )}

          {features.length > 0 && (
            <div className="mb-2 border-t border-slate-800/80 pt-5">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-white uppercase">
                <FiTag
                  className="h-3.5 w-3.5 text-indigo-400"
                  aria-hidden="true"
                />
                What&rsquo;s included
              </h3>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span className="wrap-break-word">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800/80 pt-6">
            <Link
              to="/services"
              onClick={onClose}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500 active:scale-[0.99] sm:w-auto"
            >
              <span>Explore service</span>
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function ServiceCard({ service, isHighlighted, index, onOpen }) {
  const handleOpen = () => onOpen(service);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.25) }}
      onClick={handleOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleOpen()}
      role="button"
      tabIndex={0}
      aria-label={`Open details for ${service?.title || "service"}`}
      className={`group relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        isHighlighted
          ? "border-indigo-400/50 bg-indigo-600/15 shadow-xl shadow-indigo-600/15 hover:border-indigo-400"
          : "border-slate-800/90 bg-slate-900/80 shadow-lg shadow-black/25 hover:border-slate-700 hover:bg-slate-900"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-6 pt-5 pb-4">
        <h3 className="min-w-0 truncate text-lg font-semibold text-white">
          {service?.title}
        </h3>
        {service?.price !== undefined && service?.price !== "" && (
          <span className="shrink-0 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
            ${service.price}
          </span>
        )}
      </div>

      <div
        className={`h-px w-full ${
          isHighlighted ? "bg-indigo-400/25" : "bg-slate-800/80"
        }`}
      />

      {/* Image */}
      <div className="relative mx-6 mt-5 aspect-4/3 overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950">
        <ImageWithFallback
          src={service?.serviceImage}
          alt={service?.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between px-6 pt-4 pb-6">
        <div>
          <p className="line-clamp-3 wrap-break-word text-sm leading-relaxed text-slate-400">
            {service?.description}
          </p>

          {service?.deliveryTime && (
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <FiClock
                className="h-3.5 w-3.5 text-indigo-400"
                aria-hidden="true"
              />
              <span>{service.deliveryTime}</span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          className={`mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
            isHighlighted
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500"
              : "border border-slate-700/80 bg-slate-950/70 text-slate-200 hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white"
          }`}
        >
          <span>View Details</span>
          <FiArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

export default function ServicesSection({ limit = 3 }) {
  const { services = [] } = useSelector((state) => state.user || {});
  const [selectedService, setSelectedService] = useState(null);

  const serviceList = Array.isArray(services) ? services : [];
  const visibleServices = limit ? serviceList.slice(0, limit) : serviceList;
  const hasMore = Boolean(limit && serviceList.length > limit);

  const openModal = useCallback((service) => setSelectedService(service), []);
  const closeModal = useCallback(() => setSelectedService(null), []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (selectedService) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedService]);

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-slate-950 py-20 text-slate-100 sm:py-28"
    >
      {/* Subtle Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-indigo-500" />
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-indigo-400 uppercase">
                <FiBriefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Client Offerings
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My <span className="text-indigo-400">Services</span>
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Explore what I offer below and click any service to see the full
              details.
            </p>
          </div>

          <Link
            to="/services"
            className="group inline-flex w-fit cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-slate-700/80 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 shadow-lg shadow-black/20 transition-all duration-200 hover:border-indigo-500/50 hover:bg-slate-800 hover:text-white"
          >
            <span>Browse All Services</span>
            <FiArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mb-12 h-px w-full bg-slate-800/90" />

        {/* Empty state */}
        {visibleServices.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 py-14 text-center">
            <p className="text-sm text-slate-400">No services added yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service, index) => (
              <ServiceCard
                key={service?._id || index}
                service={service}
                index={index}
                isHighlighted={index === 1 && visibleServices.length > 2}
                onOpen={openModal}
              />
            ))}
          </div>
        )}

        {/* View all services */}
        {hasMore && (
          <div className="mt-12 flex justify-center">
            <Link
              to="/services"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500"
            >
              <span>View All Services</span>
              <FiArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal service={selectedService} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
}