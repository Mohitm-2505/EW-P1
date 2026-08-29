import {
  Phone,
  Mail,
  MapPin,
  Instagram,
} from "lucide-react";

function ContactSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#004A7C] to-[#003366]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="text-white">
            <span className="inline-block bg-[#FFCC00]/20 text-white px-4 py-2 rounded-full font-medium mb-4">
              Get In Touch
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Visit Our Campus
            </h2>

            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Come visit us and experience the Team Focus difference firsthand.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#FFCC00] rounded-xl p-3">
                  <MapPin className="w-6 h-6 text-[#004A7C]" />
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-1">
                    Campus Address
                  </h4>

                  <p className="text-blue-100">
                    Near Bus Stand, Rewari, Haryana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#FFCC00] rounded-xl p-3">
                  <Phone className="w-6 h-6 text-[#004A7C]" />
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-1">
                    Phone Number
                  </h4>

                  <a
                    href="tel:9350527054"
                    className="text-blue-100 text-xl font-bold hover:text-[#FFCC00]"
                  >
                    9350527054
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#FFCC00] rounded-xl p-3">
                  <Mail className="w-6 h-6 text-[#004A7C]" />
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-1">
                    Email
                  </h4>

                  <a
                    href="mailto:info@teamfocus.in"
                    className="text-blue-100 hover:text-[#FFCC00]"
                  >
                    info@teamfocus.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#FFCC00] rounded-xl p-3">
                  <Instagram className="w-6 h-6 text-[#004A7C]" />
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-1">
                    Instagram
                  </h4>

                  <a
                    href="https://instagram.com/teamfocusrewari"
                    target="_blank"
                    className="text-blue-100 hover:text-[#FFCC00]"
                  >
                    @teamfocusrewari
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              src="https://maps.google.com/maps?q=Rewari%20Haryana&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;