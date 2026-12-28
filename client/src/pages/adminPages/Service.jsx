import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import {
  FiBriefcase,
  FiPlusCircle,
  FiTrash2,
  FiUpload,
  FiImage,
  FiType,
  FiAlignLeft,
  FiTag,
  FiClock,
  FiDollarSign,
} from "react-icons/fi";
import useFetchServices from "../../../hooks/useFetchServices.jsx";

const initialFormState = {
  title: "",
  description: "",
  category: "",
  deliveryTime: "",
  price: "",
};

const Service = () => {
  const fetchServices = useFetchServices();
  const { services } = useSelector((state) => state.user);

  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState(initialFormState);
  const [serviceImage, setServiceImage] = useState(null);
  const [preview, setPreview] = useState("");

  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const token = localStorage.getItem("token");

  // Clean up blob URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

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

    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setServiceImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Please enter a service title and description");
      return;
    }

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    const serviceData = new FormData();

    serviceData.append("title", formData.title.trim());
    serviceData.append("description", formData.description.trim());
    serviceData.append("category", formData.category.trim());
    serviceData.append("deliveryTime", formData.deliveryTime.trim());
    serviceData.append("price", formData.price);
    if (serviceImage) {
      serviceData.append("serviceImage", serviceImage);
    }

    try {
      const response = await axios.post(
        `${serverUrl}/api/service/add`,
        serviceData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response?.data?.success) {
        toast.success(response?.data?.message || "Service added successfully");
        setFormData(initialFormState);
        setServiceImage(null);
        setPreview("");
        fetchServices();
      } else {
        toast.error(response?.data?.message || "Failed to add service");
      }
    } catch (error) {
      console.error("error in addService:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async (id) => {
    if (!id) return;

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setDeletingId(id);
    try {
      const response = await axios.delete(
        `${serverUrl}/api/service/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response?.data?.message || "Service deleted successfully"
        );
        fetchServices();
      } else {
        toast.error(response?.data?.message || "Failed to delete service");
      }
    } catch (error) {
      console.error("error in deleteServices:", error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const inputClass =
    "w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none";

  const labelClass =
    "mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase";

  const serviceList = Array.isArray(services) ? services : [];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">
      {/* Page Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
            <FiBriefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Client Offerings</span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Manage Services
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Add freelance packages, categories, delivery timelines, and pricing.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>Total Services:</span>
          <span className="font-semibold text-white">
            {serviceList.length}
          </span>
        </div>
      </div>

      {/* Add Service Form Card */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">
        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
          <FiPlusCircle className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-white">Add New Service</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Service Thumbnail Upload */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/90 bg-slate-950/50 p-4 text-center lg:col-span-5">
              {preview ? (
                <div className="relative w-full overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900">
                  <img
                    src={preview}
                    alt="Service preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-48 w-full flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/60 px-4">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                    <FiImage className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-slate-300">
                    Service Cover Image
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    16:9 PNG, JPG, or WebP looks best
                  </p>
                </div>
              )}

              <label
                htmlFor="service-image-upload"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-slate-800"
              >
                <FiUpload
                  className="h-3.5 w-3.5 text-indigo-400"
                  aria-hidden="true"
                />
                <span>{serviceImage ? "Change Image" : "Upload Image"}</span>
              </label>
              <input
                id="service-image-upload"
                type="file"
                name="serviceImage"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
            </div>

            {/* Service Details */}
            <div className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Title */}
                <div>
                  <label htmlFor="service-title" className={labelClass}>
                    Title
                  </label>
                  <div className="relative">
                    <FiType
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="service-title"
                      type="text"
                      name="title"
                      value={formData.title}
                      placeholder="e.g. Full-Stack Web App"
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="service-category" className={labelClass}>
                    Category
                  </label>
                  <div className="relative">
                    <FiTag
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="service-category"
                      type="text"
                      name="category"
                      value={formData.category}
                      placeholder="e.g. Web Development"
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Delivery Time */}
                <div>
                  <label htmlFor="service-delivery" className={labelClass}>
                    Delivery Time
                  </label>
                  <div className="relative">
                    <FiClock
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="service-delivery"
                      type="text"
                      name="deliveryTime"
                      value={formData.deliveryTime}
                      placeholder="e.g. 5–7 Days"
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label htmlFor="service-price" className={labelClass}>
                    Price
                  </label>
                  <div className="relative">
                    <FiDollarSign
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                    <input
                      id="service-price"
                      type="number"
                      min="0"
                      step="any"
                      name="price"
                      value={formData.price}
                      placeholder="e.g. 299"
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="service-description" className={labelClass}>
                  Description
                </label>
                <div className="relative">
                  <FiAlignLeft
                    className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                  <textarea
                    id="service-description"
                    name="description"
                    rows={4}
                    value={formData.description}
                    placeholder="Describe deliverables, revisions, and what clients get..."
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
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
              <span>{loading ? "Adding Service..." : "Add Service"}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Services Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Your Services
          </h3>
          <span className="text-xs text-slate-400">
            {serviceList.length}{" "}
            {serviceList.length === 1 ? "service" : "services"}
          </span>
        </div>

        {serviceList.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceList.map((service) => {
              const isDeleting = deletingId === service?._id;

              return (
                <article
                  key={service?._id}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-lg shadow-black/20 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900"
                >
                  {/* Thumbnail */}
                  <div className="relative h-44 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                    {service?.serviceImage ? (
                      <img
                        src={service.serviceImage}
                        alt={service?.title || "service-img"}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-700">
                        <FiImage className="h-10 w-10" aria-hidden="true" />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteService(service?._id)}
                      disabled={isDeleting}
                      aria-label={`Delete ${service?.title || "service"}`}
                      title="Delete service"
                      className="absolute top-3 right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/85 text-slate-300 backdrop-blur-sm transition-colors hover:border-rose-500/50 hover:bg-rose-500/20 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiTrash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div className="min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="min-w-0 wrap-break-word text-base font-semibold text-white">
                          {service?.title}
                        </h4>
                        {service?.price !== undefined &&
                          service?.price !== "" && (
                            <span className="shrink-0 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                              ${service.price}
                            </span>
                          )}
                      </div>

                      {service?.category && (
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                          <FiTag
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{service.category}</span>
                        </span>
                      )}

                      <p className="line-clamp-3 wrap-break-word text-sm leading-relaxed text-slate-400">
                        {service?.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <FiClock
                          className="h-3.5 w-3.5 text-slate-500"
                          aria-hidden="true"
                        />
                        <span>{service?.deliveryTime || "Flexible"}</span>
                      </span>
                    </div>
                  </div>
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
              No services added yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Use the form above to add your first service offering.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Service;