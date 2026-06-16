function VolunteerForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
  };

  return (
    <section id="volunteer" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900">
            Become a Volunteer
          </h2>

          <p className="mt-4 text-gray-600">
            Join our mission and make a positive impact in society.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg"
        >
          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full border rounded-lg p-3"
              required
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Skills
            </label>

            <input
              type="text"
              placeholder="Teaching, Design, Programming..."
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium">
              Why do you want to volunteer?
            </label>

            <textarea
              rows="4"
              placeholder="Tell us about your motivation..."
              className="w-full border rounded-lg p-3"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Application
          </button>
        </form>

      </div>
    </section>
  );
}

export default VolunteerForm;