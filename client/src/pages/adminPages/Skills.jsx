// import { useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { useSelector } from "react-redux";
// import {
//   FiCode,
//   FiUpload,
//   FiPlusCircle,
//   FiTrash2,
//   FiLayers,
//   FiSliders,
// } from "react-icons/fi";
// import useFetchSkills from "../../../hooks/useFetchSkills.jsx";
// import { removeSkill } from "../../redux/slices/userSlice.js";

// const fallbackSkillImage =
//   "https://th.bing.com/th?id=OIF.N94ii5Ftp6G9%2fPEVpDu%2f6Q&r=0&rs=1&pid=ImgDetMain&o=7&rm=3";

// const Skills = () => {
//   const fetchSkills = useFetchSkills();
//   const { skills } = useSelector((state) => state.user);

//   const [previewImage, setPreviewImage] = useState(fallbackSkillImage);
//   const [skillImage, setSkillImage] = useState(null);
//   const [skillLevel, setSkillLevel] = useState(75);
//   const [skillName, setSkillName] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [deletingId, setDeletingId] = useState(null);

//   const serverUrl = import.meta.env.VITE_SERVER_URL;

//   // Clean up blob URLs to prevent memory leaks
//   useEffect(() => {
//     return () => {
//       if (previewImage && previewImage.startsWith("blob:")) {
//         URL.revokeObjectURL(previewImage);
//       }
//     };
//   }, [previewImage]);

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       toast.error("Please select a valid image file");
//       return;
//     }

//     if (previewImage && previewImage.startsWith("blob:")) {
//       URL.revokeObjectURL(previewImage);
//     }

//     setSkillImage(file);
//     setPreviewImage(URL.createObjectURL(file));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!skillName.trim()) {
//       toast.error("Please enter a skill name");
//       return;
//     }

//     if (!skillImage) {
//       toast.error("Please upload a skill icon or image");
//       return;
//     }

//     if (!serverUrl) {
//       toast.error("Server URL is missing. Check your .env file.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const formData = new FormData();
//       formData.append("skillName", skillName.trim());
//       formData.append("skillLevel", String(skillLevel));
//       formData.append("skillImage", skillImage);

//       const response = await axios.post(
//         `${serverUrl}/api/skill/add`,
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       if (response?.data?.success) {
//         toast.success(response?.data?.message || "Skill added successfully");
//         setSkillName("");
//         setSkillLevel(75);
//         setSkillImage(null);
//         setPreviewImage(fallbackSkillImage);
//         fetchSkills();
//       } else {
//         toast.error(response?.data?.message || "Failed to add skill");
//       }
//     } catch (error) {
//       console.error("error in add skill:", error);
//       toast.error(error?.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteSkill = async (skillId) => {
//     if (!serverUrl) {
//       toast.error("Server URL is missing. Check your .env file.");
//       return;
//     }

//     setDeletingId(skillId);
//     try {
//       const response = await axios.delete(
//         `${serverUrl}/api/skill/delete/${skillId}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );

//       if (response.data.success) {
//         toast.success(response.data.message || "Skill deleted successfully");
//         await fetchSkills();
//       } else {
//         toast.error(response?.data?.message || "Failed to delete skill");
//       }
//     } catch (error) {
//       console.error("error in delete skill:", error);
//       toast.error(error?.response?.data?.message || "Something went wrong");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   useEffect(() => {
//     fetchSkills();
//   }, [fetchSkills]);

//   return (
//     <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">
//       {/* Header Banner */}
//       <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">
//         <div>
//           <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
//             <FiLayers className="h-3.5 w-3.5" aria-hidden="true" />
//             <span>Tech Stack &amp; Proficiency</span>
//           </div>
//           <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
//             Manage Skills
//           </h2>
//           <p className="mt-1 text-sm text-slate-400">
//             Add new technologies with proficiency levels or remove outdated skills.
//           </p>
//         </div>

//         <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
//           <span className="h-2 w-2 rounded-full bg-indigo-400" />
//           <span>Total Skills:</span>
//           <span className="font-semibold text-white">{skills?.length || 0}</span>
//         </div>
//       </div>

//       {/* Add Skill Form Card */}
//       <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">
//         <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
//           <FiPlusCircle className="h-4 w-4 text-indigo-400" aria-hidden="true" />
//           <h3 className="text-base font-semibold text-white">Add New Skill</h3>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
//             {/* Skill Image Preview & Upload */}
//             <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/90 bg-slate-950/50 p-5 text-center lg:col-span-4">
//               <img
//                 src={previewImage}
//                 alt="skill-image"
//                 className="h-20 w-20 rounded-xl border border-slate-700/80 bg-slate-900 object-contain p-2 shadow-md"
//               />

//               <label
//                 htmlFor="skill-image-upload"
//                 className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-slate-800"
//               >
//                 <FiUpload className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
//                 <span>{skillImage ? "Change Icon" : "Upload Icon"}</span>
//               </label>
//               <input
//                 id="skill-image-upload"
//                 type="file"
//                 accept="image/*"
//                 onChange={handleFileChange}
//                 className="sr-only"
//               />
//               <p className="mt-2 text-xs text-slate-500">
//                 SVG, PNG, JPG, or WebP recommended
//               </p>
//             </div>

//             {/* Skill Name & Proficiency Slider */}
//             <div className="flex flex-col justify-between space-y-5 lg:col-span-8">
//               <div>
//                 <label
//                   htmlFor="skill-name-input"
//                   className="mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase"
//                 >
//                   Skill Name
//                 </label>
//                 <div className="relative">
//                   <FiCode
//                     className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
//                     aria-hidden="true"
//                   />
//                   <input
//                     id="skill-name-input"
//                     type="text"
//                     placeholder="e.g. React.js, Node.js, Tailwind CSS"
//                     onChange={(e) => setSkillName(e.target.value)}
//                     value={skillName}
//                     className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
//                   />
//                 </div>
//               </div>

//               <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
//                 <div className="mb-2.5 flex items-center justify-between">
//                   <label
//                     htmlFor="skill-level-range"
//                     className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-300 uppercase"
//                   >
//                     <FiSliders className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
//                     <span>Proficiency Level</span>
//                   </label>
//                   <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
//                     {skillLevel}%
//                   </span>
//                 </div>

//                 <input
//                   id="skill-level-range"
//                   type="range"
//                   name="skillLevel"
//                   min="0"
//                   max="100"
//                   value={skillLevel}
//                   onChange={(e) => setSkillLevel(Number(e.target.value))}
//                   className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-indigo-600 focus:ring-2 focus:ring-indigo-500/40 focus:outline-none"
//                 />

//                 <div className="mt-2 flex justify-between text-[11px] text-slate-500">
//                   <span>Beginner (0%)</span>
//                   <span>Intermediate (50%)</span>
//                   <span>Expert (100%)</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end border-t border-slate-800/80 pt-4">
//             <button
//               type="submit"
//               disabled={loading}
//               className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-all duration-150 hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 focus:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//             >
//               <FiPlusCircle className="h-4 w-4" aria-hidden="true" />
//               <span>{loading ? "Adding Skill..." : "Add Skill"}</span>
//             </button>
//           </div>
//         </form>
//       </section>

//       {/* Existing Skills Grid */}
//       <section className="space-y-4">
//         <div className="flex items-center justify-between">
//           <h3 className="text-base font-semibold text-white sm:text-lg">
//             Your Skills
//           </h3>
//           <span className="text-xs text-slate-400">
//             {skills?.length || 0} item{(skills?.length || 0) === 1 ? "" : "s"}
//           </span>
//         </div>

//         {skills && skills.length > 0 ? (
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {skills.map((skill) => {
//               const level = Math.min(100, Math.max(0, Number(skill.skillLevel) || 0));
//               const isDeleting = deletingId === skill._id;

//               return (
//                 <div
//                   key={skill._id}
//                   className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/80 p-4 shadow-lg shadow-black/20 transition-all duration-150 hover:border-slate-700 hover:bg-slate-900"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex min-w-0 items-center gap-3">
//                       <img
//                         src={skill.skillImage || fallbackSkillImage}
//                         alt={skill.skillName || "skill-image"}
//                         className="h-12 w-12 shrink-0 rounded-xl border border-slate-700/80 bg-slate-950/80 object-contain p-1.5"
//                       />
//                       <div className="min-w-0">
//                         <h4 className="truncate text-sm font-semibold text-white">
//                           {skill.skillName}
//                         </h4>
//                         <p className="mt-0.5 text-xs font-medium text-indigo-400">
//                           {level}% Proficiency
//                         </p>
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => deleteSkill(skill._id)}
//                       disabled={isDeleting}
//                       aria-label={`Delete ${skill.skillName}`}
//                       title="Delete skill"
//                       className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       <FiTrash2 className="h-4 w-4" aria-hidden="true" />
//                     </button>
//                   </div>

//                   {/* Progress Bar */}
//                   <div className="mt-4">
//                     <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
//                       <div
//                         style={{ width: `${level}%` }}
//                         className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-300"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         ) : (
//           <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
//             <FiCode className="mb-2 h-8 w-8 text-slate-600" aria-hidden="true" />
//             <p className="text-sm font-medium text-slate-300">
//               No skills added yet
//             </p>
//             <p className="mt-1 text-xs text-slate-500">
//               Use the form above to add your first skill to your portfolio.
//             </p>
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default Skills;



import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";

import {
  FiCode,
  FiUpload,
  FiPlusCircle,
  FiTrash2,
  FiLayers,
  FiSliders,
} from "react-icons/fi";

import useFetchSkills from "../../../hooks/useFetchSkills.jsx";
import { removeSkill } from "../../redux/slices/userSlice.js";

const fallbackSkillImage =
  "https://th.bing.com/th?id=OIF.N94ii5Ftp6G9%2fPEVpDu%2f6Q&r=0&rs=1&pid=ImgDetMain&o=7&rm=3";

const Skills = () => {
  const dispatch = useDispatch();

  const fetchSkills = useFetchSkills();

  const { skills } = useSelector((state) => state.user);

  const token = useSelector((state) => state.user.token);

  const [previewImage, setPreviewImage] = useState(fallbackSkillImage);
  const [skillImage, setSkillImage] = useState(null);
  const [skillLevel, setSkillLevel] = useState(75);
  const [skillName, setSkillName] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const serverUrl = import.meta.env.VITE_SERVER_URL;

  // Clean up blob URLs
  useEffect(() => {
    return () => {
      if (previewImage && previewImage.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  // Handle image upload
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (previewImage && previewImage.startsWith("blob:")) {
      URL.revokeObjectURL(previewImage);
    }

    setSkillImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  // Add Skill
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!skillName.trim()) {
      toast.error("Please enter a skill name");
      return;
    }

    if (!skillImage) {
      toast.error("Please upload a skill icon or image");
      return;
    }

    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("skillName", skillName.trim());
      formData.append("skillLevel", String(skillLevel));
      formData.append("skillImage", skillImage);

      const response = await axios.post(
        `${serverUrl}/api/skill/add`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response?.data?.success) {
        toast.success(
          response.data.message || "Skill added successfully"
        );

        setSkillName("");
        setSkillLevel(75);
        setSkillImage(null);
        setPreviewImage(fallbackSkillImage);

        // Refresh skills from backend and update Redux
        await fetchSkills();

      } else {
        toast.error(
          response?.data?.message || "Failed to add skill"
        );
      }

    } catch (error) {
      console.error("Error in add skill:", error);

      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );

    } finally {
      setLoading(false);
    }
  };

  // Delete Skill
  const deleteSkill = async (skillId) => {
    if (!serverUrl) {
      toast.error("Server URL is missing. Check your .env file.");
      return;
    }

    if (deletingId) return;

    setDeletingId(skillId);

    try {
      const response = await axios.delete(
        `${serverUrl}/api/skill/delete/${skillId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {

        // IMPORTANT: Immediately remove skill from Redux
        dispatch(removeSkill(skillId));

        toast.success(
          response.data.message || "Skill deleted successfully!"
        );

      } else {
        toast.error(
          response.data.message || "Failed to delete skill"
        );
      }

    } catch (error) {
      console.error(
        "Error in delete skill:",
        error.response?.data || error.message
      );

      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );

    } finally {
      setDeletingId(null);
    }
  };

  // Fetch skills when component loads
  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-slate-100">

      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:p-6">

        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 text-xs font-medium text-indigo-300">
            <FiLayers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tech Stack &amp; Proficiency</span>
          </div>

          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Manage Skills
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Add new technologies with proficiency levels or remove outdated skills.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <span>Total Skills:</span>
          <span className="font-semibold text-white">
            {skills?.length || 0}
          </span>
        </div>

      </div>

      {/* Add Skill Form Card */}
      <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg shadow-black/20 sm:p-6">

        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-800 pb-3.5">
          <FiPlusCircle className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-white">
            Add New Skill
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

            {/* Skill Image Preview & Upload */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/90 bg-slate-950/50 p-5 text-center lg:col-span-4">

              <img
                src={previewImage}
                alt="skill-image"
                className="h-20 w-20 rounded-xl border border-slate-700/80 bg-slate-900 object-contain p-2 shadow-md"
              />

              <label
                htmlFor="skill-image-upload"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-slate-800"
              >
                <FiUpload className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                <span>
                  {skillImage ? "Change Icon" : "Upload Icon"}
                </span>
              </label>

              <input
                id="skill-image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />

              <p className="mt-2 text-xs text-slate-500">
                SVG, PNG, JPG, or WebP recommended
              </p>

            </div>

            {/* Skill Name & Proficiency Slider */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-8">

              <div>
                <label
                  htmlFor="skill-name-input"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-slate-300 uppercase"
                >
                  Skill Name
                </label>

                <div className="relative">
                  <FiCode
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                    aria-hidden="true"
                  />

                  <input
                    id="skill-name-input"
                    type="text"
                    placeholder="e.g. React.js, Node.js, Tailwind CSS"
                    onChange={(e) => setSkillName(e.target.value)}
                    value={skillName}
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">

                <div className="mb-2.5 flex items-center justify-between">
                  <label
                    htmlFor="skill-level-range"
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-300 uppercase"
                  >
                    <FiSliders className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                    <span>Proficiency Level</span>
                  </label>

                  <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
                    {skillLevel}%
                  </span>
                </div>

                <input
                  id="skill-level-range"
                  type="range"
                  name="skillLevel"
                  min="0"
                  max="100"
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-indigo-600 focus:ring-2 focus:ring-indigo-500/40 focus:outline-none"
                />

                <div className="mt-2 flex justify-between text-[11px] text-slate-500">
                  <span>Beginner (0%)</span>
                  <span>Intermediate (50%)</span>
                  <span>Expert (100%)</span>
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

              <span>
                {loading ? "Adding Skill..." : "Add Skill"}
              </span>
            </button>

          </div>

        </form>
      </section>

      {/* Existing Skills Grid */}
      <section className="space-y-4">

        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            Your Skills
          </h3>

          <span className="text-xs text-slate-400">
            {skills?.length || 0} item
            {(skills?.length || 0) === 1 ? "" : "s"}
          </span>
        </div>

        {skills && skills.length > 0 ? (

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {skills.map((skill) => {

              const level = Math.min(
                100,
                Math.max(0, Number(skill.skillLevel) || 0)
              );

              const isDeleting = deletingId === skill._id;

              return (
                <div
                  key={skill._id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/80 p-4 shadow-lg shadow-black/20 transition-all duration-150 hover:border-slate-700 hover:bg-slate-900"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div className="flex min-w-0 items-center gap-3">

                      <img
                        src={skill.skillImage || fallbackSkillImage}
                        alt={skill.skillName || "skill-image"}
                        className="h-12 w-12 shrink-0 rounded-xl border border-slate-700/80 bg-slate-950/80 object-contain p-1.5"
                      />

                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-semibold text-white">
                          {skill.skillName}
                        </h4>

                        <p className="mt-0.5 text-xs font-medium text-indigo-400">
                          {level}% Proficiency
                        </p>
                      </div>

                    </div>

                    <button
                      type="button"
                      onClick={() => deleteSkill(skill._id)}
                      disabled={isDeleting}
                      aria-label={`Delete ${skill.skillName}`}
                      title="Delete skill"
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-400 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-400 focus:ring-2 focus:ring-rose-500/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiTrash2 className="h-4 w-4" aria-hidden="true" />
                    </button>

                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">

                    <div className="h-2 w-full overflow-hidden rounded-lg bg-slate-800">

                      <div
                        style={{ width: `${level}%` }}
                        className="h-full rounded-lg bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-300"
                      />

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        ) : (

          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 px-6 py-12 text-center">

            <FiCode className="mb-2 h-8 w-8 text-slate-600" aria-hidden="true" />

            <p className="text-sm font-medium text-slate-300">
              No skills added yet
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Use the form above to add your first skill to your portfolio.
            </p>

          </div>

        )}

      </section>

    </div>
  );
};

export default Skills;
