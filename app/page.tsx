import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MembershipSection from "@/components/MembershipSection";
import TeamSection from "@/components/TeamSection";
import ChallengesSection from "@/components/ChallengesSection"

export default function Home() {
  return (
    <>
      <main className="flex min-h-screen flex-col items-center justify-between pb-24 text-text-primary">
        {/* START OF THE HOME SECTION */}
        <section id="home" className="min-h-[calc(100svh-4rem)] w-full max-w-[128rem] flex flex-col items-center px-6 sm:px-10 lg:px-16">
          <HeroSection />
        </section>

        {/* START OF THE ABOUT SECTION */}
        <section id="about" className="min-h-screen w-full max-w-7xl flex flex-col items-center px-6 sm:px-10 lg:px-24">
          <h2 className="py-12 text-center text-3xl font-bold sm:py-16 sm:text-4xl">
            About Us
          </h2>
          <AboutSection />
        </section>

        {/* START OF THE CHALLENGES SECTION */}
        <section id="challenges" className="min-h-screen w-full max-w-7xl flex flex-col items-center px-6 sm:px-10 lg:px-24">
          <h2 className="py-12 text-center text-3xl font-bold sm:py-16 sm:text-4xl">
            Monthly Challenges
          </h2>
          <ChallengesSection />
        </section>

        {/* START OF THE MEMBERSHIP SECTION */}
        <section id="membership" className="min-h-screen w-full max-w-7xl flex flex-col items-center px-6 sm:px-10 lg:px-24">
          <h2 className="py-12 text-center text-3xl font-bold sm:py-16 sm:text-4xl">
            Membership
          </h2>
          <MembershipSection />
        </section>

        {/* START OF THE TEAM SECTION */}
        <section id="team" className="min-h-screen w-full max-w-7xl flex flex-col items-center px-6 sm:px-10 lg:px-24">
          <h2 className="py-12 text-center text-3xl font-bold sm:py-16 sm:text-4xl">
            Team
          </h2>
          <TeamSection />
        </section>
      </main>
      <footer className="w-full">
        <Footer />
      </footer>
    </>
  );
}
