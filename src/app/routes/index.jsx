import { Routes, Route } from "react-router-dom";

import Home from "../../pages/Home/Home";
import Jobs from "../../pages/Jobs/Jobs";
import Internships from "../../pages/Internships/Internships";
import Courses from "../../pages/Courses/Courses";
import Login from "../../pages/Login/Login";

import MainLayout from "../../components/layout/MainLayout";
import CourseList from "../../pages/Courses/CourseList";
import Signup from "../../pages/Signup/Signup";

const AppRoutes = () => {
  return (
    <Routes>
      {/* ✅ Public Layout (WITH Navbar + Footer) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/courses" element={<CourseList />} />
        <Route path="/courses/:slug" element={<Courses />} />
      </Route>

      {/* ❌ No Navbar/Footer */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
};

export default AppRoutes;
