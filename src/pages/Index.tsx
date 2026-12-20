import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProfessionalSnapshot from "@/components/ProfessionalSnapshot";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import EngineeringLab from "@/components/EngineeringLab";
import Insights from "@/components/Insights";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <ProfessionalSnapshot />
        <Expertise />
        <Projects />
        <EngineeringLab />
        <Insights />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
