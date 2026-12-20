import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProfessionalSnapshot from "@/components/ProfessionalSnapshot";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import KnowledgeHubPreview from "@/components/KnowledgeHubPreview";
import EngineeringLab from "@/components/EngineeringLab";
import Insights from "@/components/Insights";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative isolate min-h-screen bg-background">
      <div className="tech-flow-background" aria-hidden="true" />
      <div className="relative z-10">
        <Navigation />
        <main>
          <Hero />
          <ProfessionalSnapshot />
          <Expertise />
          <Projects />
          <KnowledgeHubPreview />
          <EngineeringLab />
          <Insights />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
