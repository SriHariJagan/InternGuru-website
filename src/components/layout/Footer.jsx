import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* TOP GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* BRAND */}
          <div>

            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="/logo.png" // 👉 replace with your actual path
                alt="InternGuru Logo"
                className="h-12 w-25 object-contain"
              />
            </Link>
            
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Your one-stop platform for internships, jobs, and career-building
              programs.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-3 mt-4">
              <SocialIcon icon={<FaFacebookF />} />
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaLinkedinIn />} />
            </div>
          </div>

          {/* STUDENTS */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Students</h3>
            <FooterLink to="/internships" label="Internships" />
            <FooterLink to="/jobs" label="Jobs" />
            <FooterLink to="/courses" label="Courses" />
            <FooterLink to="/login" label="Login" />
          </div>

          {/* EMPLOYERS */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Employers</h3>
            <FooterLink to="#" label="Post Jobs" />
            <FooterLink to="#" label="Hire Talent" />
            <FooterLink to="#" label="Partnerships" />
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>

            <div className="flex items-center gap-2 text-sm mb-2">
              <Mail size={16} />
              <span>support@internguru.com</span>
            </div>

            <div className="flex items-center gap-2 text-sm mb-2">
              <Phone size={16} />
              <span>+91 99999 99999</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <MapPin size={16} />
              <span>India</span>
            </div>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-white font-semibold">
              Subscribe to our newsletter
            </h4>
            <p className="text-sm text-gray-400">
              Get latest jobs, internships & updates
            </p>
          </div>

          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-lg bg-gray-900 border border-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-r-lg text-white text-sm font-medium transition">
              Subscribe
            </button>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} InternGuru. All rights reserved.</p>

          <div className="flex gap-4 mt-3 md:mt-0">
            <span className="hover:text-white cursor-pointer transition">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer transition">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

/* 🔹 REUSABLE COMPONENTS */

const FooterLink = ({ to, label }) => (
  <Link
    to={to}
    className="block text-sm text-gray-400 hover:text-white mb-2 transition"
  >
    {label}
  </Link>
);

const SocialIcon = ({ icon, link }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 bg-gray-800 hover:bg-blue-600 rounded-full cursor-pointer transition"
  >
    {icon}
  </a>
);
