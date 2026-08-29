function CourseCard() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-[#004A7C] mb-10">
          Our Courses
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-blue-600 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">JEE</h3>
            <p>Complete preparation for JEE Main & Advanced.</p>
          </div>

          <div className="bg-green-600 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">NEET</h3>
            <p>Medical entrance coaching with expert faculty.</p>
          </div>

          <div className="bg-purple-600 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Foundation</h3>
            <p>Strong basics for classes 8th to 12th.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseCard;