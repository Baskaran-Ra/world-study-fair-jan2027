import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import { Bebas_Neue } from "next/font/google";


function SectionHeading({ children, className = "", id }) {
  return (
    <h2
      id={id}
      className={`
        ${bebas.className}
        text-[24px] uppercase leading-[1.2]
        tracking-wide text-[#1005a8]
        sm:text-[27px] lg:text-[30px]
        ${className}
      `}
    >
      {children}
    </h2>
  );
}
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});


function WarningIcon() {
  return (
    <div className="relative mx-auto size-14 sm:size-16">
      {/* soft pulse behind the icon */}
      <span aria-hidden className="absolute inset-1 animate-ping rounded-full bg-accent/20 [animation-duration:2.4s] motion-reduce:hidden" />
      <svg viewBox="0 0 64 60" className="limited-seats-nudge relative size-full drop-shadow-[0_8px_12px_rgba(232,75,55,0.35)]" aria-hidden>
        <defs>
          <linearGradient id="warn-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff7a66" />
            <stop offset="0.55" stopColor="#e84b37" />
            <stop offset="1" stopColor="#c9301f" />
          </linearGradient>
          <linearGradient id="warn-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M27.4 5.2a5.3 5.3 0 0 1 9.2 0l24.6 44.1A5.3 5.3 0 0 1 56.6 57H7.4a5.3 5.3 0 0 1-4.6-7.7z" fill="url(#warn-face)" />
        <path d="M27.4 5.2a5.3 5.3 0 0 1 9.2 0L48 25.6C38 30 22 30 12.5 31.6z" fill="url(#warn-shine)" />
        <rect x="28.6" y="18" width="6.8" height="21" rx="3.4" fill="#fff" />
        <circle cx="32" cy="46.5" r="3.9" fill="#fff" />
      </svg>
      <style>{`
        @keyframes limitedSeatsNudge {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(-4deg); }
          30% { transform: rotate(4deg); }
          45% { transform: rotate(-3deg); }
          60% { transform: rotate(3deg); }
          75% { transform: rotate(0deg); }
        }
        .limited-seats-nudge {
          animation: limitedSeatsNudge 3.2s ease-in-out infinite;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .limited-seats-nudge { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

export default function LimitedSeats() {
  return (
    <section className="bg-[#FDEDEB] py-14 sm:py-16">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <WarningIcon />
        <h2
  className={`${bebas.className} mt-5 text-xl font-normal uppercase text-[#262a8a] sm:text-2xl lg:text-[36px]`}
>
  Limited Seats Available at Top Universities!
</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
          This is your best chance to apply for upcoming intakes before deadlines close.
          <br className="hidden sm:block" /> By applying with our assistance, you will get faster acceptances and up to
       50% scholarship!
        </p>
        <CtaButton size="md" className="mt-6">
          Get Started for Free
        </CtaButton>
      </Reveal>
    </section>
  );
}
