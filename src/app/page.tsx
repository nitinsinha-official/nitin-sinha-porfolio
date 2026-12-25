import { ModeProvider } from "@/context/ModeContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { HeroDesk } from "@/components/HeroDesk";
import { AboutChapters } from "@/components/AboutChapters";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ThreeDLab } from "@/components/ThreeDLab";
import { LeoVantageShowcase } from "@/components/LeoVantageShowcase";
import { WebProjectsShowcase } from "@/components/WebProjectsShowcase";
import { ContactTickets } from "@/components/ContactTickets";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <ModeProvider>
      <SmoothScroll>
        <Navbar />
        <main>
          <HeroDesk />
          <SkillsMatrix />
          <ThreeDLab />
          <LeoVantageShowcase />
          <WebProjectsShowcase />
          <AboutChapters />
          <ContactTickets />
        </main>
        <Footer />
      </SmoothScroll>
    </ModeProvider>
  );
}
