
import Image from "next/image";
import { asset } from "@/lib/asset";

/* INSTITUTION DATA */

const institutions = [
 
  {
    name: "University of Western Australia",
    logo: "/institution-logos/logo-02.png",
  },
  
  {
    name: "Macquarie University",
    logo: "/institution-logos/logo-04.png",
  },
  {
    name: "Torrens University Australia",
    logo: "/institution-logos/logo-05.png",
  },
  {
    name: "University of Tasmania",
    logo: "/institution-logos/logo-06.png",
  },
  {
    name: "Murdoch University",
    logo: "/institution-logos/logo-07.png",
  },
  {
    name: "Swinburne University",
    logo: "/institution-logos/logo-08.png",
  },
  {
    name: "University of Newcastle",
    logo: "/institution-logos/logo-09.png",
  },
  {
    name: "Deakin University",
    logo: "/institution-logos/logo-10.png",
  },
  
  {
    name: "University of Southern Queensland",
    logo: "/institution-logos/logo-12.png",
  },
  {
    name: "Griffith University",
    logo: "/institution-logos/logo-13.png",
  },
  {
    name: "Victoria University",
    logo: "/institution-logos/logo-14.png",
  },
  {
    name: "Kaplan Business School",
    logo: "/institution-logos/logo-15.png",
  },
 
  {
    name: "Charles Darwin University",
    logo: "/institution-logos/logo-17.png",
  },
  {
    name: "University of Adelaide",
    logo: "/institution-logos/logo-18.png",
  },
  {
    name: "College of International Education",
    logo: "/institution-logos/logo-19.png",
  },
  {
    name: "Murdoch College",
    logo: "/institution-logos/logo-20.png",
  },
];

/* DOCUMENT DATA */

const documentItems = [
  {
    name: "Academic documents & transcripts",
    icon: "graduation",
  },
  {
    name: "Passport",
    icon: "passport",
  },
  {
    name: "Certificates",
    icon: "certificate",
  },
  {
    name: "IELTS/PTE certificate (if available)",
    icon: "language",
  },
  {
    name: "Job experience certificate (if any)",
    icon: "briefcase",
  },
  {
    name: "Your Golden Ticket",
    icon: "ticket",
  },
];

/* DOCUMENT ICONS */

function DocumentIcon({ type }) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: `
      h-6 w-6 shrink-0
      text-[#1005A8]
      transition-transform duration-300
      motion-safe:group-hover:scale-110
      sm:h-7 sm:w-7
    `,
  };

  switch (type) {
    case "graduation":
      return (
        <svg {...common}>
          <path d="M2 10l10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v6c3 3 9 3 12 0v-6" />
          <path d="M22 10v7" />
        </svg>
      );

    case "passport":
      return (
        <svg {...common}>
          <rect
            x="4"
            y="2"
            width="16"
            height="20"
            rx="2"
          />
          <circle cx="12" cy="10" r="4" />
          <path d="M8 10h8" />
          <path d="M12 6c-2 2-2 6 0 8" />
          <path d="M12 6c2 2 2 6 0 8" />
          <path d="M8 18h8" />
        </svg>
      );

    case "certificate":
      return (
        <svg {...common}>
          <path d="M5 3h14v12H5z" />
          <path d="M8 6h8" />
          <path d="M8 9h5" />
          <circle cx="16" cy="15" r="3" />
          <path d="m14 17-1 5 3-2 3 2-1-5" />
        </svg>
      );

    case "language":
      return (
        <svg {...common}>
          <path d="M2 5h12" />
          <path d="M8 2v3" />
          <path d="M4 5c1 5 4 8 9 11" />
          <path d="M12 5c-1 5-4 9-9 12" />
          <path d="m14 21 4-10 4 10" />
          <path d="M15.5 17h5" />
        </svg>
      );

    case "briefcase":
      return (
        <svg {...common}>
          <rect
            x="3"
            y="7"
            width="18"
            height="14"
            rx="2"
          />
          <path d="M8 7V4h8v3" />
          <path d="M3 13h18" />
          <path d="M10 13v2h4v-2" />
        </svg>
      );

    case "ticket":
      return (
        <svg {...common}>
          <path
            d="
              M3 6h18v4
              a2 2 0 0 0 0 4
              v4H3v-4
              a2 2 0 0 0 0-4
              V6Z
            "
          />
          <path d="M15 6v3" />
          <path d="M15 11v2" />
          <path d="M15 15v3" />
        </svg>
      );

    default:
      return null;
  }
}

/* REUSABLE SECTION HEADING */

function SectionHeading({
  children,
  id,
  className = "",
}) {
  return (
    <h2
      id={id}
      className={`
        font-display font-normal uppercase
        text-[clamp(1.8rem,3vw,3rem)]
        leading-[1.1]
        tracking-[-0.015em]
        text-[#1005A8]
        ${className}
      `}
    >
      {children}
    </h2>
  );
}

/* INSTITUTION LOGO CARD */

function InstitutionCard({ institution }) {
  return (
    <li
      title={institution.name}
      className="
        expo-institution-card
        group relative isolate
        flex h-[100px]
        min-w-0
        items-center justify-center
        overflow-hidden
        rounded-[10px]
        border border-white
        bg-white
        px-3 py-2
        shadow-[0_3px_12px_rgba(30,40,100,0.06)]
        transition-all duration-300 ease-out
        motion-safe:hover:-translate-y-1
        hover:border-[#D9D3F3]
        hover:shadow-[0_10px_25px_rgba(30,40,100,0.13)]
        sm:h-[110px]
        sm:px-4
        lg:h-[120px]
        xl:h-[130px]
      "
    >
      <Image
        src={asset(institution.logo)}
        alt={institution.name}
        width={240}
        height={120}
        sizes="
          (max-width: 639px) 45vw,
          (max-width: 767px) 30vw,
          (max-width: 1023px) 23vw,
          180px
        "
        className="
          relative z-10
          block h-[75px] w-full
          select-none
          object-contain
          mix-blend-multiply
          transition-transform duration-300 ease-out
          motion-safe:group-hover:scale-105
          sm:h-[85px]
          lg:h-[95px]
          xl:h-[105px]
        "
      />
    </li>
  );
}

/* DOCUMENT CHIP */

function DocumentChip({ document }) {
  const isGoldenTicket = document.icon === "ticket";

  return (
    <li
      className={`
        group relative
        flex min-h-[60px]
        min-w-0
        items-center gap-3
        rounded-[9px]
        border
        px-4 py-3
        text-left
        shadow-[0_3px_10px_rgba(0,0,0,0.05)]
        transition-all duration-300 ease-out
        motion-safe:hover:-translate-y-1
        hover:shadow-md
        sm:min-h-[65px]
        sm:px-5
        lg:px-6

        ${
          isGoldenTicket
            ? `
              border-[#E8C94E]
              bg-[linear-gradient(135deg,#FFF4A5_0%,#FFDF64_100%)]
              hover:border-[#D8AC22]
            `
            : `
              border-[#E4EAF0]
              bg-white
              hover:border-[#C9C3ED]
            `
        }
      `}
    >
      {/* DOCUMENT ICON */}

      <DocumentIcon type={document.icon} />

      {/* DOCUMENT LABEL */}

      <span
        className={`
          text-[13px]
          leading-[1.45]
          sm:text-[14px]
          lg:text-[15px]

          ${
            isGoldenTicket
              ? "font-bold text-[#513800]"
              : "font-medium text-[#343434]"
          }
        `}
      >
        {document.name}
      </span>
    </li>
  );
}

/* MAIN COMPONENT */

export default function PopularCoursesSection() {
  return (
    <div
      className="
        expo-institutions-wrapper
        relative isolate
        w-full overflow-hidden
      "
    >
      {/* SECTION 1 - PARTICIPATING INSTITUTIONS */}

      <section
        id="participating-institutions"
        aria-labelledby="participating-institutions-title"
        className="
          relative isolate
          w-full overflow-hidden
          scroll-mt-20
          bg-[linear-gradient(180deg,#C9E4F2_0%,#C5DFED_50%,#BCDBEA_100%)]
          px-5 py-10
          sm:px-8 sm:py-12
          lg:px-12 lg:py-14
          xl:px-16 xl:py-16
          2xl:px-20
        "
      >
        {/* MAIN INSTITUTION CONTAINER */}

        <div
          className="
            relative mx-auto
            w-full max-w-[1440px]
          "
        >
          {/* SECTION HEADING */}

          <div
            className="
              expo-institutions-reveal
              mx-auto max-w-[1100px]
              text-center
            "
          >
            <SectionHeading
              id="participating-institutions-title"
            >
              Apply to These Institutions at the
              <br className="hidden lg:block" />
              {" "}
              Australia Education Expo 2027
            </SectionHeading>
          </div>

          {/* INSTITUTION LOGO GRID */}

          <ul
            className="
              expo-institutions-reveal
              relative mx-auto mt-7
              grid w-full max-w-[1250px]
              list-none
              grid-cols-2
              gap-3 p-0
              sm:mt-8
              sm:grid-cols-3
              sm:gap-4
              md:grid-cols-4
              lg:grid-cols-7
              lg:gap-3
              xl:gap-4
            "
          >
            {institutions.map((institution) => (
              <InstitutionCard
                key={institution.name}
                institution={institution}
              />
            ))}

            {/* AND MUCH MORE CARD */}

            <li
              className="
                group relative
                flex min-h-[100px]
                items-center justify-center
                rounded-[10px]
                border border-dashed border-[#9CB9D0]
                bg-white/20
                px-3 py-4
                text-center
                transition-all duration-300
                hover:border-[#1005A8]
                hover:bg-white/50
                motion-safe:hover:-translate-y-1
                sm:min-h-[110px]
                lg:min-h-[120px]
                xl:min-h-[130px]
              "
            >
              <span
                className="
                  text-[15px]
                  font-bold
                  leading-tight
                  text-[#25117E]
                  sm:text-[16px]
                  xl:text-[18px]
                "
              >
                And Much
                <br />
                More
              </span>
            </li>
          </ul>

          {/* SECTION DESCRIPTION */}

          <p
            className="
              expo-institutions-reveal
              mx-auto mt-7
              max-w-[800px]
              text-center
              text-[13px]
              font-normal
              leading-relaxed
              text-[#394B55]
              sm:mt-8
              sm:text-[15px]
              lg:text-[16px]
              xl:text-[17px]
            "
          >
            Get your profile assessed for these renowned
            institutions and apply with expert guidance
            for free.
          </p>

          {/* REGISTRATION BUTTON */}

          <div
            className="
              expo-institutions-reveal
              mt-5 flex
              items-center justify-center
              sm:mt-6
            "
          >
            <a
              href="#register"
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
                hover:shadow-[0_8px_20px_rgba(235,70,48,0.25)]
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
                Get Started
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
                  relative z-10 shrink-0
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

      {/* SECTION 2 - DOCUMENTS TO CARRY */}

      <section
        id="documents"
        aria-labelledby="documents-title"
        className="
          relative isolate
          w-full overflow-hidden
          scroll-mt-20
          bg-[linear-gradient(180deg,#BCDBEA_0%,#DFEDF5_55%,#FFFFFF_100%)]
          px-5 pb-12 pt-6
          sm:px-8 sm:pb-14 sm:pt-8
          lg:px-12 lg:pb-16 lg:pt-10
          xl:px-16 xl:pb-20
          2xl:px-20
        "
      >
        {/* MAIN DOCUMENT CONTAINER */}

        <div
          className="
            relative mx-auto
            w-full max-w-[1440px]
          "
        >
          {/* DOCUMENT SECTION HEADING */}

          <div
            className="
              expo-institutions-reveal
              mx-auto max-w-[1100px]
              text-center
            "
          >
            <SectionHeading id="documents-title">
              Documents to Carry for the
              <br className="hidden sm:block" />
              {" "}
              Profile Assessment &amp; Australia Education Expo
            </SectionHeading>

            {/* DOCUMENT SECTION DESCRIPTION */}

            <p
              className="
                mx-auto mt-4
                max-w-[800px]
                text-[13px]
                font-normal
                leading-relaxed
                text-[#444444]
                sm:text-[15px]
                lg:text-[16px]
                xl:text-[17px]
              "
            >
              These will help you apply on spot and
              claim your rewards!
            </p>
          </div>

          {/* DOCUMENT GRID */}

          <ul
            className="
              expo-institutions-reveal
              mx-auto mt-7
              grid w-full
              max-w-[1050px]
              list-none
              grid-cols-1
              gap-3 p-0
              sm:mt-8
              sm:grid-cols-2
              sm:gap-4
              lg:grid-cols-3
              lg:gap-5
            "
          >
            {documentItems.map((document) => (
              <DocumentChip
                key={document.name}
                document={document}
              />
            ))}
          </ul>
        </div>
      </section>

      {/* COMPONENT ANIMATIONS */}

      <style>{`
        @keyframes expoInstitutionsFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* DEFAULT CONTENT VISIBILITY */

        .expo-institutions-reveal {
          opacity: 1;
          transform: none;
        }

        /* SCROLL-DRIVEN ENTRANCE ANIMATION */

        @media (prefers-reduced-motion: no-preference) {

          @supports (animation-timeline: view()) {

            .expo-institutions-reveal {
              animation-name: expoInstitutionsFadeUp;
              animation-duration: 1s;
              animation-timing-function: ease-out;
              animation-fill-mode: both;
              animation-timeline: view();
              animation-range: entry 0% entry 40%;
            }

            .expo-institution-card {
              animation: expoInstitutionsFadeUp
                800ms ease-out both;
              animation-timeline: view();
              animation-range: entry 0% entry 45%;
            }
          }
        }

        /* REDUCED MOTION ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {

          .expo-institutions-reveal,
          .expo-institution-card {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
