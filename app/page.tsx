import TransitRail from "@/components/TransitRail";
import CityRoad from "@/components/CityRoad";
import { site, siteUrl } from "@/lib/site";
import { Header, Hero, Ticker, Work, Experience, Skills, Testimonials, Play, About, Contact, Footer } from "@/components/sections";

const ld = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.fullName,
  jobTitle: site.role,
  url: siteUrl,
  image: `${siteUrl}${site.portrait}`,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: site.links.map((l) => l.href).filter((h) => !h.includes("wa.me")),
  knowsAbout: ["Full-stack development", "React", "Next.js", "React Native", "RAG and AI integration"],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <Hero />
        <CityRoad />
        <Ticker />
        <Work />
        <Experience />
        <Skills />
        <Testimonials />
        <Play />
        <About />
        <Contact />
      </main>
      <Footer />
      <TransitRail />
    </>
  );
}
