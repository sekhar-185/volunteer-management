import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";


import HeroSection from "../components/home/HeroSection";
import FeaturesSection from "../components/home/FeaturesSection";
//import UpcomingEvents from "../components/home/UpcomingEvents";
import HowItWorks from "../components/home/HowItWorks";
import CTASection from "../components/home/CTASection";

const Home = () => {
  return (
    <>
      <Navbar />

      <HeroSection />
      <FeaturesSection />

      <HowItWorks />
      <CTASection />

      <Footer />
    </>
  );
};

export default Home;

//<UpcomingEvents />
