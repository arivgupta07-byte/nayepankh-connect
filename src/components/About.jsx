function About() {
  const stats = [
    {
      number: "500+",
      title: "Volunteers",
    },
    {
      number: "1000+",
      title: "Students Reached",
    },
    {
      number: "50+",
      title: "Awareness Campaigns",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            About Us
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            NayePankh Foundation is dedicated to empowering youth
            through education, volunteering, and community engagement.
            Our mission is to create opportunities that inspire growth,
            learning, and positive social impact.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition"
            >
              <h3 className="text-5xl font-bold text-blue-600">
                {stat.number}
              </h3>

              <p className="mt-3 text-gray-700 text-lg">
                {stat.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;