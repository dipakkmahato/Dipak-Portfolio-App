import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import moment from "moment";
import { useSelector } from "react-redux";
import {
  FiBookOpen,
  FiPlusCircle,
  FiTrash2,
  FiCalendar,
  FiAward,
  FiClock,
} from "react-icons/fi";
import useFetchEducation from "../../../hooks/useFetchEducation";

const initialFormState = {
  school: "",
  degree: "",
  startDate: "",
  endDate: "",
};

const formatDateLabel = (dateValue) => {
  if (!dateValue) return "Present";
  const parsed = moment(dateValue);
  return parsed.isValid() ? parsed.format("MMM YYYY") : "Present";
};

const Education = () => {
  const fetchEducations = useFetchEducation();
  const { educations } = useSelector((state) => state.user);

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.school.trim() || !formData.degree.trim()) {
      toast.error("Please enter both institution name and degree");
      return;
    }

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        school: formData.school.trim(),
        degree: formData.degree.trim(),
        startDate: formData.startDate,
        endDate: formData.endDate || null,
      };

      const response = await axios.post(
        `${serverUrl}/api/education/add`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Education added successfully",
        );
        fetchEducations();
        setFormData(initialFormState);
      } else {
        toast.error(response?.data?.message || "Failed to add education");
      }
    } catch (error) {
      console.error("error in handleSubmit:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const deleteEducation = async (id) => {
    if (!id) return;

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setDeletingId(id);
    try {
      const response = await axios.delete(
        `${serverUrl}/api/education/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Education deleted successfully",
        );
        fetchEducations();
      } else {
        toast.error(response?.data?.message || "Failed to delete education");
      }
    } catch (error) {
      console.error("error in deleteEducation:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchEducations();
  }, [fetchEducations]);

  const inputClass =
    "w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none";

  const labelClass =
    "mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase";

  const educationList = Array.isArray(educations) ? educations : [];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">
      {/* Page Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
            <FiBookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Manage Education
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Add your schools, colleges, degrees, and study timelines.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>Total Records:</span>
          <span className="font-semibold text-white">
            {educationList.length}
          </span>
        </div>
      </div>

      {/* Add Education Form Card */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">
        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
          <FiPlusCircle
            className="h-4 w-4 text-indigo-400"
            aria-hidden="true"
          />
          <h3 className="text-base font-semibold text-white">
            Add New Education
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* School / College / University */}
            <div>
              <label htmlFor="edu-school" className={labelClass}>
                School / College / University
              </label>
              <div className="relative">
                <FiBookOpen
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="edu-school"
                  type="text"
                  name="school"
                  value={formData.school}
                  placeholder="e.g. Tribhuvan University"
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Degree */}
            <div>
              <label htmlFor="edu-degree" className={labelClass}>
                Degree / Program
              </label>
              <div className="relative">
                <FiAward
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="edu-degree"
                  type="text"
                  name="degree"
                  value={formData.degree}
                  placeholder="e.g. B.Sc. CSIT"
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Start Date */}
            <div>
              <label htmlFor="edu-start-date" className={labelClass}>
                Start Date
              </label>
              <div className="relative">
                <FiCalendar
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="edu-start-date"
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
              <label htmlFor="edu-end-date" className={labelClass}>
                End Date{" "}
                <span className="font-normal text-slate-500 normal-case">
                  (leave blank if pursuing)
                </span>
              </label>
              <div className="relative">
                <FiCalendar
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="edu-end-date"
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className={`${inputClass} [color-scheme:dark]`}
                />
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
              <span>{loading ? "Adding..." : "Add Education"}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Education List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Your Education
          </h3>
          <span className="text-xs text-slate-400">
            {educationList.length}{" "}
            {educationList.length === 1 ? "record" : "records"}
          </span>
        </div>

        {educationList.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {educationList.map((education) => {
              const isDeleting = deletingId === education?._id;
              const startLabel = formatDateLabel(education?.startDate);
              const endLabel = education?.endDate
                ? formatDateLabel(education.endDate)
                : "Present";

              return (
                <article
                  key={education?._id}
                  className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 transition-all duration-150 hover:border-slate-700 hover:bg-slate-900"
                >
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-2">
                      <h4 className="break-words text-base font-semibold text-white sm:text-lg">
                        {education?.school}
                      </h4>

                      <div className="inline-flex max-w-full items-start gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                        <FiAward
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">
                          {education?.degree}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteEducation(education?._id)}
                      disabled={isDeleting}
                      aria-label={`Delete ${education?.school || "education"}`}
                      title="Delete education"
                      className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/70 px-3 text-xs font-medium text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isDeleting ? "Deleting..." : "Delete"}</span>
                    </button>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-slate-800/80 pt-3 text-xs font-medium text-slate-400">
                    <FiClock
                      className="h-3.5 w-3.5 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>
                      {education?.startDate ? startLabel : "Start date N/A"} —{" "}
                      <span
                        className={
                          !education?.endDate ? "text-emerald-400" : ""
                        }
                      >
                        {endLabel}
                      </span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
            <FiBookOpen
              className="mb-2 h-8 w-8 text-slate-600"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-300">
              No education records added yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Use the form above to add your academic background.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Education;
