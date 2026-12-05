
import AboutHero from "../../components/public/about/AboutHero";
import InfoCards from "../../components/public/home/InfoCards";
import OurStory from "../../components/public/about/OurStory";
import Trainers from "../../components/public/trainers/Trainers";

// Your About Components
import Exercises from "../../components/public/home/Exercises";
import Features from "../../components/public/home/Features";
import AboutFAQ from "../../components/public/about/AbouFAQ";
// import ClientStories from "../components/Clientstories";

function About() {
  return (
    <>
      {/* Iman's Existing About Components */}
      <AboutHero />
      <OurStory />
      <InfoCards />
      <Trainers />

      {/* Your About Components */}
      <Exercises />
      <Features />
      <AboutFAQ />
      {/* <ClientStories /> */}
    </>
  );
}

export default About;
