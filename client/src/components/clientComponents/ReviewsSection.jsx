
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import moment from "moment";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "motion/react";

import {
  FiMessageSquare,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiPlus,
  FiLoader,
  FiUser,
  FiAlignLeft,
} from "react-icons/fi";

import { FaQuoteLeft } from "react-icons/fa";
import useFetchReviews from "../../../hooks/useFetchReviews";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;
const OWNER_ID = import.meta.env.VITE_USER_ID;
const ITEMS_PER_PAGE = 3;

// Format review date
function formatDate(dateStr) {
  if (!dateStr) return "";

  const parsed = moment(dateStr);

  return parsed.isValid()
    ? parsed.format("MMM YYYY")
    : "";
}

// Generate reviewer initials
function initials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

// Avatar component
function Avatar({ src, name }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/10 text-sm font-semibold text-indigo-300">
        {initials(name) || "?"}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name || "Reviewer"}
      onError={() => setErrored(true)}
      className="h-11 w-11 shrink-0 rounded-full border border-slate-700/80 object-cover"
    />
  );
}

// Review card
function ReviewCard({ review }) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-slate-800/90 bg-slate-900/80 p-6 shadow-lg shadow-black/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900">
      <FaQuoteLeft
        className="mb-3.5 h-5 w-5 text-indigo-400"
        aria-hidden="true"
      />

      <p className="flex-1 `break-words` text-sm leading-relaxed text-slate-300">
        {review?.content}
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-5">
        <Avatar
          src={review?.image}
          name={review?.name}
        />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">
            {review?.name}
          </p>

          <p className="font-mono text-xs text-slate-400">
            {formatDate(review?.createdAt)}
          </p>
        </div>
      </div>
    </article>
  );
}

// Add Review Modal
function AddReviewModal({ onClose, onSubmitted }) {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef(null);

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Close modal using Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !submitting) {
        onClose();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, submitting]);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Submit review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !content.trim()) {
      toast.error("Please fill in your name and review.");
      return;
    }

    if (!SERVER_URL || !OWNER_ID) {
      toast.error(
        "Missing VITE_SERVER_URL or VITE_USER_ID in your .env file."
      );
      return;
    }

    try {
      setSubmitting(true);

      const token = localStorage.getItem("token");

      const data = new FormData();

      data.append("name", name.trim());
      data.append("content", content.trim());

      if (image) {
        data.append("image", image);
      }

      const response = await axios.post(
        `${SERVER_URL}/api/review/add/${OWNER_ID}`,
        data,
        {
          headers: {
            ...(token
              ? { Authorization: `Bearer ${token}` }
              : {}),
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message ||
            "Review added successfully!"
        );

        onSubmitted();
        onClose();
      } else {
        toast.error(
          response?.data?.message ||
            "Failed to submit review."
        );
      }
    } catch (error) {
      console.error("Add Review Error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none disabled:opacity-60";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 `z-[100]` flex items-center justify-center p-4 sm:p-6"
      onClick={() => !submitting && onClose()}
    >
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" />

      <motion.form
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{
          duration: 0.22,
          ease: "easeOut",
        }}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="relative max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-800/90 bg-slate-900 p-6 text-slate-100 shadow-2xl shadow-black/60 sm:p-8"
      >
        <div className="mb-6 flex items-center justify-between border-b border-slate-800/80 pb-4">
          <h3 className="text-xl font-semibold tracking-tight text-white">
            Write a review
          </h3>

          <button
            type="button"
            onClick={() => !submitting && onClose()}
            aria-label="Close modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Reviewer Name */}
        <label className="mb-4 block">
          <span className="text-xs font-medium tracking-wide text-slate-300 uppercase">
            Your name
          </span>

          <div className="relative mt-1.5">
            <FiUser
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              disabled={submitting}
              className={inputClass}
            />
          </div>
        </label>

        {/* Review Content */}
        <label className="mb-4 block">
          <span className="text-xs font-medium tracking-wide text-slate-300 uppercase">
            Your review
          </span>

          <div className="relative mt-1.5">
            <FiAlignLeft
              className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your experience working together..."
              rows={4}
              disabled={submitting}
              className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none disabled:opacity-60"
            />
          </div>
        </label>

        {/* Image Upload */}
        <label className="mb-6 block">
          <span className="text-xs font-medium tracking-wide text-slate-300 uppercase">
            Photo (optional)
          </span>

          <div
            onClick={() =>
              !submitting && fileInputRef.current?.click()
            }
            className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-700/90 bg-slate-950/50 px-3.5 py-3 transition-colors hover:border-indigo-500/60"
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="h-10 w-10 rounded-full border border-indigo-500/40 object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-indigo-400">
                <FiPlus
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </div>
            )}

            <span className="text-xs font-medium text-slate-300">
              {preview ? "Change photo" : "Upload a photo"}
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              disabled={submitting}
              className="hidden"
            />
          </div>
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting && (
            <FiLoader
              className="h-4 w-4 animate-spin"
              aria-hidden="true"
            />
          )}

          <span>
            {submitting ? "Submitting..." : "Submit review"}
          </span>
        </button>
      </motion.form>
    </motion.div>
  );
}

// Reviews Carousel
function ReviewsCarousel({ reviews }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(
    1,
    Math.ceil(reviews.length / ITEMS_PER_PAGE)
  );

  // Calculate valid page without calling setState in useEffect
  const currentPage = Math.min(page, totalPages - 1);

  const goPrev = () => {
    setPage(
      (p) => (p - 1 + totalPages) % totalPages
    );
  };

  const goNext = () => {
    setPage(
      (p) => (p + 1) % totalPages
    );
  };

  const start = currentPage * ITEMS_PER_PAGE;

  const visible = reviews.slice(
    start,
    start + ITEMS_PER_PAGE
  );

  const placeholders = ITEMS_PER_PAGE - visible.length;

  return (
    <div>
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Previous Button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous reviews"
          disabled={totalPages <= 1}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/90 text-slate-200 transition-all duration-200 hover:border-indigo-500/50 hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronLeft
            className="h-4 w-4"
            aria-hidden="true"
          />
        </button>

        {/* Review Cards */}
        <div className="flex-1 overflow-hidden">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visible.map((review) => (
              <ReviewCard
                key={review._id}
                review={review}
              />
            ))}

            {Array.from({ length: placeholders }).map(
              (_, i) => (
                <div
                  key={`ph-${i}`}
                  className="invisible hidden lg:block"
                  aria-hidden="true"
                >
                  <ReviewCard review={visible[0] || {}} />
                </div>
              )
            )}
          </motion.div>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next reviews"
          disabled={totalPages <= 1}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/90 text-slate-200 transition-all duration-200 hover:border-indigo-500/50 hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronRight
            className="h-4 w-4"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <p className="mt-6 text-center font-mono text-xs text-slate-400">
          {(currentPage + 1).toLocaleString()} /{" "}
          {totalPages.toLocaleString()}
        </p>
      )}
    </div>
  );
}

// Main Reviews Section
export default function ReviewsSection() {
  const { reviews } = useSelector(
    (state) => state.user
  );

  const fetchReviews = useFetchReviews();

  const [isFormOpen, setIsFormOpen] = useState(false);

  // Prevent background scrolling when modal opens
  useEffect(() => {
    document.body.style.overflow = isFormOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen]);

  const reviewList = Array.isArray(reviews)
    ? reviews
    : [];

  return (
    <section
      id="reviews"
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
                <FiMessageSquare
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                Client Voices
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What people say
            </h2>
          </div>

          {/* Write Review Button */}
          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="group inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500"
          >
            <span>Write a review</span>

            <FiArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Reviews Display */}
        {reviewList.length > 0 ? (
          <ReviewsCarousel reviews={reviewList} />
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 py-16 text-center">
            <p className="text-sm text-slate-400">
              No reviews yet — be the first to share your experience.
            </p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <AddReviewModal
            onClose={() => setIsFormOpen(false)}
            onSubmitted={fetchReviews}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
