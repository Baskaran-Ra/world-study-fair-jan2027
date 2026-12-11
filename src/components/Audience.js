"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { audience } from "@/lib/data";

/* AUDIENCE CARD */

function AudienceCard({ item, index }) {
  return (
    <li
      style={{
        "--audience-delay": `${index * 100}ms`,
      }}
      className="
        expo-audience-card
        group relative
        flex min-w-0
        flex-col items-center
        text-center
      "
    >
      {/* AUDIENCE IMAGE CONTAINER */}

      <div className="relative isolate">

        {/* IMAGE HOVER HALO */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -inset-2
            rounded-full
            bg-[linear-gradient(135deg,#DCD9FF_0%,#B9B3F5_100%)]
            opacity-0
            transition-opacity duration-500
            group-hover:opacity-100
          "
        />

        {/* CIRCULAR IMAGE */}

        <div
          className={`
            relative isolate
            h-[125px] w-[125px]
            overflow-hidden
            rounded-full
            ring-4 ring-white/80
            shadow-[0_12px_30px_-12px_rgba(39,10,148,0.28)]
            transition-all duration-500 ease-out
            motion-safe:group-hover:-translate-y-1.5
            group-hover:shadow-[0_18px_35px_-12px_rgba(39,10,148,0.40)]
            sm:h-[160px] sm:w-[160px]
            md:h-[175px] md:w-[175px]
            lg:h-[180px] lg:w-[180px]
            xl:h-[200px] xl:w-[200px]
            2xl:h-[220px] 2xl:w-[220px]

            ${
              item.cutout
                ? `
                  bg-[linear-gradient(180deg,#DCD9FF_0%,#B9B3F5_100%)]
                `
                : "bg-[#F5F3F0]"
            }
          `}
        >
          {/* CUTOUT IMAGE */}

          {item.cutout ? (
            <Image
              src={item.img}
              alt=""
              width={1200}
              height={628}
              sizes="
                (max-width: 639px) 125px,
                (max-width: 767px) 160px,
                (max-width: 1023px) 175px,
                (max-width: 1279px) 180px,
                (max-width: 1535px) 200px,
                220px
              "
              className="
                pointer-events-none
                absolute
                left-1/2 top-[6%]
                h-[190%] w-auto
                max-w-none
                -translate-x-[53%]
                select-none
                object-contain
                transition-transform duration-700 ease-out
                motion-safe:group-hover:scale-105
              "
            />
          ) : (
            /* STANDARD AUDIENCE IMAGE */

            <Image
              src={item.img}
              alt=""
              width={1024}
              height={1024}
              sizes="
                (max-width: 639px) 125px,
                (max-width: 767px) 160px,
                (max-width: 1023px) 175px,
                (max-width: 1279px) 180px,
                (max-width: 1535px) 200px,
                220px
              "
              className="
                block h-full w-full
                select-none
                scale-[1.16]
                object-cover object-center
                transition-transform duration-700 ease-out
                motion-safe:group-hover:scale-[1.22]
              "
            />
          )}
        </div>
      </div>

      {/* AUDIENCE DESCRIPTION */}

      <p
        className="
          mx-auto mt-5
          max-w-[260px]
          text-[13px]
          font-medium
          leading-[1.45]
          tracking-[-0.01em]
          text-[#343434]
          transition-colors duration-300
          group-hover:text-[#1005A8]
          sm:mt-6
          sm:text-[15px]
          lg:text-[16px]
          xl:text-[17px]
        "
      >
        {item.label[0]}

        {item.label[1] && (
          <>
            <br className="hidden lg:block" />
            {" "}
            {item.label[1]}
          </>
        )}
      </p>
    </li>
  );
}

/* MAIN AUDIENCE COMPONENT */

export default function Audience({
  registrationHref = "#register",
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const elements = root.querySelectorAll(
      ".expo-audience-reveal, .expo-audience-card"
    );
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

  return (
    <section
      ref={sectionRef}
      id="audience"
      aria-labelledby="audience-title"
      className="
        expo-audience-section
        relative isolate
        w-full overflow-hidden
        bg-[linear-gradient(180deg,#FAF0D1_0%,#F3EEF2_26%,#DDDDF7_66%,#C0C5FA_100%)]
        px-5 py-10
        sm:px-8 sm:py-12
        lg:px-12 lg:py-14
        xl:px-16 xl:py-16
        2xl:px-20 2xl:py-20
      "
    >
      {/* MAIN CONTENT CONTAINER */}

      <div
        className="
          relative mx-auto
          w-full max-w-[1440px]
        "
      >
        {/* SECTION HEADING */}

        <div
          className="
            expo-audience-reveal
            mx-auto
            max-w-[1000px]
            text-center
          "
        >
          <h2
            id="audience-title"
            className="
              font-display font-normal uppercase
              text-[clamp(1.8rem,3vw,3rem)]
              leading-[1.1]
              tracking-[-0.015em]
              text-[#1005A8]
            "
          >
            Who Should Attend?
          </h2>
        </div>

        {/* AUDIENCE GRID */}

        <ul
          className="
            relative mx-auto
            mt-9 grid w-full
            max-w-[1200px]
            list-none
            grid-cols-2
            items-start
            gap-x-4 gap-y-9
            p-0
            sm:mt-10
            sm:gap-x-8 sm:gap-y-10
            lg:mt-12
            lg:grid-cols-4
            lg:gap-x-6
            xl:gap-x-10
          "
        >
          {audience.map((item, index) => (
            <AudienceCard
              key={item.img}
              item={item}
              index={index}
            />
          ))}
        </ul>

        {/* BOTTOM CTA CONTAINER */}

        <div
          className="
            expo-audience-reveal
            relative mx-auto
            mt-10 flex
            max-w-[850px]
            flex-col items-center
            justify-center
            text-center
            sm:mt-12
            lg:mt-14
          "
        >
          {/* CTA DESCRIPTION */}

          <p
            className="
              max-w-[700px]
              text-[13px]
              font-normal
              leading-relaxed
              text-[#3E3E4A]
              sm:text-[15px]
              lg:text-[16px]
              xl:text-[17px]
            "
          >
            Sounds like you are one of them?
            Don&apos;t wait any further
          </p>

          {/* REGISTRATION BUTTON */}

          <div className="mt-5 flex items-center justify-center">
            <a
              href={registrationHref}
              className="
                group relative
                inline-flex
                min-h-[48px]
                items-center justify-center
                gap-3 overflow-hidden
                rounded-[10px]
                bg-[#EB4630]
                px-6 py-3.5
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
                sm:px-7
                sm:text-[16px]
                lg:text-[17px]
              "
            >
              {/* BUTTON TEXT */}

              <span className="relative z-10">
                Sign up for Free
              </span>

              {/* ARROW ICON */}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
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

              {/* BUTTON SHINE EFFECT */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-y-0
                  -left-[80%]
                  w-[50%]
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
      </div>

      {/* COMPONENT ANIMATIONS */}

      <style>{`
        /* SCROLL FADE-IN ANIMATIONS */

        @media (prefers-reduced-motion: no-preference) {
          .expo-audience-reveal {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
            transition:
              opacity 750ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 750ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .expo-audience-card {
            opacity: 0;
            transform: translate3d(0, 28px, 0) scale(0.96);
            transition:
              opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
            transition-delay: var(--audience-delay, 0ms);
          }

          .expo-audience-reveal[data-in-view="true"],
          .expo-audience-card[data-in-view="true"] {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        /* REDUCED MOTION ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .expo-audience-reveal,
          .expo-audience-card {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}