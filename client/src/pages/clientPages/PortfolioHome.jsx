// import { useEffect } from "react";

// import { useSelector } from "react-redux";
// import { motion, useScroll, useSpring } from "motion/react";
// import useFetchEducation from "../../client/hooks/useFetchEducation";
// import useFetchExperiences from "../../client/hooks/useFetchExperiences";
// import useFetchProjects from "../../client/hooks/useFetchProjects";
// import useFetchReviews from "../../client/hooks/useFetchReviews";
// import useFetchServices from "../../client/hooks/useFetchServices";
// import useFetchSkills from "../../client/hooks/useFetchSkills";
// import useFetchUserData from "../../client/hooks/useFetchUserData";
// import Navbar from "../../components/clientComponents/Navbar";
// import HeroSection from "../../components/clientComponents/HeroSection";
// import ServicesSection from "../../components/clientComponents/ServicesSection";
// import ExperienceSection from "../../components/clientComponents/ExperienceSection";
// import EducationSection from "../../components/clientComponents/EducationSection";
// import AboutMe from "../../components/clientComponents/AboutMe";
// import ProjectsSection from "../../components/clientComponents/ProjectsSection";
// import Skills from "../../components/clientComponents/Skills";
// import ReviewsSection from "../../components/clientComponents/ReviewsSection";
// import Footer from "../../components/clientComponents/Footer";

// const SectionDivider = () => (
//   <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
//     <div className="h-px w-full bg-linear-to-r from-transparent via-slate-800/90 to-transparent" />
//   </div>
// );

// const PortfolioHome = () => {
//   const fetchEducation = useFetchEducation();
//   const fetchExperiences = useFetchExperiences();
//   const fetchProjects = useFetchProjects();
//   const fetchReviews = useFetchReviews();
//   const fetchServices = useFetchServices();
//   const fetchSkills = useFetchSkills();
//   const fetchUserData = useFetchUserData();

//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, {
//     stiffness: 180,
//     damping: 30,
//     restDelta: 0.001,
//   });

//   useEffect(() => {
//     fetchEducation();
//     fetchExperiences();
//     fetchProjects();
//     fetchReviews();
//     fetchServices();
//     fetchSkills();
//     fetchUserData();
//   }, [
//     fetchEducation,
//     fetchExperiences,
//     fetchProjects,
//     fetchReviews,
//     fetchServices,
//     fetchSkills,
//     fetchUserData,
//   ]);

//   const {
//     projects = [],
//     skills = [],
//     experiences = [],
//     educations = [],
//     services = [],
//     reviews = [],
//   } = useSelector((state) => state.user || {});

//   const hasServices = Array.isArray(services) && services.length > 0;
//   const hasExperiences = Array.isArray(experiences) && experiences.length > 0;
//   const hasEducations = Array.isArray(educations) && educations.length > 0;
//   const hasProjects = Array.isArray(projects) && projects.length > 0;
//   const hasSkills = Array.isArray(skills) && skills.length > 0;
//   const hasReviews = Array.isArray(reviews) && reviews.length > 0;

//   return (
//     <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
//       {/* Subtle Top Scroll Progress Bar */}
//       <motion.div
//         style={{ scaleX }}
//         aria-hidden="true"
//         className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-indigo-500 via-indigo-400 to-sky-400"
//       />

//       <Navbar />

//       <main className="w-full overflow-x-clip">
//         <HeroSection />

//         {hasServices && (
//           <>
//             <SectionDivider />
//             <ServicesSection />
//           </>
//         )}

//         {hasExperiences && (
//           <>
//             <SectionDivider />
//             <ExperienceSection />
//           </>
//         )}

//         <SectionDivider />
//         <AboutMe />

//         {hasEducations && (
//           <>
//             <SectionDivider />
//             <EducationSection />
//           </>
//         )}

//         {hasProjects && (
//           <>
//             <SectionDivider />
//             <ProjectsSection />
//           </>
//         )}

//         {hasSkills && (
//           <>
//             <SectionDivider />
//             <Skills />
//           </>
//         )}

//         {hasReviews && (
//           <>
//             <SectionDivider />
//             <ReviewsSection />
//           </>
//         )}
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default PortfolioHome;

import { useEffect } from "react";
import useFetchEducation from "../../../hooks/useFetchEducation";
import useFetchExperience from "../../../hooks/useFetchExperience";
import useFetchProjects from "../../../hooks/useFetchProjects";
import useFetchReviews from "../../../hooks/useFetchReviews";
import useFetchServices from "../../../hooks/useFetchServices";
import useFetchSkills from "../../../hooks/useFetchSkills";
import useFetchUserData from "../../../hooks/useFetchUserData";
import Navbar from "../../components/clientComponents/Navbar";
import HeroSection from "../../components/clientComponents/HeroSection";
import ServicesSection from "../../components/clientComponents/ServicesSection";
// cSpell:ignore Experiencesection
import ExperienceSection from "../../components/clientComponents/Experiencesection";
// cSpell:ignore Educationsection
import EducationSection from "../../components/clientComponents/Educationsection";
import AboutMe from "../../components/clientComponents/AboutMe";
import ProjectsSection from "../../components/clientComponents/ProjectsSection";
import ReviewsSection from "../../components/clientComponents/ReviewsSection";
import Footer from "../../components/clientComponents/Footer";
import { useSelector } from "react-redux";
import Skills from "../../components/clientComponents/Skills";

// const PortfolioHome = () => {

//   const fetchEducation = useFetchEducation();
//   const fetchExperience = useFetchExperience();
//   const fetchProjects = useFetchProjects();
//   const fetchReviews = useFetchReviews();
//   const fetchServices = useFetchServices();
//   const fetchSkills = useFetchSkills();
//   const fetchUserData = useFetchUserData();

//   useEffect(() => {
//     fetchEducation();
//     fetchExperience();
//     fetchProjects();
//     fetchReviews();
//     fetchServices();
//     fetchSkills();
//     fetchUserData();
//   }, [
//     fetchEducation,
//     fetchExperience,
//     fetchProjects,
//     fetchReviews,
//     fetchServices,
//     fetchSkills,
//     fetchUserData,
//   ]);

//   const { projects, skills, experiences, educations, services, reviews } =
//     useSelector((state) => state.user);
//   return (
//     <div className="bg-white text-black">
//       <Navbar />
//       <HeroSection />
//       {services.length > 0 && <ServicesSection />}
//       {experiences.length > 0 && <ExperienceSection />}
//       <AboutMe />
//       {educations.length > 0 && <EducationSection />}
//       {projects.length > 0 && <ProjectsSection />}
//       {skills.length > 0 && <Skills />}
//       {reviews.length > 0 && <ReviewsSection />}
//       <Footer />
//     </div>
//   );
// };

// export default PortfolioHome;

const PortfolioHome = () => {
  const fetchEducation = useFetchEducation();
  const fetchExperience = useFetchExperience();
  const fetchProjects = useFetchProjects();
  const fetchReviews = useFetchReviews();
  const fetchServices = useFetchServices();
  const fetchSkills = useFetchSkills();

  // Automatically fetch user data
  useFetchUserData();

  useEffect(() => {
    fetchEducation();
    fetchExperience();
    fetchProjects();
    fetchReviews();
    fetchServices();
    fetchSkills();
  }, [
    fetchEducation,
    fetchExperience,
    fetchProjects,
    fetchReviews,
    fetchServices,
    fetchSkills,
  ]);

  const {
    projects,
    skills,
    experiences,
    educations,
    services,
    reviews,
  } = useSelector((state) => state.user);

  return (
    <div className="bg-white text-black">
      <Navbar />
      <HeroSection />
      {services.length > 0 && <ServicesSection />}
      {experiences.length > 0 && <ExperienceSection />}
      <AboutMe />
      {educations.length > 0 && <EducationSection />}
      {projects.length > 0 && <ProjectsSection />}
      {skills.length > 0 && <Skills />}
      {reviews.length > 0 && <ReviewsSection />}
      <Footer />
    </div>
  );
};

export default PortfolioHome;