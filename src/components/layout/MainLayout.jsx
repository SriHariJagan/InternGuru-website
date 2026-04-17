import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";


const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <Outlet />   {/* 🔥 Pages will render here */}
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;