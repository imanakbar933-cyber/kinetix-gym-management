import ContactHero from "../../components/public/contact/ContactHero";
import ContactHighlights from "../../components/public/contact/ContactHighlights";
import ContactInfo from "../../components/public/contact/ContactInfo";
import ContactMap from "../../components/public/contact/ContactMap";


function Contact() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactMap />
      <ContactHighlights />
     
    </>
  );
}

export default Contact;