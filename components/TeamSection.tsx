import Image from "next/image";

// defining the type for team members
type TeamMember = {
  name: string;
  title: string;
  memberSince: string;
  pfpSrc: string;
  linkedinUrl: string;
  isOfficer: boolean; // true if officer, false if regular member for dividing the team into two sections
};

// all of the gpk members with their info :D
const teamMembers: TeamMember[] = [
  {
    name: "Alejandro Jaimes",
    title: "President",
    memberSince: "Summer 2025",
    pfpSrc: "/teampics/alejandro.webp",
    linkedinUrl: "https://www.linkedin.com/in/alejandro-jaimes-coco/",
    isOfficer: true,
  },
  {
    name: "Nathan Josue",
    title: "Vice President",
    memberSince: "Summer 2026",
    pfpSrc: "/teampics/nathan.webp",
    linkedinUrl: "https://www.linkedin.com/in/nathan-josue/",
    isOfficer: true,
  },
  {
    name: "Andres Ortiz",
    title: "Secretary",
    memberSince: "Summer 2026",
    pfpSrc: "/teampics/andres.webp", 
    linkedinUrl: "https://www.linkedin.com/in/andresortizmachado/",
    isOfficer: true,
  },
  {
    name: "Kevin Li",
    title: "Treasurer",
    memberSince: "Summer 2026",
    pfpSrc: "/teampics/kevin.webp",
    linkedinUrl: "https://www.linkedin.com/in/kevin-li7673/",
    isOfficer: true,
  },
  {
    name: "Sebastian Noel",
    title: "Dev Lead",
    memberSince: "Summer 2025",
    pfpSrc: "/teampics/sebastian.webp",
    linkedinUrl: "https://www.linkedin.com/in/sebastian-noel-ucf/",
    isOfficer: true,
  },
  {
    name: "Stevin George",
    title: "Outreach Lead",
    memberSince: "Summer 2026",
    pfpSrc: "/teampics/stevin.webp",
    linkedinUrl: "https://www.linkedin.com/in/georgestevin/",
    isOfficer: true,
  },
  {
    name: "Alex Da Vera Cruz",
    title: "Workshops Director",
    memberSince: "Summer 2025",
    pfpSrc: "/teampics/alex.webp",
    linkedinUrl: "https://www.linkedin.com/in/alex-da-vera-cruz-a68473264/",
    isOfficer: true,
  },
  {
    name: "Abigail Loken",
    title: "Dev Team Member",
    memberSince: "Summer 2026",
    pfpSrc: "", // replace this with your pic pls, teampics/ (enter path to your photo)
    linkedinUrl: "https://www.linkedin.com/in/abigail-loken-693ba9387/",
    isOfficer: false,
  },
  {
    name: "Alvaro Canseco-Martinez",
    title: "Dev Team Member",
    memberSince: "Summer 2026",
    pfpSrc: "/teampics/alvaro.webp",
    linkedinUrl: "https://www.linkedin.com/in/alvaro-canseco-martinez/",
    isOfficer: false,
  },
  {
    name: "Ethan Fu",
    title: "Dev Team Member",
    memberSince: "Summer 2026",
    pfpSrc: "", // replace this with your pic pls, teampics/ (enter path to your photo)
    linkedinUrl: "https://www.linkedin.com/in/ethan-fu-/",
    isOfficer: false,
  },
  {
    name: "Jeremy Whatts Rodriguez",
    title: "Dev Team Member",
    memberSince: "Summer 2026",
    pfpSrc: "", // replace this with your pic pls, teampics/ (enter path to your photo)
    linkedinUrl: "https://www.linkedin.com/in/jeremy-whatts/",
    isOfficer: false,
  },
  {
    name: "Nicole Bustos",
    title: "Dev Team Member",
    memberSince: "Summer 2026",
    pfpSrc: "/teampics/nicole.webp",
    linkedinUrl: "https://www.linkedin.com/in/nicolebustos/",
    isOfficer: false,
  },
  {
    name: "Zeeshan Memon",
    title: "Dev Team Member",
    memberSince: "Summer 2026",
    pfpSrc: "", // replace this with your pic pls, teampics/ (enter path to your photo)
    linkedinUrl: "https://www.linkedin.com/in/memon-zeeshan/",
    isOfficer: false,
  },
];

// The auto hint uses the rendered width for lazy images. The fallback follows
// the column count, gaps and maximum portrait width in each group.
const officerSizes =
  "auto, (min-width: 64rem) min(18rem, calc((100vw - 15rem) / 3)), (min-width: 40rem) min(18rem, calc(50vw - 3.25rem)), min(18rem, calc(100vw - 3rem))";
const developerSizes =
  "auto, (min-width: 80rem) 12.4rem, (min-width: 64rem) calc((100vw - 16.5rem) / 4), (min-width: 48rem) min(16rem, calc((100vw - 8rem) / 3)), min(16rem, calc(100vw - 3rem))";

export default function TeamSection() {
  return (
    <div className="flex w-full flex-col gap-14">
      <TeamGrid label="Officers" members={teamMembers.filter((member) => member.isOfficer)} />
      <TeamGrid label="Dev Team" members={teamMembers.filter((member) => !member.isOfficer)} />
    </div>
  );
}

function TeamGrid({ label, members }: { label: string; members: TeamMember[] }) {
  return (
    <div>
      <h3 className="flex items-center gap-4 text-sm font-bold uppercase tracking-[0.2em] text-accent-light">
        <span className="h-px flex-1 bg-linear-to-r from-transparent to-accent-light/60" />
        {label}
        <span className="h-px flex-1 bg-linear-to-l from-transparent to-accent-light/60" />
      </h3>
      <ul className="mt-7 flex flex-col items-center justify-center gap-6 sm:flex-row sm:flex-wrap sm:items-stretch">
        {members.map((member) => (
          <li
            key={member.name}
            className={member.isOfficer
              ? "w-full max-w-72 sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
              : "w-full max-w-64 md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)] xl:w-[calc((100%-6rem)/5)]"}
          >
            <TeamCard member={member} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-card-background">
      <div className="relative aspect-square w-full overflow-hidden rounded-t-2xl">
        {member.pfpSrc ? (
          <Image
            src={member.pfpSrc}
            alt=""
            fill
            sizes={member.isOfficer ? officerSizes : developerSizes}
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full items-center justify-center bg-linear-to-br from-accent via-card-border to-card-background text-5xl font-bold tracking-tight text-text-primary"
          >
            {getInitials(member.name)}
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent via-card-background/35 to-card-background" />
      </div>
      <div className={`flex flex-1 flex-col px-4 pb-2 pt-1 ${member.isOfficer ? "sm:px-5 sm:pb-3" : ""}`}>
        <p className={`text-balance wrap-anywhere font-semibold leading-tight text-white ${member.isOfficer ? "text-xl" : "text-base"}`}>
          {member.name}
        </p>
        <div className="mt-auto flex min-h-11 items-center justify-between gap-1">
          <p className="wrap-anywhere text-sm text-text-primary">{member.title}</p>
          {member.linkedinUrl && (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name}'s LinkedIn`}
              className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
            >
              <LinkedInIcon />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// in the case where theres no pfp, adds initials
function getInitials(name: string): string {
  return name
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// linkedin icon svg
function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}