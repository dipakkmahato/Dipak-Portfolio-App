// import { Route, Routes } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import Home from './pages/adminPages/Home';
// import Login from './pages/adminPages/Login';
// import Register from './pages/adminPages/Register';
// import Dashboard from './pages/adminPages/Dashboard';
// import Profile from './pages/adminPages/Profile';
// import Skills from './pages/adminPages/Skills';
// import Projects from './pages/adminPages/Projects';
// import Experience from './pages/adminPages/Experience';
// import Education from './pages/adminPages/Education';
// import Service from './pages/adminPages/Service';
// import Reviews from './pages/adminPages/Reviews';
// import PortfolioHome from './pages/clientPages/PortfolioHome';
// import ProjectsClient from './pages/clientPages/Projects';
// import ServicesClient from './pages/clientPages/Services';

// const App = () => {
//   return (
//     <>
//       <Toaster />
//       <Routes>
//         <Route path="/admin" element={<Home />}>
//           <Route index element={<Dashboard />} />
//           <Route path="profile" element={<Profile />} />
//           <Route path="experience" element={<Experience />} />
//           <Route path="projects" element={<Projects />} />
//           <Route path="skills" element={<Skills />} />
//           <Route path="education" element={<Education />} />
//           <Route path="service" element={<Service />} />
//           <Route path="reviews" element={<Reviews />} />
//         </Route>

//         {/* Separate Routes */}
//         <Route path="/admin/login" element={<Login />} />
//         <Route path="/admin/register" element={<Register />} />
//         <Route path="/" element={<PortfolioHome />} />
//         <Route path="/projects" element={<ProjectsClient />} />
//         <Route path="/services" element={<ServicesClient />} />
//       </Routes>
//     </>
//   );
// };

// export default App;

import { Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import Home from './pages/adminPages/Home';
import Login from './pages/adminPages/Login';
import Dashboard from './pages/adminPages/Dashboard';
import Profile from './pages/adminPages/Profile';
import Skills from './pages/adminPages/Skills';
import Projects from './pages/adminPages/Projects';
import Experience from './pages/adminPages/Experience';
import Education from './pages/adminPages/Education';
import Service from './pages/adminPages/Service';
import Reviews from './pages/adminPages/Reviews';
import PortfolioHome from './pages/clientPages/PortfolioHome';
import ProjectsClient from './pages/clientPages/Projects';
import ServicesClient from './pages/clientPages/Services';

const AdminGuard = ({ children }) => {
  const reduxToken = useSelector((state) => state.user?.token);
  const token = reduxToken || localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route
          path="/admin"
          element={
            <AdminGuard>
              <Home />
            </AdminGuard>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="experience" element={<Experience />} />
          <Route path="projects" element={<Projects />} />
          <Route path="skills" element={<Skills />} />
          <Route path="education" element={<Education />} />
          <Route path="service" element={<Service />} />
          <Route path="reviews" element={<Reviews />} />
        </Route>

        {/* Admin Auth (Login only) */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/register" element={<Navigate to="/admin/login" replace />} />

        {/* Public Client Routes */}
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects" element={<ProjectsClient />} />
        <Route path="/services" element={<ServicesClient />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;