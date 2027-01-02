import { FaRegCalendarAlt } from "react-icons/fa";

export interface ChallengeCardProps {
  name: string;
  desc: string;
  tags: string[];
  deadline: Date;
  announcementUrl?: string;
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function ChallengeCard({ name, desc, tags, deadline, announcementUrl }: ChallengeCardProps) {
  return (
    <div className="p-5 sm:p-8 lg:p-12 bg-card-background border border-card-border text-text-primary rounded-2xl hover:border-accent transition-all w-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div>
          <div className="px-5 py-1 bg-accent rounded-full w-fit">
            {monthNames[deadline.getMonth()] + " " + deadline.getFullYear()} Challenge
          </div>
          <p className="text-3xl sm:text-4xl font-bold pt-3 pb-2">
            {name}
          </p>
        </div>
        <div className="sm:text-end sm:shrink-0">
          <p className="flex items-center sm:justify-end gap-1.5 text-text-secondary">
            <FaRegCalendarAlt className="w-4 h-4" />
            Deadline
          </p>
          <p className="text-accent-light font-bold text-lg">
            {monthNames[deadline.getMonth()] + " " + deadline.getDate() + ", " + deadline.getFullYear()}
          </p>
        </div>
      </div>
      <p className="py-6 leading-8">{desc}</p>
      <div className="flex flex-wrap gap-2 pb-9">
        {tags.map((tag) => (
          <div
            className="px-3 py-1 text-text-primary bg-card-background border border-card-border rounded-xl w-fit hover:bg-accent-light hover:text-page-background hover:border-accent transition-all cursor-pointer"
            key={tag}
          >
            #{tag}
          </div>
        ))}
      </div>
      {announcementUrl?.trim() && (
        <a
          className="inline-block rounded-full bg-accent px-6 py-3 text-center font-medium transition-colors hover:bg-accent-light hover:text-page-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
          href={announcementUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Discord announcement
        </a>
      )}
    </div>
  );
}
