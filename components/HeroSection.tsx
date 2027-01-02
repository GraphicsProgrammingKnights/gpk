import { MEMBERSHIP } from "@/lib/membership";
import { FaInstagram, FaLinkedin, FaDiscord } from "react-icons/fa";
import AsciiHero from "./AsciiHero";

export default function HeroSection() {
  return (
    <section className="grid w-full min-w-0 flex-1 grid-cols-1 content-center items-center gap-6 py-8 text-text-primary sm:py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-2">
      {/* Left Column: Heading, Subheading, Button, and Icons */}
      <div className="flex min-w-0 flex-col gap-6">
        <h1 className="text-[clamp(2.4rem,1rem+4.25vw,7.5rem)] leading-[1.05] font-extrabold tracking-tight">
          Graphics Programming Knights
        </h1>
        <p className="max-w-xl text-balance text-base leading-relaxed text-text-secondary sm:text-lg lg:text-xl">
          University of Central Florida&apos;s Computer Graphics RSO
        </p>

        {/* Button and Icons Row */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={MEMBERSHIP.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent min-h-11 px-5 py-2 text-base font-medium text-text-primary transition-colors hover:bg-accent-light hover:text-page-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
          >
            Join Us
            <FaDiscord className="size-5" />
          </a>

          {/* Icons Row */}
          <div className="flex flex-row items-center gap-1 text-text-secondary">
            <a
              href="https://www.instagram.com/gpknights_"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center hover:text-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
            >
              <FaInstagram className="size-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/graphics-programming-knights/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center hover:text-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
            >
              <FaLinkedin className="size-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Keep the animated logo proportional to the available column width. */}
      <div className="order-first mx-auto aspect-square w-full max-w-72 sm:max-w-96 lg:order-last lg:max-w-[50rem]">
        <AsciiHero />
      </div>
    </section>
  );
}
