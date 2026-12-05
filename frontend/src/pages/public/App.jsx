
import Hero from "../../components/public/home/Hero";
import Headlines from "../../components/public/home/Headlines";
import GymShowcase from "../../components/public/home/GymShowcase";
import About from "../../components/public/about/About";
import Contact from "../../components/public/contact/Contact";
import FAQ from "../../components/public/faq/FAQ";
import Newsletter from "../../components/public/home/Newsletter";
import Schedule from "../../components/public/classes/Schedule";
import Facilities from "../../components/public/home/Facilities";
import ServicesSection from "../../components/public/home/ServicesSection";
import MembershipPlans from "../../components/public/membership/MembershipPlans";

function Home() {
  return (
    <>
      {/* Iman's Existing Home Components */}
      <Hero />
      {/* <Headlines /> */}
      <GymShowcase />
      <About />
      {/* <Headlines /> */}

      {/* Muneeba's Existing Home Components */}
      <Facilities />
      <ServicesSection />
      <MembershipPlans />

      {/* Your Home Components */}
      <Schedule />
      <Contact />
      <FAQ />
      <Newsletter />
    </>
  );
}

export default Home;
