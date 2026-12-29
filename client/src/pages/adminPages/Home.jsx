import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from '../../components/adminComponents/Navbar';
import Footer from '../../components/adminComponents/Footer';
import Sidebar from '../../components/adminComponents/Sidebar';
import AdminLoader from '../../../utils/AdminLoader';
import useFetchUserData from '../../../hooks/useFetchUserData';
import useFetchEducation from '../../../hooks/useFetchEducation';
import useFetchExperience from '../../../hooks/useFetchExperience';
import useFetchProjects from '../../../hooks/useFetchProjects';
import useFetchReviews from '../../../hooks/useFetchReviews';
import useFetchServices from '../../../hooks/useFetchServices';
import useFetchSkills from '../../../hooks/useFetchSkills';

const Home = () => {
  useFetchUserData();

  const fetchEducation = useFetchEducation();
  const fetchExperience = useFetchExperience();
  const fetchProjects = useFetchProjects();
  const fetchReviews = useFetchReviews();
  const fetchServices = useFetchServices();
  const fetchSkills = useFetchSkills();

  const { userData, loading, token } = useSelector((state) => state.user);

  useEffect(() => {
    if (!token) return;
    fetchEducation();
    fetchExperience();
    fetchProjects();
    fetchReviews();
    fetchServices();
    fetchSkills();
  }, [
    token,
    fetchEducation,
    fetchExperience,
    fetchProjects,
    fetchReviews,
    fetchServices,
    fetchSkills,
  ]);

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  if (loading) {
    return <AdminLoader />;
  }

  if (!userData) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Home;