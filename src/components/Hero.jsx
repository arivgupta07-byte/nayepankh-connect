import logo from "../assets/logo.png";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 h-full">

        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[85vh]">

          {/* Left Side */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Empowering Communities
              Through Education &
              Volunteering
            </h1>

            <p className="mt-6 text-lg md:text-xl text-blue-100">
              Join NayePankh Foundation in creating opportunities
              for learning, awareness, and social impact.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
                Become a Volunteer
              </button>

              <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex justify-center">
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl">

              <img
                src={logo}
                alt="NayePankh"
                className="w-48 mx-auto"
              />

              <div className="grid grid-cols-3 gap-4 mt-8 text-center">

                <div>
                  <h3 className="text-3xl font-bold">500+</h3>
                  <p className="text-sm">Volunteers</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">1000+</h3>
                  <p className="text-sm">Students</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">50+</h3>
                  <p className="text-sm">Campaigns</p>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;