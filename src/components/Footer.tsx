import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#002244] text-white py-10">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold">
            TEAM <span className="text-[#FFCC00]">FOCUS</span>
          </h2>
          <p className="text-blue-200 mt-3">
            Turning Aspirations into Achievements.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>
          <div className="flex flex-col gap-2 text-blue-200">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3">Contact</h3>
          <div className="space-y-2 text-blue-200">
            <p className="flex gap-2 items-center">
              <Phone size={16} /> 9350527054
            </p>
            <p className="flex gap-2 items-center">
              <Mail size={16} /> info@teamfocus.in
            </p>
            <p className="flex gap-2 items-center">
              <MapPin size={16} /> Rewari, Haryana
            </p>
            <p className="flex gap-2 items-center">
              <Instagram size={16} /> @teamfocusrewari
            </p>
          </div>
        </div>
      </div>

      <div className="text-center text-blue-300 text-sm mt-8 border-t border-white/10 pt-4">
        © 2025 Team Focus Coaching Institute. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;