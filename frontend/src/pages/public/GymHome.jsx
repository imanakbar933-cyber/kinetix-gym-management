
import Newsletter from "../../components/public/home/Newsletter";
import Contact from "../../components/public/contact/Contact";
import Schedule from "../../components/public/classes/Schedule";
import Features from "../../components/public/home/Features";
import FAQ from "../../components/public/faq/FAQ";
import Exercises from "../../components/public/home/Exercises";
import AboutFAQ from "../../components/public/about/AbouFAQ";
import ClientStories from "../../components/public/home/Clientstories";
import TeamHeroSection from "../../components/public/team/TeamHeroSection";
import MembershipPlans from "../../components/public/membership/MembershipPlans";

function Home() {
  return (
    <div style={{ background: "#fefdfd", minHeight: "100vh" }}>
      <Schedule />
      <Contact />
      <FAQ />
      <Newsletter />
      <Exercises />
      <Features />
      <AboutFAQ />
      <Contact />
      <ClientStories />
      <TeamHeroSection />
      <MembershipPlans />
    </div>
  );
}

export default Home;
