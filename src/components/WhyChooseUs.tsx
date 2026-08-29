import {
  Users,
  Award,
  BookOpen,
  Target,
  CheckCircle,
  Clock,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Faculty",
      description:
        "Highly qualified and experienced teachers for JEE and NEET preparation.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Proven Results",
      description:
        "Consistent success stories and top rankers every year.",
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Study Material",
      description:
        "Comprehensive notes, DPPs, and mock test series.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Personal Attention",
      description:
        "Small batches and individual doubt sessions.",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Regular Tests",
      description:
        "Performance analysis with weekly assessments.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Flexible Timings",
      description:
        "Morning and evening batches available.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-[#FFCC00]/20 text-[#004A7C] px-4 py-2 rounded-full font-medium mb-4">
            Our Strengths
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#004A7C] mb-4">
            Why Choose Team Focus?
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Experience the difference with our student-centered approach
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div className="bg-[#FFCC00]/20 rounded-xl p-4 w-fit mb-6 text-[#004A7C]">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-[#004A7C] mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
