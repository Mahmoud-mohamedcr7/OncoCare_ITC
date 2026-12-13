import About from "../components/home/About";
import ConnectedRoles from "../components/home/ConnectedRoles";
import DashboardPreview from "../components/home/DashboardPreview";
import Features from "../components/home/Features";
import Hero from "../components/home/Hero";
import HowItWorks from "../components/home/HowItWorks";
import RoleCards from "../components/home/RoleCards";
import Team from "../components/home/Team";
import Privacy from "../components/home/Privacy";
import Faq from "../components/home/Faq";
import ContactBand from "../components/home/ContactBand";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Features />
      <ConnectedRoles />
      <HowItWorks />
      <RoleCards />
      <DashboardPreview />
      <Team />
      <Privacy />
      <Faq />
      <ContactBand />
    </main>
  );
}
