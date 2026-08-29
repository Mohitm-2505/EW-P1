function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#004A7C] mb-6">
            About Team Focus
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Team Focus is a trusted coaching institute for JEE, NEET, and
            Foundation courses, helping students achieve academic excellence
            with confidence and discipline.
          </p>
        </div>

        {/* Main Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20 max-w-5xl mx-auto">

          {/* Image */}
          <div className="flex justify-center">
            <img
              src="/uploads/upload_1.png"
              alt="Students"
              className="rounded-3xl shadow-2xl w-full max-w-md"
            />
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-3xl font-bold text-[#004A7C] mb-6 text-center md:text-left">
              Our Mission
            </h2>

            <p className="text-gray-700 mb-4 leading-relaxed">
              Our mission is to provide quality education with personal
              attention, expert guidance, and a competitive learning environment.
            </p>

            <p className="text-gray-700 mb-4 leading-relaxed">
              We focus on concept clarity, disciplined preparation, regular
              tests, and mentorship so students can perform confidently in
              competitive exams.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Over the years, Team Focus has earned the trust of students and
              parents through consistent results and dedicated support.
            </p>
          </div>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-5xl font-bold text-[#FFCC00] mb-3">
              5000+
            </h3>

            <p className="text-[#004A7C] font-semibold text-lg">
              Students Mentored
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-5xl font-bold text-[#FFCC00] mb-3">
              95%
            </h3>

            <p className="text-[#004A7C] font-semibold text-lg">
              Success Rate
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h3 className="text-5xl font-bold text-[#FFCC00] mb-3">
              10+
            </h3>

            <p className="text-[#004A7C] font-semibold text-lg">
              Years Experience
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default About;