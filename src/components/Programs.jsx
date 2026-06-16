import {
  GraduationCap,
  HeartHandshake,
  Users,
} from "lucide-react";

function Programs() {
  const programs = [
    {
      icon: <GraduationCap size={40} />,
      title: "Education Support",
      description:
        "Providing learning resources, mentorship and educational opportunities.",
    },
    {
      icon: <HeartHandshake size={40} />,
      title: "Community Development",
      description:
        "Creating awareness campaigns and impactful social initiatives.",
    },
    {
      icon: <Users size={40} />,
      title: "Volunteer Network",
      description:
        "Connecting volunteers with meaningful opportunities.",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Our Programs
          </h2>

          <p className="mt-4 text-gray-600">
            Creating opportunities through education and community engagement.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl shadow-md hover:-translate-y-2 hover:shadow-xl transition"
            >
              <div className="text-blue-600 mb-4">
                {program.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {program.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {program.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Programs;