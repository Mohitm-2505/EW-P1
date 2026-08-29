import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Course = {
  id: string;
  name: string;
  description: string;
  subjects: string;
  duration: string;
  target_exam: string;
  fees?: string;
  status: boolean;
};

function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourses() {
      const { data, error } = await supabase
        .from("courses")
        .select("*");

        

      if (error) {
        console.error("Error fetching courses:", error.message);
      } else {
        setCourses(data || []);
      }

      setLoading(false);
    }

    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#004A7C] mb-4">
            Our Courses
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Choose the right program for your academic goal and start your
            preparation with expert guidance.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-gray-600">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-center text-gray-600">
            No courses available right now.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white shadow-xl"
              >
                <h2 className="text-2xl font-bold mb-3">{course.name}</h2>

                <p className="text-yellow-300 font-semibold mb-4">
                  {course.target_exam} • {course.duration}
                </p>

                <p className="text-white/90 mb-6 leading-relaxed">
                  {course.description}
                </p>

                {course.subjects && (
                  <ul className="space-y-3 mb-6">
                    {course.subjects.split(",").map((subject, index) => (
                      <li key={index}>✔ {subject.trim()}</li>
                    ))}
                  </ul>
                )}

                {course.fees && (
                  <p className="mb-6 font-semibold">
                    Fees: {course.fees}
                  </p>
                )}

                <a
                  href={`https://wa.me/919350527054?text=I want to know more about ${encodeURIComponent(
                    course.name
                  )}`}
                  target="_blank"
                  className="block text-center bg-white text-[#004A7C] py-3 rounded-xl font-bold hover:bg-[#FFCC00]"
                >
                  Enquire Now
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;