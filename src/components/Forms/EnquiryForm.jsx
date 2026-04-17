const EnquiryForm = () => {
  return (
    <div className="bg-white text-black p-6 rounded-xl shadow-lg">
      <h3 className="font-semibold mb-4">Enquire Now</h3>

      <input placeholder="Name" className="w-full mb-3 p-2 border rounded" />
      <input placeholder="Email" className="w-full mb-3 p-2 border rounded" />
      <input placeholder="Phone" className="w-full mb-3 p-2 border rounded" />

      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Submit
      </button>
    </div>
  );
};

export default EnquiryForm;