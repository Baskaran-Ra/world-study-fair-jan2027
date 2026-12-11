"use client";

import { useEffect, useRef, useState } from "react";

/* ==========================================
   WORKSHOPS DATA
========================================== */

const workshops = [
  {
    id: "sop",
    titleLine1: "SOP/GS Writing",
    titleLine2: "Workshop",
    date: "Sat, Jan 9th | 10 AM - 1 PM",
    venue: "PFEC Global, Colombo",
    badgeType: "pen",
  },
  {
    id: "ielts-pte",
    titleLine1: "IELTS & PTE",
    titleLine2: "Workshop",
    date: "Sat, Jan 16th | 12PM - 4 PM",
    venue: "PFEC Global, Colombo",
    badgeType: "ielts-pearson",
  },
];

/* ==========================================
   7-STEP TIMELINE DATA
========================================== */

const steps = [
  {
    number: "01",
    title: "Sign Up",
    inlineSuffix: "for the",
    description: "World Study Fair",
    extra: "(Jan 2027 Edition)",
    icon: "clipboard",
    position: "42%",
    reveal: 0,
    gold: false,
  },
  {
    number: "02",
    title: "Join a profile assessment",
    description: "session (prior to the event)",
    extra: "with our experts",
    icon: "user",
    position: "12%",
    reveal: 0.14,
    gold: false,
  },
  {
    number: "03",
    title: "Win the Golden Ticket",
    description: "and learn about all the",
    extra: "offers & Rewards",
    note: "*Subject to meeting the eligibility criteria set by our team",
    icon: "ticket",
    position: "62%",
    reveal: 0.3,
    gold: true,
  },
  {
    number: "04",
    title: "Attend all the workshops",
    description: "that PFEC is hosting to",
    extra: "strengthen your profile & application",
    icon: "handshake",
    position: "24%",
    reveal: 0.47,
    gold: true,
  },
  {
    number: "05",
    title: "Join the World Study Fair",
    description: "30 Jan 2027 | 11 AM - 4 PM",
    extra: "The Kingsbury Colombo",
    hasEventIcons: true,
    icon: "calendar",
    position: "64%",
    reveal: 0.64,
    gold: true,
  },
  {
    number: "06",
    title: "Apply",
    inlineSuffix: "to the Shortlisted",
    description: "institutions and get",
    extra: "priority processing",
    icon: "send",
    position: "10%",
    reveal: 0.81,
    gold: true,
  },
  {
    number: "07",
    title: "Claim your AUD 300 voucher",
    description: "after accepting the offer letter",
    extra: "& getting your visa approved*",
    icon: "celebration",
    position: "42%",
    reveal: 0.98,
    gold: true,
  },
];

/* ==========================================
   CURVED 7-STEP TIMELINE PATH
========================================== */

const timelinePath = `
  M420 44
  C420 92 120 84 120 132
  C120 182 620 170 620 220
  C620 270 240 258 240 308
  C240 358 640 346 640 396
  C640 446 100 434 100 484
  C100 534 420 524 420 572
`;

/* ==========================================
   WORKSHOP CARD RIGHT BADGE
========================================== */

function WorkshopBadge({ type }) {
  if (type === "pen") {
    return (
      <div
        aria-hidden="true"
        className="
          flex h-[82px] w-[96px]
          shrink-0 items-center justify-center
          rounded-[10px]
          bg-[#C8A123]/45
          text-[#FFF7D6]
          sm:h-[92px] sm:w-[108px]
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-11 w-11 sm:h-12 sm:w-12"
        >
          <path d="M11 11L31 16L37 30L30 37L16 31L11 11Z" />
          <path d="M11 11L23 23" />
          <circle cx="24.5" cy="24.5" r="2.5" />
          <path d="M31 37L37 31L40 34L34 40L31 37Z" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="
        flex h-[82px] w-[96px]
        shrink-0 flex-col items-center justify-center
        gap-1.5 rounded-[10px]
        bg-[#C8A123]/45
        px-2 text-white
        sm:h-[92px] sm:w-[108px]
      "
    >
      <span
        className="
          text-[18px]
          font-black
          tracking-[0.04em]
          leading-none
          text-white
          sm:text-[20px]
        "
      >
        IELTS
      </span>

      <div className="flex items-center gap-1 text-white/95">
        <span
          className="
            inline-flex h-4 w-4
            items-center justify-center
            rounded-full
            bg-[#6E5C1B]/70
            text-[10px] font-bold
          "
        >
          P
        </span>
        <span className="text-[11px] font-semibold tracking-tight sm:text-[12px]">
          Pearson
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   STEP ICONS
========================================== */

function StepIcon({ type }) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "h-7 w-7 sm:h-8 sm:w-8",
    "aria-hidden": true,
  };

  switch (type) {
    case "clipboard":
      return (
        <svg {...common}>
          <rect x="7" y="6" width="18" height="21" rx="3" />
          <path d="M12 6V4h8v2" />
          <path d="m13 18 5-5 3 3-5 5H13v-3z" />
        </svg>
      );

    case "user":
      return (
        <svg {...common}>
          <circle cx="13" cy="10" r="4.5" />
          <path d="M5 26v-2.5a8 8 0 0 1 16 0V26" />
          <path d="m21 14 2.5 2.5 4.5-5" />
        </svg>
      );

    case "ticket":
      return (
        <svg {...common}>
          <path
            d="M5 8H27V13
               A3.5 3.5 0 0 0 27 19
               V24H5V19
               A3.5 3.5 0 0 0 5 13Z"
          />
          <path d="M16 8v3.5M16 14.5v3M16 20.5V24" />
        </svg>
      );

    case "handshake":
      return (
        <svg {...common}>
          <path d="M16 25C16 25 6 19 6 12.2C6 9 8.6 6.8 11.5 6.8C13.6 6.8 15.2 8 16 9.5C16.8 8 18.4 6.8 20.5 6.8C23.4 6.8 26 9 26 12.2C26 19 16 25 16 25Z" />
          <path d="M10.5 14.5L14.5 17.5L21.5 12" />
        </svg>
      );

    case "calendar":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="22" height="19" rx="3" />
          <path d="M10 4v6M22 4v6M5 13h22" />
          <path d="m18.5 20.5 2 2 4.5-4.5" />
        </svg>
      );

    case "send":
      return (
        <svg {...common}>
          <path d="m27 5-8.5 22-4.5-9.5L4.5 13z" />
          <path d="m14 17.5 13-12.5" />
        </svg>
      );

    case "celebration":
      return (
        <svg {...common}>
          <path d="m7 24 11-12 6 6-12 11z" />
          <path d="m19 6 2-3M26 11l3-1M24 4l1-2" />
          <path d="M8 9 6 6M13 6l1-3" />
          <circle cx="24" cy="18" r="1.5" />
        </svg>
      );

    default:
      return null;
  }
}

/* ==========================================
   ICON BOX
========================================== */

function IconBox({ step, active }) {
  return (
    <div
      className={`
        relative z-10
        flex h-[52px] w-[52px]
        shrink-0 items-center justify-center
        rounded-[12px] border
        transition-all duration-500 ease-out
        motion-reduce:transition-none
        sm:h-[58px] sm:w-[58px]
        lg:h-[60px] lg:w-[60px]

        ${
          step.gold
            ? `
              border-[#E8C94E]
              bg-[linear-gradient(135deg,#FFF4A5_0%,#FFDF64_50%,#FFB900_100%)]
              text-[#231903]
            `
            : `
              border-[#BCB5DD]
              bg-[linear-gradient(135deg,#A9A6DE_0%,#C9C7F4_100%)]
              text-[#1C1447]
            `
        }

        ${
          active
            ? `
              scale-100 opacity-100
              shadow-[0_6px_18px_rgba(245,185,20,0.28)]
            `
            : "scale-90 opacity-50"
        }
      `}
    >
      <StepIcon type={step.icon} />
    </div>
  );
}

/* ==========================================
   STEP DESCRIPTION
========================================== */

function StepDescription({ step }) {
  return (
    <div
      className="
        min-w-0
        text-[12.5px]
        leading-[1.4]
        text-[#343434]
        sm:text-[13.5px]
        xl:text-[14px]
      "
    >
      <h3
        className="
          mb-0.5
          text-[13.5px]
          font-bold leading-tight
          tracking-[-0.015em]
          text-[#101820]
          sm:text-[14.5px]
          xl:text-[15px]
        "
      >
        {step.title}
        {step.inlineSuffix ? (
          <span className="font-normal text-[#343434]">
            {" "}
            {step.inlineSuffix}
          </span>
        ) : null}
      </h3>

      {step.hasEventIcons ? (
        <div className="mt-0.5 space-y-0.5">
          <p className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#D94330]"
            >
              <rect
                x="2"
                y="3"
                width="12"
                height="11"
                rx="1.8"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M2 6.2H14M5 1.8V4M11 1.8V4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span>{step.description}</span>
          </p>

          <p className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#D94330]"
            >
              <path
                d="M8 14.5C8 14.5 12.5 10.4 12.5 6.5C12.5 4 10.5 2 8 2C5.5 2 3.5 4 3.5 6.5C3.5 10.4 8 14.5 8 14.5Z"
                fill="currentColor"
              />
              <circle cx="8" cy="6.5" r="1.6" fill="#FBF1D4" />
            </svg>
            <span>{step.extra}</span>
          </p>
        </div>
      ) : (
        <>
          <p>{step.description}</p>
          {step.extra && <p>{step.extra}</p>}
        </>
      )}

      {step.note && (
        <p
          className="
            mt-1 text-[9.5px]
            leading-[1.35]
            text-[#666666]
            sm:text-[10.5px]
          "
        >
          {step.note}
        </p>
      )}
    </div>
  );
}

/* ==========================================
   MAIN WORKSHOPS + JOURNEY TIMELINE COMPONENT
========================================== */

export default function ExpoJourneyTimeline({
  registrationHref = "#register",
}) {
  const wrapperRef = useRef(null);
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const mobileRef = useRef(null);
  const mobileLineRef = useRef(null);
  const desktopPathRef = useRef(null);
  const progressBarRef = useRef(null);

  const [activeStep, setActiveStep] = useState(0);
  const [mobileActiveStep, setMobileActiveStep] = useState(0);

  /* REPEATABLE SCROLL FADE-IN OBSERVER */

  useEffect(() => {
    const root = wrapperRef.current;
    if (!root) return;

    const elements = root.querySelectorAll(".expo-reveal-block");
    if (!elements.length) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      motionQuery.matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      elements.forEach((el) => el.setAttribute("data-in-view", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.setAttribute(
            "data-in-view",
            entry.isIntersecting ? "true" : "false"
          );
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  /* SCROLL-DRIVEN TIMELINE ANIMATION */

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;

    if (!section || !sticky) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const desktopQuery = window.matchMedia(
      "(min-width: 1024px) and (min-height: 800px)"
    );

    let frameId = null;

    const clamp = (value) => {
      return Math.max(0, Math.min(1, value));
    };

    const updateProgress = () => {
      const reducedMotion = motionQuery.matches;
      const isDesktop = desktopQuery.matches;

      const rect = section.getBoundingClientRect();

      /* DESKTOP SCROLL PROGRESS */

      const scrollDistance =
        section.offsetHeight - sticky.offsetHeight;

      const progress =
        reducedMotion || !isDesktop
          ? 1
          : scrollDistance > 0
            ? clamp(-rect.top / scrollDistance)
            : 1;

      /* UPDATE DESKTOP GOLDEN LINE */

      if (desktopPathRef.current) {
        desktopPathRef.current.style.strokeDashoffset =
          String(1 - progress);
      }

      /* UPDATE PROGRESS BAR */

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      /* ACTIVATE DESKTOP MILESTONES */

      let currentStep = 0;

      steps.forEach((step, index) => {
        if (progress >= step.reveal) {
          currentStep = index;
        }
      });

      setActiveStep(currentStep);

      /* MOBILE TIMELINE PROGRESS */

      if (mobileRef.current) {
        const mobileRect =
          mobileRef.current.getBoundingClientRect();

        const triggerPoint = window.innerHeight * 0.72;

        const items = Array.from(
          mobileRef.current.querySelectorAll("[data-mobile-step]")
        );

        if (items.length > 0) {
          const firstIcon = items[0].querySelector("[data-step-icon]");
          const lastIcon =
            items[items.length - 1].querySelector("[data-step-icon]");

          if (firstIcon && lastIcon) {
            const firstRect = firstIcon.getBoundingClientRect();
            const lastRect = lastIcon.getBoundingClientRect();

            const start = firstRect.top + firstRect.height / 2;
            const end = lastRect.top + lastRect.height / 2;

            const lineHeight = Math.max(1, end - start);

            const mobileProgress = reducedMotion
              ? 1
              : clamp((triggerPoint - start) / lineHeight);

            if (mobileLineRef.current) {
              mobileLineRef.current.style.setProperty(
                "--mobile-line-top",
                `${start - mobileRect.top}px`
              );

              mobileLineRef.current.style.setProperty(
                "--mobile-line-height",
                `${lineHeight}px`
              );

              mobileLineRef.current.style.setProperty(
                "--mobile-progress",
                String(mobileProgress)
              );
            }

            let currentMobileStep = -1;

            items.forEach((item, index) => {
              const icon = item.querySelector("[data-step-icon]");
              if (!icon) return;

              const iconRect = icon.getBoundingClientRect();
              const center = iconRect.top + iconRect.height / 2;

              if (reducedMotion || center <= triggerPoint) {
                currentMobileStep = index;
              }
            });

            setMobileActiveStep(currentMobileStep);
          }
        }
      }
    };

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(() => {
        updateProgress();
        frameId = null;
      });
    };

    updateProgress();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    motionQuery.addEventListener("change", handleScroll);
    desktopQuery.addEventListener("change", handleScroll);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleScroll)
        : null;

    resizeObserver?.observe(section);

    if (mobileRef.current) {
      resizeObserver?.observe(mobileRef.current);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      motionQuery.removeEventListener("change", handleScroll);
      desktopQuery.removeEventListener("change", handleScroll);

      resizeObserver?.disconnect();

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="
        expo-workshops-and-journey
        relative isolate w-full
        bg-[linear-gradient(180deg,#FFFDF7_0%,#FBF1D4_35%,#FAF0D1_100%)]
      "
    >
      {/* ==========================================
          PART 1: CURATED WORKSHOPS SECTION
      ========================================== */}

      <section
        id="workshops"
        aria-labelledby="workshops-title"
        className="
          relative isolate w-full
          overflow-hidden
          px-5 pb-8 pt-10
          sm:px-8 sm:pb-10 sm:pt-12
          lg:px-12 lg:pb-12 lg:pt-14
          xl:px-16
        "
      >
        <div className="mx-auto w-full max-w-[1140px]">
          {/* WORKSHOPS HEADING */}

          <div
            className="
              expo-reveal-block
              mx-auto mb-7
              max-w-[820px]
              text-center
              sm:mb-9
            "
          >
            <h2
              id="workshops-title"
              className="
                font-display font-normal uppercase
                text-[clamp(1.75rem,3vw,2.85rem)]
                leading-[1.1]
                tracking-[-0.015em]
                text-[#1005A8]
              "
            >
              Workshops Curated to Power Up
              <br className="hidden sm:block" />{" "}
              Your Study Abroad Journey
            </h2>

            <p
              className="
                mx-auto mt-3
                max-w-[680px]
                text-[13px]
                font-normal
                leading-relaxed
                text-[#444444]
                sm:text-[15px]
                lg:text-[16px]
              "
            >
              These events are aimed at helping you make the most of
              your study abroad dreams
            </p>
          </div>

          {/* WORKSHOPS TWO-CARD GRID */}

          <div
            className="
              mx-auto grid w-full
              max-w-[780px]
              grid-cols-1 gap-4
              md:grid-cols-2 md:gap-6
            "
          >
            {workshops.map((workshop, index) => (
              <div
                key={workshop.id}
                style={{
                  "--expo-reveal-delay": `${(index + 1) * 110}ms`,
                }}
                className="expo-reveal-block"
              >
                <div
                  className="
                    relative isolate
                    flex h-full items-center
                    justify-between gap-4
                    overflow-hidden
                    rounded-[12px]
                    border border-[#D8B848]
                    bg-[linear-gradient(155deg,#FFF6AD_0%,#FFE066_52%,#FFB800_100%)]
                    p-5
                    shadow-[0_6px_18px_rgba(125,92,14,0.14)]
                    transition-all duration-300
                    motion-safe:hover:-translate-y-1
                    hover:shadow-[0_12px_26px_rgba(125,92,14,0.22)]
                    sm:p-6
                  "
                >
                  {/* SUBTLE GOLDEN SHINE */}
                  <div
                    aria-hidden="true"
                    className="
                      expo-workshop-shine
                      pointer-events-none
                      absolute inset-y-0
                      -left-full w-[42%]
                      -skew-x-[25deg]
                      bg-gradient-to-r
                      from-transparent
                      via-white/30
                      to-transparent
                    "
                  />

                  {/* LEFT TEXT CONTENT */}
                  <div className="relative z-10 min-w-0">
                    <h3
                      className="
                        text-[17px]
                        font-extrabold
                        leading-[1.2]
                        tracking-[-0.02em]
                        text-[#1005A8]
                        sm:text-[19px]
                      "
                    >
                      {workshop.titleLine1}
                      <br />
                      {workshop.titleLine2}
                    </h3>

                    <div className="mt-3.5 flex items-start gap-2.5">
                      {/* SKEWED BLUE BULLET */}
                      <span
                        aria-hidden="true"
                        className="
                          mt-1
                          h-[15px] w-[9px]
                          shrink-0
                          -skew-x-[20deg]
                          bg-[#1708A8]
                        "
                      />

                      <div
                        className="
                          text-[11.5px]
                          leading-[1.45]
                          text-[#3B2A0A]
                          sm:text-[12.5px]
                        "
                      >
                        <p className="font-medium">{workshop.date}</p>
                        <p className="font-normal">{workshop.venue}</p>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT ICON / LOGO BOX */}
                  <div className="relative z-10 shrink-0">
                    <WorkshopBadge type={workshop.badgeType} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* WORKSHOPS BOTTOM CTA */}

          <div
            style={{ "--expo-reveal-delay": "220ms" }}
            className="
              expo-reveal-block
              mx-auto mt-7
              flex max-w-[640px]
              flex-col items-center
              justify-center text-center
              sm:mt-8
            "
          >
            <p
              className="
                mb-4
                text-[13px]
                font-normal
                leading-relaxed
                text-[#444444]
                sm:text-[15px]
              "
            >
              Claim your golden ticket and join us for these curated
              sessions.
            </p>

            <a
              href={registrationHref}
              className="
                group relative
                inline-flex
                min-h-[44px]
                items-center justify-center
                gap-2.5 overflow-hidden
                rounded-[9px]
                bg-[#EB4630]
                px-6 py-3
                text-[14px]
                font-bold
                leading-tight
                text-white
                no-underline
                transition-all duration-300
                motion-safe:hover:-translate-y-0.5
                hover:bg-[#D93A25]
                hover:shadow-[0_8px_20px_rgba(235,70,48,0.28)]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#EB4630]
                sm:text-[15px]
              "
            >
              <span className="relative z-10">Sign me up</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  relative z-10
                  shrink-0
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                "
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-y-0
                  -left-[80%] w-[50%]
                  -skew-x-[25deg]
                  bg-gradient-to-r
                  from-transparent
                  via-white/30
                  to-transparent
                  transition-[left] duration-700
                  motion-safe:group-hover:left-[130%]
                "
              />
            </a>
          </div>
        </div>
      </section>

      {/* ==========================================
          PART 2: HOW DOES THIS WORK? TIMELINE
      ========================================== */}

      <section
        ref={sectionRef}
        id="expo-journey"
        aria-labelledby="expo-journey-title"
        className="
          expo-journey-section
          relative isolate w-full
        "
      >
        {/* STICKY MAIN CONTAINER */}

        <div
          ref={stickyRef}
          className="
            expo-journey-sticky
            relative flex w-full
            flex-col items-center justify-center
            px-5 py-10
            sm:px-8 sm:py-12
            lg:px-12 lg:py-8
            xl:px-16
          "
        >
          <div className="mx-auto w-full max-w-[1440px]">
            {/* SECTION HEADING */}

            <div
              className="
                expo-reveal-block
                relative z-20
                mx-auto mb-8
                max-w-[850px]
                text-center
                lg:mb-5
              "
            >
              <h2
                id="expo-journey-title"
                className="
                  font-display font-normal uppercase
                  text-[clamp(1.8rem,3vw,2.95rem)]
                  leading-[1.1]
                  tracking-[-0.015em]
                  text-[#1005A8]
                "
              >
                How Does This Work?
              </h2>

              <p
                className="
                  mx-auto mt-3
                  max-w-[700px]
                  text-[13px]
                  leading-relaxed
                  text-[#343434]
                  sm:text-[15px]
                  lg:text-[16px]
                "
              >
                A Simple Step by Step Process that will Make
                <br className="hidden sm:block" />{" "}
                things Easy for Study Abroad Aspirants to have a
                successful journey
              </p>
            </div>

            {/* DESKTOP CURVED TIMELINE */}

            <div
              className="
                expo-desktop-timeline
                relative mx-auto
                hidden h-[585px]
                w-full max-w-[1000px]
                lg:block
              "
            >
              {/* TIMELINE SVG */}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1000 616"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0
                  h-full w-full
                "
              >
                {/* WARM TAUPE BACKGROUND LINE */}

                <path
                  d={timelinePath}
                  stroke="#CDC5B4"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />

                {/* ANIMATED GOLDEN LINE */}

                <path
                  ref={desktopPathRef}
                  d={timelinePath}
                  pathLength="1"
                  stroke="#F5B914"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  vectorEffect="non-scaling-stroke"
                  className="expo-golden-path"
                />
              </svg>

              {/* DESKTOP TIMELINE STEPS */}

              <ol
                className="
                  relative z-10
                  m-0 grid h-full
                  list-none grid-rows-7 p-0
                "
              >
                {steps.map((step, index) => {
                  const active = index <= activeStep;

                  return (
                    <li
                      key={step.number}
                      style={{
                        "--step-position": step.position,
                      }}
                      className="expo-desktop-step"
                    >
                      <div
                        className={`
                          relative grid
                          grid-cols-[60px_minmax(0,1fr)]
                          items-center gap-3.5
                          transition-opacity duration-500
                          motion-reduce:transition-none
                          ${active ? "opacity-100" : "opacity-40"}
                        `}
                      >
                        {/* STEP NUMBER */}

                        <span
                          aria-hidden="true"
                          className="
                            wsf-step-serif
                            absolute -left-[46px]
                            top-1/2 w-[38px]
                            -translate-y-1/2
                            text-center
                            text-[24px]
                            font-extrabold
                            leading-none
                            text-[#1005A8]
                          "
                        >
                          {step.number}
                        </span>

                        {/* STEP ICON */}

                        <IconBox step={step} active={active} />

                        {/* STEP CONTENT */}

                        <div
                          className={`
                            transition-transform duration-500
                            motion-reduce:transition-none
                            ${
                              active
                                ? "translate-x-0"
                                : "translate-x-2"
                            }
                          `}
                        >
                          <StepDescription step={step} />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* MOBILE AND TABLET TIMELINE */}

            <div
              ref={mobileRef}
              className="
                relative mx-auto
                w-full max-w-[560px]
                lg:hidden
              "
            >
              {/* MOBILE GOLDEN LINE */}

              <div
                ref={mobileLineRef}
                aria-hidden="true"
                className="expo-mobile-line"
              >
                <div className="expo-mobile-line-fill" />
              </div>

              {/* MOBILE MILESTONES */}

              <ol className="relative z-10 m-0 list-none space-y-7 p-0">
                {steps.map((step, index) => {
                  const active = index <= mobileActiveStep;

                  return (
                    <li
                      key={step.number}
                      data-mobile-step
                      className={`
                        grid
                        grid-cols-[28px_52px_minmax(0,1fr)]
                        items-center gap-3
                        transition-opacity duration-500
                        motion-reduce:transition-none
                        sm:grid-cols-[34px_58px_minmax(0,1fr)]
                        sm:gap-4
                        ${active ? "opacity-100" : "opacity-40"}
                      `}
                    >
                      {/* STEP NUMBER */}

                      <span
                        aria-hidden="true"
                        className="
                          wsf-step-serif
                          text-center
                          text-[20px]
                          font-extrabold
                          text-[#1005A8]
                          sm:text-[23px]
                        "
                      >
                        {step.number}
                      </span>

                      {/* STEP ICON */}

                      <div data-step-icon>
                        <IconBox step={step} active={active} />
                      </div>

                      {/* STEP CONTENT */}

                      <div
                        className={`
                          transition-transform duration-500
                          motion-reduce:transition-none
                          ${
                            active
                              ? "translate-x-0"
                              : "translate-x-2"
                          }
                        `}
                      >
                        <StepDescription step={step} />
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* FOOTER DISCLAIMER */}

            <p
              className="
                relative z-20
                mx-auto mt-8
                max-w-[800px]
                text-center
                text-[11px]
                leading-relaxed
                text-[#444444]
                sm:text-[13px]
                lg:mt-4
              "
            >
              Reach out to your PFEC Counselor to learn more about the
              terms and conditions of the offer
            </p>

            {/* DESKTOP SCROLL PROGRESS BAR */}

            <div
              aria-hidden="true"
              className="
                expo-journey-progress
                mx-auto mt-3.5
                hidden h-[4px] w-[130px]
                overflow-hidden rounded-full
                bg-black/10
              "
            >
              <div
                ref={progressBarRef}
                className="
                  h-full w-full
                  origin-left rounded-full
                  bg-[#F5B914]
                "
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* COMPONENT STYLES */}

      <style>{`
        .wsf-step-serif {
          font-family:
            "Playfair Display",
            Georgia,
            "Times New Roman",
            Times,
            serif;
        }

        @keyframes expoWorkshopCardShine {
          0% {
            left: -100%;
          }
          35% {
            left: 150%;
          }
          100% {
            left: 150%;
          }
        }

        /* SCROLL FADE-IN ANIMATION */

        @media (prefers-reduced-motion: no-preference) {
          .expo-reveal-block {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
            transition:
              opacity 750ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 750ms cubic-bezier(0.22, 1, 0.36, 1);
            transition-delay: var(--expo-reveal-delay, 0ms);
          }

          .expo-reveal-block[data-in-view="true"] {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }

          .expo-workshop-shine {
            animation: expoWorkshopCardShine 7.5s ease-in-out infinite;
          }
        }

        /* DESKTOP TIMELINE POSITION */

        .expo-desktop-step {
          position: relative;
          display: flex;
          align-items: center;
          margin-left: calc(var(--step-position) - 30px);
          width: min(
            355px,
            calc(100% - var(--step-position) + 30px)
          );
        }

        .expo-desktop-step > div {
          width: 100%;
        }

        /* GOLDEN LINE GLOW */

        .expo-golden-path {
          filter: drop-shadow(
            0 0 5px rgba(245, 185, 20, 0.35)
          );
        }

        /* STICKY DESKTOP SCROLL EXPERIENCE */

        @media (min-width: 1024px) and (min-height: 820px) {
          .expo-journey-section {
            min-height: 340svh;
          }

          .expo-journey-sticky {
            position: sticky;
            top: 0;
            height: 100svh;
            padding-top: 14px;
            padding-bottom: 14px;
          }

          .expo-journey-progress {
            display: block;
          }
        }

        /* MOBILE VERTICAL LINE */

        .expo-mobile-line {
          position: absolute;
          top: var(--mobile-line-top, 26px);
          left: 64px;
          width: 4px;
          height: var(--mobile-line-height, 0px);
          overflow: hidden;
          border-radius: 9999px;
          background: #CDC5B4;
        }

        .expo-mobile-line-fill {
          width: 100%;
          height: 100%;
          background: #F5B914;
          border-radius: 9999px;
          transform-origin: top;
          transform: scaleY(var(--mobile-progress, 0));
        }

        @media (min-width: 640px) {
          .expo-mobile-line {
            left: 77px;
          }
        }

        /* SHORT DESKTOP VIEWPORT */

        @media (min-width: 1024px) and (max-height: 819px) {
          .expo-journey-section {
            min-height: auto;
          }

          .expo-journey-sticky {
            position: relative;
            height: auto;
          }
        }

        /* REDUCED MOTION ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .expo-reveal-block,
          .expo-workshop-shine {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }

          .expo-journey-section {
            min-height: auto !important;
          }

          .expo-journey-sticky {
            position: relative !important;
            height: auto !important;
          }

          .expo-golden-path {
            stroke-dashoffset: 0 !important;
          }

          .expo-mobile-line-fill {
            transform: scaleY(1) !important;
          }

          .expo-journey-progress {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}