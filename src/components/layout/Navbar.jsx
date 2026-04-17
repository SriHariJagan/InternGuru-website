import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAVBAR_DATA } from "../../constants/navbarData";
import { createSlug } from "../../utils/createSlug";
import HireTalentModal from "../models/HireTalentModal";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [hireOpen, setHireOpen] = useState(false);

  const timeoutRef = useRef(null);

  // ✅ ESC close modal
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setHireOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Hover handlers
  const handleEnter = (key) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(key);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };

  // Routing
  const getLink = (key, item) => {
    const slug = createSlug(item);

    if (key === "courses") return `/courses/${slug}`;
    return `/${key}?category=${slug}`;
  };

  return (
    <>
      <nav className="bg-white border-b sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="/logo.png" // 👉 replace with your actual path
                alt="InternGuru Logo"
                className="h-12 w-25 object-contain"
              />
            </Link>
            
            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center gap-8">
              {Object.keys(NAVBAR_DATA).map((key) => {
                const menu = NAVBAR_DATA[key];

                return (
                  <div
                    key={key}
                    className="relative"
                    onMouseEnter={() => handleEnter(key)}
                    onMouseLeave={handleLeave}
                  >
                    <span className="flex items-center gap-1 cursor-pointer text-gray-700 hover:text-blue-600 font-medium transition">
                      {menu.title}
                      <ChevronDown size={14} />
                    </span>

                    <AnimatePresence>
                      {activeMenu === key && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 12 }}
                          className="absolute left-0 top-12 bg-white rounded-2xl p-6 grid gap-6 z-50"
                          style={{
                            gridTemplateColumns: `repeat(${menu.sections.length}, minmax(180px, 1fr))`,
                            width: `${menu.sections.length * 260}px`,
                            boxShadow:
                              "0 25px 50px rgba(0,0,0,0.08), 0 10px 25px rgba(0,0,0,0.05)",
                          }}
                        >
                          {menu.sections.map((section, i) => (
                            <div key={i}>
                              <h4 className="font-semibold mb-3 text-gray-900">
                                {section.heading}
                              </h4>

                              <ul className="space-y-2 text-sm">
                                {section.items.map((item, idx) => (
                                  <Link
                                    key={idx}
                                    to={getLink(key, item)}
                                    className="block text-gray-600 hover:text-blue-600 hover:translate-x-1 transition"
                                  >
                                    {item}
                                  </Link>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden md:flex items-center gap-5">
            {/* SEARCH */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="border border-gray-200 rounded-full px-4 py-1.5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search
                size={16}
                className="absolute left-3 top-2.5 text-gray-400"
              />
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-4">
              {/* ✅ HIRE BUTTON */}
              <button
                onClick={() => setHireOpen(true)}
                className="px-4 py-1.5 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition"
              >
                Hire Talent
              </button>

              <Link
                to="/login"
                className="px-4 py-1.5 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="px-5 py-1.5 text-sm font-semibold text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 hover:shadow-md active:scale-95 transition"
              >
                Register
              </Link>
            </div>
          </div>

          {/* MOBILE BUTTON */}
          <div className="md:hidden">
            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="md:hidden bg-white px-4 pb-4 shadow-lg overflow-hidden"
            >
              {Object.keys(NAVBAR_DATA).map((key) => {
                const menu = NAVBAR_DATA[key];

                return (
                  <div key={key}>
                    <button
                      onClick={() =>
                        setMobileDropdown(mobileDropdown === key ? null : key)
                      }
                      className="w-full flex justify-between items-center py-3 font-medium"
                    >
                      {menu.title}
                      <ChevronDown size={16} />
                    </button>

                    {mobileDropdown === key && (
                      <div className="pl-4 pb-2">
                        {menu.sections.map((section, i) => (
                          <div key={i} className="mb-3">
                            <p className="text-sm font-semibold text-gray-700 mb-1">
                              {section.heading}
                            </p>

                            {section.items.map((item, idx) => (
                              <Link
                                key={idx}
                                to={getLink(key, item)}
                                className="block text-sm text-gray-600 py-1"
                                onClick={() => setMobileOpen(false)}
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* ✅ MOBILE HIRE */}
              <button
                onClick={() => {
                  setHireOpen(true);
                  setMobileOpen(false);
                }}
                className="block w-full text-left py-2 text-blue-600 font-semibold"
              >
                Hire Talent
              </button>

              <Link to="/login" className="block py-2">
                Login
              </Link>

              <Link
                to="/signup"
                className="block py-2 text-blue-600 font-semibold"
              >
                Register
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ✅ MODAL */}
      <HireTalentModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </>
  );
};

export default Navbar;
