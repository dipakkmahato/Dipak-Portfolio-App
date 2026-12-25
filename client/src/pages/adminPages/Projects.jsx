import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useSelector } from "react-redux";
import {
  FiFolder,
  FiFolderPlus,
  FiUpload,
  FiImage,
  FiType,
  FiAlignLeft,
  FiGithub,
  FiExternalLink,
  FiTrash2,
  FiPlusCircle,
} from "react-icons/fi";
import useFetchProjects from "../../../hooks/useFetchProjects.jsx";

const Projects = () => {
  const fetchProjects = useFetchProjects();
  const { projects } = useSelector((state) => state.user);

  const [preview, setPreview] = useState("");
  const [projectImage, setProjectImage] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [github, setGithub] = useState("");
  const [live, setLive] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const token = localStorage.getItem("token");

  // Clean up blob URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setProjectImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error("Please enter a project title and description");
      return;
    }

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("github", github.trim());
      formData.append("live", live.trim());
      if (projectImage) {
        formData.append("projectImage", projectImage);
      }

      const response = await axios.post(
        `${serverUrl}/api/project/add`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response?.data?.success) {
        toast.success(response?.data?.message || "Project added successfully");
        fetchProjects();
        setTitle("");
        setDescription("");
        setGithub("");
        setLive("");
        setProjectImage(null);
        setPreview("");
      } else {
        toast.error(response?.data?.message || "Failed to add project");
      }
    } catch (error) {
      console.error(error, "error in add project");
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!projectId) return;

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setDeletingId(projectId);
    try {
      const response = await axios.delete(
        `${serverUrl}/api/project/delete/${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response?.data?.success) {
        toast.success(response?.data?.message || "Project deleted successfully");
        fetchProjects();
      } else {
        toast.error(response?.data?.message || "Failed to delete project");
      }
    } catch (error) {
      console.error(error, "error in delete project");
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const inputClass =
    "w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none";

  const labelClass =
    "mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">
      {/* Page Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
            <FiFolder className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Portfolio Showcase</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Manage Projects
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Add new projects with thumbnails, live demos, and GitHub repositories.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>Total Projects:</span>
          <span className="font-semibold text-white">
            {projects?.length || 0}
          </span>
        </div>
      </div>

      {/* Add Project Form Card */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">
        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
          <FiFolderPlus className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-white">Add New Project</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Project Thumbnail Upload */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/90 bg-slate-950/50 p-4 text-center lg:col-span-5">
              {preview ? (
                <div className="relative w-full overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900">
                  <img
                    src={preview}
                    alt="Project preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-48 w-full flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/60 px-4">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                    <FiImage className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-300">
                    Project Cover Image
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    16:9 PNG, JPG, or WebP looks best
                  </p>
                </div>
              )}

              <label
                htmlFor="project-image-upload"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-slate-800"
              >
                <FiUpload className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                <span>{projectImage ? "Change Thumbnail" : "Upload Thumbnail"}</span>
              </label>
              <input
                id="project-image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            {/* Project Details Fields */}
            <div className="space-y-4 lg:col-span-7">
              {/* Title */}
              <div>
                <label htmlFor="project-title" className={labelClass}>
                  Project Title
                </label>
                <div className="relative">
                  <FiType
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                    aria-hidden="true"
                  />
                  <input
                    id="project-title"
                    type="text"
                    placeholder="e.g. Portfolio Admin Dashboard"
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="project-description" className={labelClass}>
                  Project Description
                </label>
                <div className="relative">
                  <FiAlignLeft
                    className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                  <textarea
                    id="project-description"
                    name="description"
                    rows={4}
                    placeholder="Briefly describe the features, tech stack, and problem solved..."
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
                  />
                </div>
              </div>

              {/* GitHub & Live URLs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="project-github" className={labelClass}>
                    GitHub URL
                  </label>
                  <div className="relative">
                    <FiGithub
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="project-github"
                      type="text"
                      placeholder="https://github.com/..."
                      onChange={(e) => setGithub(e.target.value)}
                      value={github}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="project-live" className={labelClass}>
                    Live Demo URL
                  </label>
                  <div className="relative">
                    <FiExternalLink
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="project-live"
                      type="text"
                      placeholder="https://your-project.com"
                      onChange={(e) => setLive(e.target.value)}
                      value={live}
                      className={inputClass}
                    />
                  </div>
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
              <span>{loading ? "Adding Project..." : "Add Project"}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Projects Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Your Projects
          </h3>
          <span className="text-xs text-slate-400">
            {projects?.length || 0} item{(projects?.length || 0) === 1 ? "" : "s"}
          </span>
        </div>

        {projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const isDeleting = deletingId === project?._id;
              const hasGithub = Boolean(project?.github?.trim());
              const hasLive = Boolean(project?.live?.trim());

              return (
                <article
                  key={project?._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-lg shadow-black/20 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900"
                >
                  {/* Thumbnail */}
                  <div className="relative h-44 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                    {project?.projectImage ? (
                      <img
                        src={project.projectImage}
                        alt={project?.title || "project-img"}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-700">
                        <FiImage className="h-10 w-10" aria-hidden="true" />
                      </div>
                    )}

                    {/* Delete Action */}
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project?._id)}
                      disabled={isDeleting}
                      aria-label={`Delete ${project?.title || "project"}`}
                      title="Delete project"
                      className="absolute top-3 right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/85 text-slate-300 backdrop-blur-sm transition-colors hover:border-rose-500/50 hover:bg-rose-500/20 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiTrash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h4 className="truncate text-base font-semibold text-white">
                        {project?.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-400">
                        {project?.description}
                      </p>
                    </div>

                    {/* Links / Missing State Rows (Matches Screenshot) */}
                    <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3.5">
                      {hasGithub ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center gap-2.5 rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/40 hover:bg-slate-800 hover:text-white"
                        >
                          <FiGithub className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                          <span className="truncate">GitHub Repository</span>
                        </a>
                      ) : (
                        <div className="flex w-full items-center gap-2.5 rounded-lg border border-slate-800/90 bg-slate-950/60 px-3 py-2 text-xs text-slate-400">
                          <FiGithub className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                          <span>No</span>
                          <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                            repository linked
                          </code>
                        </div>
                      )}

                      {hasLive ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center gap-2.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-300 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-indigo-200"
                        >
                          <FiExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">Live Demo</span>
                        </a>
                      ) : (
                        <div className="flex w-full items-center gap-2.5 rounded-lg border border-slate-800/90 bg-slate-950/60 px-3 py-2 text-xs text-slate-400">
                          <FiExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                          <span className="font-mono text-[11px] text-slate-400">
                            No live link available
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
            <FiFolder className="mb-2 h-8 w-8 text-slate-600" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-300">
              No projects added yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Use the form above to add your first project to your portfolio.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Projects;