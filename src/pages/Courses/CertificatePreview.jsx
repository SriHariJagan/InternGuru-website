const CertificatePreview = ({ certificate }) => {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT */}
        <div>
          <h2 className="text-3xl font-semibold mb-4">
            Earn Industry Recognized Certificate
          </h2>
          <p className="text-gray-600 mb-6">
            Showcase your skills with a professional certificate that boosts your resume and career opportunities.
          </p>

          <ul className="space-y-2 text-gray-700">
            <li>✔ Verified certificate</li>
            <li>✔ Shareable on LinkedIn</li>
            <li>✔ Recognized by companies</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="relative">
          <img
            src={certificate}
            alt="certificate"
            className="rounded-xl shadow-xl border"
          />

          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-xl bg-blue-500/10 blur-2xl -z-10"></div>
        </div>

      </div>
    </section>
  );
};

export default CertificatePreview;