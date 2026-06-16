import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="NayePankh Foundation Logo"
            className="h-14 w-auto"
          />

          <div>
            <h1 className="text-xl font-bold text-blue-700">
              NayePankh Connect
            </h1>
            <p className="text-xs text-gray-500">
              Community & Volunteer Platform
            </p>
          </div>
        </div>

        {/* Links */}
        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li>
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
          </li>

          <li>
            <a href="#programs" className="hover:text-blue-600 transition">
              Programs
            </a>
          </li>

          <li>
            <a href="#volunteer" className="hover:text-blue-600 transition">
              Volunteer
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* CTA Button */}
        <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Join Us
        </button>

      </div>
    </nav>
  );
}

export default Navbar;