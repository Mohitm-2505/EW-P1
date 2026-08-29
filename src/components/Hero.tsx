import { ArrowRight, Download, Star, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#004A7C] via-[#003366] to-[#002244]">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-400/30 rounded-full px-4 py-2 mb-6">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-medium">Success Starts Here!</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Turning Aspirations into <span className="text-[#FFCC00]">Achievements!</span>
            </h1>

            <p className="text-xl text-blue-100 mb-6">
              A Trust of Students & Parents
            </p>

            <p className="text-lg text-blue-200 mb-8 leading-relaxed">
              Premier coaching institute for JEE, NEET, and Foundation courses.
              Join successful students who achieved their dreams with Team Focus.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/919350527054?text=I want to enquire about Team Focus coaching courses"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 bg-[#FFCC00] text-[#004A7C] px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all"
              >
                Enroll Now
                <ArrowRight className="w-5 h-5" />
              </a>

              <button className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                <Download className="w-5 h-5" />
                Download Brochure
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="/uploads/upload_1.png"
              alt="Team Focus Students"
              className="rounded-3xl shadow-2xl border-4 border-white/20"
            />

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <div className="font-bold text-[#004A7C]">Admissions Open</div>
                  <div className="text-sm text-gray-600">Limited Seats!</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;