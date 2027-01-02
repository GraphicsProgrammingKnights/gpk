import { FaDiscord } from "react-icons/fa";
import { MEMBERSHIP } from "@/lib/membership";
import ChallengeCard, { type ChallengeCardProps } from "./ChallengeCard";

// Pass a challenge when the next prompt is announced. Omit it between rounds.
export default function ChallengesSection({ challenge }: { challenge?: ChallengeCardProps }) {
  return (
    <div className="flex w-full flex-col items-center gap-7 wrap-anywhere">
      {challenge ? (
        <ChallengeCard {...challenge} />
      ) : (
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 size-32 max-w-full motion-safe:animate-[spin_36s_linear_infinite] sm:size-40">
            <svg
              aria-hidden="true"
              viewBox="-64 -64 128 128"
              className="size-full text-accent-light"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
            >
              {Array.from({ length: 24 }, (_, index) => (
                <ellipse
                  key={index}
                  cx="16"
                  rx="44"
                  ry="21"
                  transform={`rotate(${index * 15})`}
                />
              ))}
            </svg>
          </div>
          <h3 className="text-balance text-2xl font-bold sm:text-3xl">
            The next challenge is coming soon.
          </h3>
          <p className="mt-3 max-w-md text-pretty leading-relaxed text-text-secondary">
            Join our Discord to hear about upcoming graphics programming challenges
            and share your work with the community.
          </p>
        </div>
      )}
      <a
        href={MEMBERSHIP.discordInvite}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium transition-colors hover:bg-accent-light hover:text-page-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
      >
        <FaDiscord aria-hidden="true" className="size-5" />
        Join Discord
      </a>
    </div>
  );
}
