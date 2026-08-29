import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-[#004A7C] text-center md:text-left">
          TEAM <span className="text-[#FFCC00]">FOCUS</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-medium text-[#004A7C]">
          <Link to="/" className="hover:text-yellow-500">
            Home
          </Link>

          <Link to="/about" className="hover:text-yellow-500">
            About
          </Link>

          <Link to="/courses" className="hover:text-yellow-500">
            Courses
          </Link>

          <Link to="/contact" className="hover:text-yellow-500">
            Contact
          </Link>
        </div>

        <a
          href="tel:9350527054"
          className="text-center bg-[#FFCC00] text-[#004A7C] px-5 py-2 rounded-full font-bold"
        >
          Enroll Now
        </a>
      </div>
    </nav>
  );
}

export default Navbar;