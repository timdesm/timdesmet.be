import Header from "@/components/headers/Header";
import Logo from "@/components/headers/Logo";
import About from "@/components/home/About";
import Approach from "@/components/home/Approach";
import Capabilities from "@/components/home/Capabilities";
import Contact from "@/components/home/Contact";
import EngagementModels from "@/components/home/EngagementModels";
import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import TechnicalDepth from "@/components/home/TechnicalDepth";
import { mainNavigation, siteMeta, technicalGroups } from "@/data/homepage";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tim De Smet",
  url: siteMeta.url,
  jobTitle: "Technical Product & Innovation Lead",
  description: siteMeta.description,
  image: `${siteMeta.url}/img/favicon/web-app-manifest-512x512.png`,
  email: siteMeta.email,
  telephone: siteMeta.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antwerp",
    addressCountry: "BE",
  },
  knowsAbout: technicalGroups.flatMap((group) => group.items),
};

export default function Page() {
  return (
    <>
      <Header menuItems={mainNavigation} />
      <Logo />
      <main id="page-content" className="page-content positioning-home">
        <Hero />
        <SelectedWork />
        <Capabilities />
        <Approach />
        <EngagementModels />
        <TechnicalDepth />
        <About />
        <Contact />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
