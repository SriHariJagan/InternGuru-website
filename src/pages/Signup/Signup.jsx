import { useState } from "react";
import { User, Mail, Lock, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [role, setRole] = useState("student");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Signup Data:", {
      role,
      ...form,
    });

    // 👉 API CALL HERE
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center mb-2">
          Create Account 🚀
        </h2>
        <p className="text-gray-500 text-center mb-6 text-sm">
          Join InternGuru and start your journey
        </p>

        {/* TOGGLE */}
        <div className="flex bg-gray-100 rounded-full p-1 mb-6">
          <button
            onClick={() => setRole("student")}
            className={`flex-1 py-2 text-sm rounded-full transition ${
              role === "student"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-600"
            }`}
          >
            Student
          </button>

          <button
            onClick={() => setRole("mentor")}
            className={`flex-1 py-2 text-sm rounded-full transition ${
              role === "mentor"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-600"
            }`}
          >
            Mentor
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NAME */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full border rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="email"
              placeholder={`Enter ${role} email`}
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="w-full border rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Create password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="w-full border rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className="w-full border rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* MENTOR EXTRA FIELD */}
          {role === "mentor" && (
            <div className="relative">
              <Briefcase
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Company / Organization"
                value={form.company}
                onChange={(e) => handleChange("company", e.target.value)}
                className="w-full border rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          )}

          {/* INFO */}
          {role === "mentor" && (
            <div className="bg-blue-50 text-blue-600 text-sm p-3 rounded-lg">
              Mentor accounts will be reviewed before activation.
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            Sign up as {role}
          </button>
        </form>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
