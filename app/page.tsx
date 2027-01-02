import { siteUrl } from "@/lib/site";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MembershipSection from "@/components/MembershipSection";
import TeamSection from "@/components/TeamSection";
import ChallengesSection from "@/components/ChallengesSection";
import type { ReactNode } from "react";

export const metadata = {
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
};

export default function Home() {
  return (
    <>
      <main className="flex min-h-screen flex-col items-center pb-8 text-text-primary">
        {/* START OF THE HOME SECTION */}
        <section id="home" className="min-h-[min(76svh,56rem)] w-full max-w-[128rem] flex flex-col items-center px-6 sm:px-10 lg:px-16">
          <HeroSection />
        </section>

        <HomeSection id="about" title="About Us">
          <AboutSection />
        </HomeSection>
        <HomeSection id="challenges" title="Monthly Challenges">
          <ChallengesSection />
        </HomeSection>
        <HomeSection id="membership" title="Membership">
          <MembershipSection />
        </HomeSection>
        <HomeSection id="team" title="Team">
          <TeamSection />
        </HomeSection>
      </main>
      <footer className="w-full">
        <Footer />
      </footer>
    </>
  );
}

function HomeSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`mx-auto flex w-full flex-col items-center px-6 py-10 sm:px-10 sm:py-12 lg:py-14 ${
        id === "about" ? "max-w-[96rem] lg:px-16" : "max-w-7xl lg:px-24"
      }`}
    >
      <h2
        id={`${id}-heading`}
        className="mb-6 text-center text-3xl font-bold tracking-tight sm:mb-9 sm:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
