import { Mail, MapPin, Phone, Instagram } from "lucide-react";

function Contact() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#004A7C] mb-4">
            Contact Us
          </h1>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Have questions about admissions, batches, or courses? Contact Team Focus today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
            <a href="tel:9350527054" className="flex items-center gap-4">
              <Phone className="text-[#004A7C]" />
              <span>9350527054</span>
            </a>

            <a href="mailto:info@teamfocus.in" className="flex items-center gap-4">
              <Mail className="text-[#004A7C]" />
              <span>info@teamfocus.in</span>
            </a>

            <div className="flex items-center gap-4">
              <MapPin className="text-[#004A7C]" />
              <span>Rewari, Haryana</span>
            </div>

            <a
              href="https://instagram.com/teamfocusrewari"
              target="_blank"
              className="flex items-center gap-4"
            >
              <Instagram className="text-[#004A7C]" />
              <span>@teamfocusrewari</span>
            </a>

            <a
              href="https://wa.me/919350527054?text=I want to enquire about Team Focus coaching"
              target="_blank"
              className="block text-center bg-[#FFCC00] text-[#004A7C] py-3 rounded-xl font-bold"
            >
              Message on WhatsApp
            </a>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden min-h-[350px]">
            <iframe

  src="https://maps.google.com/maps?q=Rewari%20Haryana&t=&z=13&ie=UTF8&iwloc=&output=embed"

  width="100%"

  height="100%"

  style={{ border: 0, minHeight: "350px" }}

  loading="lazy"

></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;