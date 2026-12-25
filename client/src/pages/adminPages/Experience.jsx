import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import moment from "moment";
import { useSelector } from "react-redux";
import {
  FiBriefcase,
  FiPlusCircle,
  FiTrash2,
  FiCalendar,
  FiAlignLeft,
  FiAward,
  FiClock,
} from "react-icons/fi";
import useFetchExperience from "../../../hooks/useFetchExperience";

const initialFormState = {
  company: "",
  position: "",
  description: "",
  startDate: "",
  endDate: "",
};

const formatDateLabel = (dateValue) => {
  if (!dateValue) return "Present";
  const parsed = moment(dateValue);
  return parsed.isValid() ? parsed.format("MMM YYYY") : "Present";
};

const Experience = () => {
  const fetchExperience = useFetchExperience();
  const token = localStorage.getItem("token");
  const serverUrl = import.meta.env.VITE_SERVER_URL;

  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState(initialFormState);

  const { experiences } = useSelector((state) => state.user);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.position.trim()) {
      toast.error("Please enter both company name and position");
      return;
    }

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        company: formData.company.trim(),
        position: formData.position.trim(),
        description: formData.description.trim(),
        startDate: formData.startDate,
        endDate: formData.endDate || null,
      };

      const response = await axios.post(
        `${serverUrl}/api/experience/add`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Experience added successfully"
        );
        fetchExperience();
        setFormData(initialFormState);
      } else {
        toast.error(response?.data?.message || "Failed to add experience");
      }
    } catch (error) {
      console.error("error in addExperience:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const deleteExperience = async (id) => {
    if (!id) return;

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setDeletingId(id);
    try {
      const response = await axios.delete(
        `${serverUrl}/api/experience/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Experience deleted successfully"
        );
        fetchExperience();
      } else {
        toast.error(response?.data?.message || "Failed to delete experience");
      }
    } catch (error) {
      console.error("error in deleteExperience:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchExperience();
  }, [fetchExperience]);

  const inputClass =
    "w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none";

  const labelClass =
    "mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase";

  const experienceList = Array.isArray(experiences) ? experiences : [];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">
      {/* Page Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
            <FiBriefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Career Timeline</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Manage Experience
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Add your past roles, companies, responsibilities, and tenure dates.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>Total Roles:</span>
          <span className="font-semibold text-white">
            {experienceList.length}
          </span>
        </div>
      </div>

      {/* Add Experience Form Card */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">
        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
          <FiPlusCircle className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-white">
            Add New Experience
          </h3>
        </div>

        <form onSubmit={onSubmitHandler} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Company Name */}
            <div>
              <label htmlFor="exp-company" className={labelClass}>
                Company Name
              </label>
              <div className="relative">
                <FiBriefcase
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="exp-company"
                  type="text"
                  name="company"
                  value={formData.company}
                  placeholder="e.g. Acme Technologies"
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Position */}
            <div>
              <label htmlFor="exp-position" className={labelClass}>
                Position / Role
              </label>
              <div className="relative">
                <FiAward
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="exp-position"
                  type="text"
                  name="position"
                  value={formData.position}
                  placeholder="e.g. Full-Stack Developer"
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Start Date */}
            <div>
              <label htmlFor="exp-start-date" className={labelClass}>
                Start Date
              </label>
              <div className="relative">
                <FiCalendar
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="exp-start-date"
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>
            </div>

            {/* End Date */}
            <div>
              <label htmlFor="exp-end-date" className={labelClass}>
                End Date{" "}
                <span className="font-normal text-slate-500 normal-case">
                  (leave blank if current)
                </span>
              </label>
              <div className="relative">
                <FiCalendar
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="exp-end-date"
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="exp-description" className={labelClass}>
              Description &amp; Key Achievements
            </label>
            <div className="relative">
              <FiAlignLeft
                className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-500"
                aria-hidden="true"
              />
              <textarea
                id="exp-description"
                name="description"
                rows={4}
                value={formData.description}
                placeholder="Describe your responsibilities, architecture work, and impact..."
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-800/80 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-all duration-150 hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <FiPlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? "Adding..." : "Add Experience"}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Experience Timeline / List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Your Experience
          </h3>
          <span className="text-xs text-slate-400">
            {experienceList.length}{" "}
            {experienceList.length === 1 ? "entry" : "entries"}
          </span>
        </div>

        {experienceList.length > 0 ? (
          <div className="space-y-4">
            {experienceList.map((experience) => {
              const isDeleting = deletingId === experience?._id;
              const startLabel = formatDateLabel(experience?.startDate);
              const endLabel = experience?.endDate
                ? formatDateLabel(experience.endDate)
                : "Present";

              return (
                <article
                  key={experience?._id}
                  className="group rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 transition-all duration-150 hover:border-slate-700 hover:bg-slate-900 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-base font-semibold text-white sm:text-lg">
                          {experience?.position}
                        </h4>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                          <FiBriefcase className="h-3 w-3" aria-hidden="true" />
                          {experience?.company}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                        <FiClock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>
                          {experience?.startDate ? startLabel : "Start date N/A"} —{" "}
                          <span
                            className={
                              !experience?.endDate ? "text-emerald-400" : ""
                            }
                          >
                            {endLabel}
                          </span>
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteExperience(experience?._id)}
                      disabled={isDeleting}
                      aria-label={`Delete ${experience?.position || "experience"}`}
                      title="Delete experience"
                      className="inline-flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/70 px-3 text-xs font-medium text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isDeleting ? "Deleting..." : "Delete"}</span>
                    </button>
                  </div>

                  {experience?.description && (
                    <p className="mt-4 border-t border-slate-800/80 pt-3.5 text-sm leading-relaxed text-slate-300">
                      {experience.description}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
            <FiBriefcase
              className="mb-2 h-8 w-8 text-slate-600"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-300">
              No experience added yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Use the form above to add your work history to your portfolio.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Experience;