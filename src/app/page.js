import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InstitutionLogoCarousel from "@/components/InstitutionLogoCarousel";
import Icon from "@/components/Icon";
import ExpoJourneyTimeline from "@/components/ExpoJourneyTimeline";
import StudyDestinations from "@/components/StudyDestinations";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Audience from "@/components/Audience";
import LimitedSeats from "@/components/LimitedSeats";
import ScrollTop from "@/components/ScrollTop";

export default function Home() {
  return (
    <>      <Header />
      <main>
        <Hero />        
       <InstitutionLogoCarousel />     
        <Icon />                
       <ExpoJourneyTimeline />
       <Logo />
       <StudyDestinations />
        <Audience />
        <LimitedSeats />
        <Testimonials />
      </main>
      <Footer />
      <ScrollTop />
      </>
    
  );
}
