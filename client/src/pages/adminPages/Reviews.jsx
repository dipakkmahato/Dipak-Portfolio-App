import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import {
  FiMessageSquare,
  FiPlusCircle,
  FiTrash2,
  FiUpload,
  FiUser,
  FiAlignLeft,
  FiImage,
} from "react-icons/fi";
import useFetchReviews from "../../../hooks/useFetchReviews";

const initialFormState = {
  name: "",
  content: "",
};

const Reviews = () => {
  const fetchReviews = useFetchReviews();
  const { reviews } = useSelector((state) => state.user);
  const userId = import.meta.env.VITE_USER_ID;
   const [formData, setFormData] = useState({
    name: "",
    content: "",
   });
  const token = localStorage.getItem("token");
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  

  // Clean up blob URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (previewImage && previewImage.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (previewImage && previewImage.startsWith("blob:")) {
      URL.revokeObjectURL(previewImage);
    }

    setImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.content.trim()) {
      toast.error("Please enter reviewer name and review content");
      return;
    }

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("content", formData.content.trim());

      if (image) {
        data.append("image", image);
      }

     const response = await axios.post(
  `${serverUrl}/api/review/add/${userId}`,
  data,
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      if (response?.data?.success) {
        toast.success(response?.data?.message || "Review added successfully");
        fetchReviews();
        setFormData(initialFormState);
        setImage(null);
        setPreviewImage("");
      } else {
        toast.error(response?.data?.message || "Failed to add review");
      }
    }  catch (error) {
  console.log("Status:", error.response?.status);
  console.log("Backend response:", error.response?.data);
  console.log("Error:", error.message);

  toast.error(
    error.response?.data?.message || "Failed to add review"
  );
} finally {
  setLoading(false);
}
  };

  const deleteReview = async (reviewId) => {
    if (!reviewId) return;

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setDeletingId(reviewId);
    try {
      const response = await axios.delete(
        `${serverUrl}/api/review/delete/${reviewId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Review deleted successfully"
        );
        fetchReviews();
      } else {
        toast.error(response?.data?.message || "Failed to delete review");
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const inputClass =
    "w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none";

  const labelClass =
    "mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase";

  const reviewList = Array.isArray(reviews) ? reviews : [];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">
      {/* Page Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
            <FiMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Client Testimonials</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Manage Reviews
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Add client feedback, avatars, and testimonials displayed on your portfolio.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>Total Reviews:</span>
          <span className="font-semibold text-white">{reviewList.length}</span>
        </div>
      </div>

      {/* Add Review Form Card */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">
        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
          <FiPlusCircle className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-white">Add Review</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Avatar Upload & Preview */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/90 bg-slate-950/50 p-5 text-center lg:col-span-4">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="h-24 w-24 rounded-full border-2 border-indigo-500/40 object-cover shadow-md"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-indigo-400">
                  <FiImage className="h-8 w-8" aria-hidden="true" />
                </div>
              )}

              <label
                htmlFor="review-image-upload"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-slate-800"
              >
                <FiUpload
                  className="h-3.5 w-3.5 text-indigo-400"
                  aria-hidden="true"
                />
                <span>{image ? "Change Photo" : "Upload Photo"}</span>
              </label>
              <input
                id="review-image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
              <p className="mt-2 text-xs text-slate-500">
                Optional client avatar (JPG, PNG, WebP)
              </p>
            </div>

            {/* Name & Content */}
            <div className="space-y-4 lg:col-span-8">
              <div>
                <label htmlFor="review-name" className={labelClass}>
                  Name
                </label>
                <div className="relative">
                  <FiUser
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                    aria-hidden="true"
                  />
                  <input
                    id="review-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter reviewer name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="review-content" className={labelClass}>
                  Review
                </label>
                <div className="relative">
                  <FiAlignLeft
                    className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                  <textarea
                    id="review-content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows={4}
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
                    placeholder="Write review..."
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-800/80 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-all duration-150 hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <FiPlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? "Saving..." : "Save Review"}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Reviews Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Client Reviews
          </h3>
          <span className="text-xs text-slate-400">
            {reviewList.length} {reviewList.length === 1 ? "review" : "reviews"}
          </span>
        </div>

        {reviewList.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviewList.map((review) => {
              const isDeleting = deletingId === review?._id;
              const initial = (review?.name || "?").charAt(0).toUpperCase();

              return (
                <article
                  key={review?._id}
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 transition-all duration-150 hover:border-slate-700 hover:bg-slate-900"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {review?.image ? (
                          <img
                            src={review.image}
                            alt={review?.name || "review"}
                            className="h-11 w-11 shrink-0 rounded-full border border-indigo-500/30 object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/10 text-sm font-semibold text-indigo-300">
                            {initial}
                          </div>
                        )}
                        <h4 className="truncate text-sm font-semibold text-white sm:text-base">
                          {review?.name}
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteReview(review?._id)}
                        disabled={isDeleting}
                        aria-label={`Delete review by ${review?.name || "reviewer"}`}
                        title="Delete review"
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <FiTrash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className=" `wrap-break-word` text-sm leading-relaxed text-slate-300">
                      &ldquo;{review?.content}&rdquo;
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
            <FiMessageSquare
              className="mb-2 h-8 w-8 text-slate-600"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-300">
              No reviews added yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Use the form above to add client feedback to your portfolio.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Reviews;