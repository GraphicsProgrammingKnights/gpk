import { FaArrowRight, FaCheck, FaDiscord, FaTshirt } from "react-icons/fa";
import { MEMBERSHIP } from "@/lib/membership";

function DuesNotice() {
  return (
    <div
      id="dues-notice"
      className="relative col-start-1 row-start-1 mx-3 my-6 flex max-w-sm scroll-mt-[max(3rem,50svh-13rem)] flex-col items-center self-center justify-self-center rounded-2xl border border-card-border bg-card-background/95 px-5 py-6 text-center shadow-2xl sm:px-8"
    >
      <FaTshirt aria-hidden="true" className="mb-4 h-9 w-9 text-accent-light" />
      <h3 className="text-2xl font-bold sm:text-3xl">Dues are paused</h3>
      <p className="mt-3 max-w-sm leading-relaxed text-text-secondary">
        {MEMBERSHIP.pauseReason} We’ll post an update on Discord.
      </p>
      <a
        href={MEMBERSHIP.discordInvite}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium transition-colors hover:bg-accent-light hover:text-page-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
      >
        <FaDiscord aria-hidden="true" className="h-5 w-5" />
        Join Discord
      </a>
    </div>
  );
}

export default function MembershipSection() {
  const paused = !MEMBERSHIP.duesEnabled;

  return (
    <div className="grid w-full rounded-2xl border border-card-border bg-card-background text-text-primary">
      <div
        inert={paused}
        className={`col-start-1 row-start-1 grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 ${paused ? "pointer-events-none opacity-60 blur-[1.5px]" : ""}`}
      >
        {/* Left Column: term badge, price, and blurb */}
        <div className="flex flex-col gap-6">
          <div className="px-5 py-1 bg-accent rounded-full w-fit">
            {MEMBERSHIP.term} Membership
          </div>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-5xl font-bold">{MEMBERSHIP.priceLabel}</span>
            <span className="text-text-secondary">{MEMBERSHIP.cadence}</span>
          </p>
          <p className="leading-8">
            Pay your dues online and you&apos;re a GPK member for the year. Your
            T-shirt size and Discord username are collected at checkout so we can
            order shirts and hand out roles.
          </p>
        </div>

        {/* Right Column: perks and checkout. Stripe collects every field, so no inputs here. */}
        <div className="flex flex-col gap-6">
          <ul className="flex flex-col gap-2">
            {MEMBERSHIP.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 leading-8">
                <FaCheck className="mt-2 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <form method="POST" action="/api/checkout">
              <button
                type="submit"
                disabled={paused}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-3 text-lg font-medium text-text-primary transition-colors hover:bg-accent-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
              >
                Pay dues
                <FaArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>
            <p className="text-sm text-text-secondary">
              Secure checkout by Stripe. Name, email, T-shirt size and Discord username are required.
            </p>
          </div>
        </div>
      </div>
      {paused && <DuesNotice />}
    </div>
  );
}
