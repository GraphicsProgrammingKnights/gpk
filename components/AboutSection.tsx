import ImageCarousel, { type CarouselCard } from "./ImageCarousel";

/**
 * Static card data
 *  TODO: replace placeholderClass with a real images
 */
const CAROUSEL_CARDS: CarouselCard[] = [
  {
    title: "Shader Programming Workshop",
    caption: "Fall 2025 Workshop",
    fallbackClass: "bg-card-background",
    imageUrl: "/shader_programming_workshop.webp"
  },
  {
    title: "Ray-Marching Deep Dive",
    caption: "Spring 2025 Workshop",
    fallbackClass: "bg-accent/20",
    imageUrl: "/ray_marching_deepdive.webp"
  },
  {
    title: "Monthly Coding Challenge",
    caption: "October 2025",
    fallbackClass: "bg-card-border/40",
  },
  {
    title: "Industry Speaker: Real-Time Rendering",
    caption: "Fall 2025 Speaker Event",
    fallbackClass: "bg-accent/10",
  },
  {
    title: "End-of-Semester Social",
    caption: "December 2025",
    fallbackClass: "bg-card-background/80",
    imageUrl: "/end_of_semester_social.webp"
  },
];

export default function AboutSection() {
  return (
    <div className="grid w-full max-w-2xl items-center gap-8 lg:max-w-none lg:grid-cols-[2fr_3fr] lg:gap-12">
      <div className="space-y-5 text-pretty leading-relaxed">
        <p className="text-lg leading-relaxed sm:text-xl">
          Graphics Programming Knights (GPK) is a{" "}
          <a
            href="https://knightconnect.campuslabs.com/engage/organization/graphicsprogrammingknights"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent-light underline underline-offset-4 transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
          >
            UCF Registered Student Organization
          </a>{" "}
          for students interested in graphics programming, shaders, game development, and real-time rendering.
        </p>
        <p className="text-text-secondary">
          Learn new techniques in hands-on workshops, try them out in monthly coding
          challenges, and meet other graphics programmers at our socials.
        </p>
      </div>
      <ImageCarousel cards={CAROUSEL_CARDS} visibleCount={2} />
    </div>
  );
}
