import { Star } from "lucide-react";

function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      exam: "JEE Advanced - AIR 2450",
      content:
        "Team Focus transformed my preparation journey. The faculty guidance and test series were exceptional.",
      rating: 5,
    },
    {
      name: "Priya Verma",
      exam: "NEET - 680/720",
      content:
        "The personalized attention and doubt-clearing sessions made all the difference.",
      rating: 5,
    },
    {
      name: "Amit Kumar",
      exam: "Parent",
      content:
        "Regular updates and proper guidance gave us complete peace of mind.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-[#FFCC00]/20 text-[#004A7C] px-4 py-2 rounded-full font-medium mb-4">
            Success Stories
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#004A7C] mb-4">
            What Our Students Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#FFCC00] fill-[#FFCC00]"
                  />
                ))}
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <div className="font-bold text-[#004A7C]">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500">{testimonial.exam}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;