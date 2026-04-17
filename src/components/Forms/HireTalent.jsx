import { useState } from "react";

const HireTalent = () => {
  const [form, setForm] = useState({
    companyName: "",
    website: "",
    contactName: "",
    role: "",
    skills: "",
    experience: "",
    jobType: "full-time",
    workMode: "remote",
    location: "",
    salary: "",
    hires: 1,
    startDate: "",
    urgency: "normal",
    email: "",
    phone: "",
    description: "",
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Hire Request:", form);
    // 👉 send to backend
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold mb-6">
          Hire Top Talent 🚀
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* COMPANY INFO */}
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">
              Company Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Company Name"
                className="input"
                onChange={(e) => handleChange("companyName", e.target.value)}
              />
              <input
                placeholder="Website"
                className="input"
                onChange={(e) => handleChange("website", e.target.value)}
              />
              <input
                placeholder="Contact Person"
                className="input"
                onChange={(e) => handleChange("contactName", e.target.value)}
              />
            </div>
          </div>

          {/* JOB DETAILS */}
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">
              Job Requirements
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Role (Frontend Developer)"
                className="input"
                onChange={(e) => handleChange("role", e.target.value)}
              />

              <input
                placeholder="Skills (React, Node, etc)"
                className="input"
                onChange={(e) => handleChange("skills", e.target.value)}
              />

              <select
                className="input"
                onChange={(e) => handleChange("experience", e.target.value)}
              >
                <option value="">Experience Level</option>
                <option>Fresher</option>
                <option>1-3 years</option>
                <option>3-5 years</option>
                <option>5+ years</option>
              </select>

              <select
                className="input"
                onChange={(e) => handleChange("jobType", e.target.value)}
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="internship">Internship</option>
                <option value="contract">Contract</option>
              </select>
            </div>
          </div>

          {/* WORK DETAILS */}
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">
              Work Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <select
                className="input"
                onChange={(e) => handleChange("workMode", e.target.value)}
              >
                <option value="remote">Remote</option>
                <option value="onsite">Onsite</option>
                <option value="hybrid">Hybrid</option>
              </select>

              <input
                placeholder="Location"
                className="input"
                onChange={(e) => handleChange("location", e.target.value)}
              />

              <input
                placeholder="Salary / Budget"
                className="input"
                onChange={(e) => handleChange("salary", e.target.value)}
              />

              <input
                type="number"
                placeholder="Number of hires"
                className="input"
                onChange={(e) => handleChange("hires", e.target.value)}
              />
            </div>
          </div>

          {/* TIMELINE */}
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">
              Hiring Timeline
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="date"
                className="input"
                onChange={(e) => handleChange("startDate", e.target.value)}
              />

              <select
                className="input"
                onChange={(e) => handleChange("urgency", e.target.value)}
              >
                <option value="normal">Normal</option>
                <option value="urgent">Urgent</option>
                <option value="immediate">Immediate</option>
              </select>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">
              Contact Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Email"
                className="input"
                onChange={(e) => handleChange("email", e.target.value)}
              />
              <input
                placeholder="Phone"
                className="input"
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>
          </div>

          {/* DESCRIPTION */}
          <textarea
            placeholder="Job description..."
            className="input w-full h-28"
            onChange={(e) => handleChange("description", e.target.value)}
          />

          {/* SUBMIT */}
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition shadow-md">
            Submit Hiring Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default HireTalent;