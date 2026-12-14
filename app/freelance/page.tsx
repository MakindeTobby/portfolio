import type { Metadata } from "next";
import { Header, Footer, FreelanceIntro, Services, Packages, Process, FreelanceContact } from "@/components/sections";

export const metadata: Metadata = {
  title: "Freelance work",
  description: "Fixed-scope web, mobile, automation and AI projects for startups, growing businesses and agencies.",
  alternates: { canonical: "/freelance" },
};

export default function FreelancePage() {
  return (
    <>
      <Header />
      <main>
        <FreelanceIntro />
        <Services />
        <Packages />
        <Process />
        <FreelanceContact />
      </main>
      <Footer />
    </>
  );
}
