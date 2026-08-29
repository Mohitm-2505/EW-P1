import Hero from "../components/Hero";
import CourseCard from "../components/CourseCard";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";

function Home() {
  return (
    <div>
      <Hero />
      <CourseCard />
      <WhyChooseUs />
      <Testimonials />
      <ContactSection />
    </div>
  );
}

export default Home;