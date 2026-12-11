
"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/* ==========================================
   STUDY DESTINATION DATA
========================================== */

const destinations = [
  {
    id: "australia",
    name: "Australia",
    image: "/destinations/australia.webp",
    description:
      "Explore globally recognised universities offering industry-led programmes, practical learning experiences and diverse study options across business, engineering, healthcare, information technology and other disciplines.",
    opportunities: [
      "Globally ranked universities",
      "Industry-focused courses and practical learning",
      "Generous scholarship opportunities",
      "Post-study work opportunities for eligible graduates",
    ],
  },
  {
    id: "canada",
    name: "Canada",
    image: "/destinations/canada.webp",
    description:
      "Explore universities and education providers offering programmes across computer science, engineering, business, healthcare, environmental science and other academic fields.",
    opportunities: [
      "Internationally recognised qualifications",
      "Undergraduate and postgraduate courses",
      "Entrance and merit-based scholarships",
      "Eligible postgraduate work pathways",
    ],
  },
  {
    id: "uk",
    name: "UK",
    image: "/destinations/uk.webp",
    description:
      "Discover internationally recognised universities offering specialised degrees, research opportunities and master's programmes that can often be completed in one year.",
    opportunities: [
      "Globally recognised institutions",
      "One-year master's degree options",
      "Government and university scholarships",
      "Eligible Graduate Route opportunities",
    ],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    image: "/destinations/new-zealand.webp",
    description:
      "Explore universities offering recognised qualifications, practical learning experiences and programmes across engineering, business, healthcare, information technology and other disciplines.",
    opportunities: [
      "Globally recognised universities",
      "Career-focused courses",
      "International scholarship opportunities",
      "Eligible post-study work pathways",
    ],
  },
  {
    id: "ireland",
    name: "Ireland",
    image: "/destinations/ireland.webp",
    description:
      "Explore universities offering programmes across information technology, engineering, business, finance, pharmaceutical sciences and healthcare.",
    opportunities: [
      "Internationally recognised qualifications",
      "Technology and life science programmes",
      "Government and university scholarships",
      "Eligible graduate employment pathways",
    ],
  },
  {
    id: "malaysia",
    name: "Malaysia",
    image: "/destinations/malaysia.webp",
    description:
      "Explore international branch campuses, private universities and other higher education institutions offering English-taught programmes and flexible academic pathways.",
    opportunities: [
      "Internationally recognised qualifications",
      "Competitive tuition options",
      "Multiple university intakes",
      "Merit and institution-specific scholarships",
    ],
  },
  {
    id: "dubai",
    name: "Dubai",
    image: "/destinations/dubai.webp",
    description:
      "Explore internationally recognised universities offering industry-relevant programmes, modern learning environments and opportunities across business, engineering, healthcare, information technology and other disciplines.",
    opportunities: [
      "Internationally recognised qualifications",
      "Industry-focused courses and practical learning",
      "Diverse scholarship opportunities",
      "Access to a growing global job market",
    ],
  },
  {
    id: "south-korea",
    name: "South Korea",
    image: "/destinations/south-korea.webp",
    description:
      "Explore globally recognised universities offering advanced learning environments, cutting-edge research and industry-focused programmes across engineering, technology, business, healthcare, arts and other disciplines.",
    opportunities: [
      "Globally recognised universities",
      "Advanced technology and research facilities",
      "International scholarship opportunities",
      "Career opportunities in a thriving global economy",
    ],
  },
];

/* ==========================================
   DESTINATION CARD
========================================== */

function DestinationCard({ destination, index }) {
  return (
    <article
      className="wsfd-card wsfd-reveal"
      style={{
        "--wsfd-delay": `${(index % 3) * 100}ms`,
      }}
    >
      {/* COUNTRY IMAGE */}

      <div className="wsfd-image-wrapper">

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(destination.image)}
          alt={`Study in ${destination.name}`}
          width={640}
          height={350}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="wsfd-image"
        />

        {/* SUBTLE HOVER OVERLAY */}

        <span
          aria-hidden="true"
          className="wsfd-image-overlay"
        />

      </div>

      {/* CARD CONTENT */}

      <div className="wsfd-card-content">

        <h3 className="wsfd-country-name">
          {destination.name}
        </h3>

        <p className="wsfd-description">
          {destination.description}
        </p>

        <h4 className="wsfd-opportunity-title">
          Key Opportunities:
        </h4>

        <ul className="wsfd-opportunities">

          {destination.opportunities.map((item) => (
            <li key={item}>
              {item}
            </li>
          ))}

        </ul>

      </div>
    </article>
  );
}

/* ==========================================
   REGISTRATION BUTTON
========================================== */

function RegistrationButton({ href }) {
  return (
    <a
      href={href}
      className="wsfd-register-button"
    >
      <span className="wsfd-button-label">
        Sign me up
      </span>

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
        className="wsfd-button-arrow"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>

      <span
        aria-hidden="true"
        className="wsfd-button-shine"
      />
    </a>
  );
}

/* ==========================================
   MAIN STUDY DESTINATIONS COMPONENT
========================================== */

export default function StudyDestinations({
  registrationHref = "#register",
}) {
  const sectionRef = useRef(null);

  /* ========================================
     PRODUCTION-SAFE SCROLL REVEAL

     Content remains visible by default.
     Animation is a progressive enhancement.
  ======================================== */

  useEffect(() => {
    const root = sectionRef.current;

    if (!root) return;

    if (
      typeof window === "undefined" ||
      typeof window.IntersectionObserver !== "function"
    ) {
      return;
    }

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          )
        : null;

    if (motionQuery?.matches) return;

    const elements = Array.from(
      root.querySelectorAll(".wsfd-reveal")
    );

    let observer = null;

    function resetAnimations() {
      elements.forEach((element) => {
        element.removeAttribute("data-wsfd-animate");
      });
    }

    function handleMotionChange(event) {
      if (event.matches) {
        observer?.disconnect();
        resetAnimations();
      }
    }

    try {
      observer = new window.IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.setAttribute(
              "data-wsfd-animate",
              "true"
            );

            /*
              Run once when entering the viewport.
              Content will never be hidden again.
            */

            observer?.unobserve(entry.target);
          });
        },
        {
          threshold: 0.01,
          rootMargin: "0px",
        }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });

      if (motionQuery?.addEventListener) {
        motionQuery.addEventListener(
          "change",
          handleMotionChange
        );
      } else if (motionQuery?.addListener) {
        motionQuery.addListener(handleMotionChange);
      }

    } catch {
      observer?.disconnect();
      resetAnimations();
    }

    return () => {
      observer?.disconnect();

      resetAnimations();

      if (motionQuery?.removeEventListener) {
        motionQuery.removeEventListener(
          "change",
          handleMotionChange
        );
      } else if (motionQuery?.removeListener) {
        motionQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="study-destinations"
      aria-labelledby="wsfd-section-title"
      className="wsfd-section"
    >
      <div className="wsfd-container">

        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <div className="wsfd-heading wsfd-reveal">

          <h2
            id="wsfd-section-title"
            className="wsfd-title font-display"
          >
            Things to Know About the
            <br />
            Study Destinations
          </h2>

          <p className="wsfd-subtitle">
            Learn some Key Factors Before making your decision.
          </p>

        </div>

        {/* =====================================
            STUDY DESTINATION CARDS

            DESKTOP: 3 + 3 + 2
            TABLET: 2 COLUMNS
            MOBILE: 1 COLUMN
        ===================================== */}

        <div className="wsfd-grid">

          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
            />
          ))}

        </div>

        {/* =====================================
            BOTTOM REGISTRATION CTA
        ===================================== */}

        <div
          className="wsfd-bottom-cta wsfd-reveal"
          style={{
            "--wsfd-delay": "100ms",
          }}
        >
          <p className="wsfd-cta-description">
            Let our Experts assess your profile and check your
            eligibility.
          </p>

          <RegistrationButton
            href={registrationHref}
          />
        </div>

      </div>

      {/* =====================================
          SELF-CONTAINED COMPONENT CSS

          NO TAILWIND LAYOUT DEPENDENCY
      ===================================== */}

      <style>{`

        /* =================================
           SECTION RESET
        ================================= */

        .wsfd-section,
        .wsfd-section *,
        .wsfd-section *::before,
        .wsfd-section *::after {
          box-sizing: border-box;
        }

        /* =================================
           MAIN SECTION
        ================================= */

        .wsfd-section {
          position: relative;
          isolation: isolate;

          display: block;

          width: 100%;
          min-width: 0;
          max-width: 100%;

          margin: 0;

          padding: 48px 20px 32px;

          overflow: hidden;

          background-color: #FCF7E8;

          color: #333333;

          font-family:
            "Montserrat",
            Arial,
            Helvetica,
            sans-serif;

          opacity: 1;
          visibility: visible;
        }

        /* =================================
           MAIN CONTAINER
        ================================= */

        .wsfd-container {
          position: relative;

          width: 100%;
          min-width: 0;
          max-width: 1120px;

          margin: 0 auto;
        }

        /* =================================
           SECTION HEADING
        ================================= */

        .wsfd-heading {
          width: 100%;
          max-width: 850px;

          margin: 0 auto 28px;

          text-align: center;
        }

        .wsfd-section .wsfd-title {
          margin: 0;
          padding: 0;

          color: #1005A8;

          font-size: clamp(
            25px,
            2.6vw,
            38px
          );

          font-weight: 700;

          line-height: 1.25;

          letter-spacing: -0.015em;

          text-transform: uppercase;
        }

        .wsfd-section .wsfd-subtitle {
          margin: 16px 0 0;
          padding: 0;

          color: #444444;

          font-size: 13px;
          font-weight: 400;

          line-height: 1.6;
        }

        /* =================================
           DESTINATION GRID

           SIX INTERNAL COLUMNS ALLOW
           THE LAST TWO CARDS TO BE CENTERED
        ================================= */

        .wsfd-grid {
          display: grid;

          grid-template-columns:
            minmax(0, 1fr);

          align-items: stretch;

          gap: 24px;

          width: 100%;
          max-width: 1020px;

          margin: 0 auto;
        }

        /* =================================
           DESTINATION CARD
        ================================= */

        .wsfd-card {
          position: relative;
          isolation: isolate;

          display: flex;
          flex-direction: column;

          width: 100%;
          min-width: 0;

          margin: 0;
          padding: 0;

          overflow: hidden;

          border: 1px solid
            rgba(0, 0, 0, 0.045);

          border-radius: 2px;

          background-color: #FFFFFF;

          box-shadow:
            0 2px 8px
            rgba(0, 0, 0, 0.08);

          opacity: 1;
          visibility: visible;

          transition:
            transform 350ms
              cubic-bezier(0.22,1,0.36,1),

            box-shadow 350ms ease,

            border-color 350ms ease;
        }

        /* =================================
           CARD IMAGE
        ================================= */

        .wsfd-image-wrapper {
          position: relative;

          width: 100%;

          aspect-ratio: 640 / 350;

          flex-shrink: 0;

          overflow: hidden;

          background-color: #E7E5DC;
        }

        .wsfd-image {
          display: block;

          width: 100%;
          height: 100%;

          max-width: 100%;

          margin: 0;
          padding: 0;

          border: 0;

          object-fit: cover;
          object-position: center;

          user-select: none;
          -webkit-user-drag: none;

          transition:
            transform 700ms
              cubic-bezier(0.22,1,0.36,1),

            filter 400ms ease;
        }

        /* =================================
           IMAGE HOVER OVERLAY
        ================================= */

        .wsfd-image-overlay {
          position: absolute;

          inset: 0;

          z-index: 1;

          pointer-events: none;

          background:
            linear-gradient(
              180deg,
              transparent 45%,
              rgba(16,5,168,0.16) 100%
            );

          opacity: 0;

          transition:
            opacity 350ms ease;
        }

        /* =================================
           CARD CONTENT
        ================================= */

        .wsfd-card-content {
          position: relative;

          flex: 1 1 auto;

          min-width: 0;

          padding: 14px 14px 18px;

          background-color: #FFFFFF;
        }

        /* =================================
           COUNTRY HEADING
        ================================= */

        .wsfd-section .wsfd-country-name {
          margin: 0 0 7px;
          padding: 0;

          color: #1005A8;

          font-size: 18px;
          font-weight: 800;

          line-height: 1.2;

          letter-spacing: -0.015em;

          transition:
            color 300ms ease;
        }

        /* =================================
           DESTINATION DESCRIPTION
        ================================= */

        .wsfd-section .wsfd-description {
          margin: 0;
          padding: 0;

          color: #4A4A4A;

          font-size: 12.5px;
          font-weight: 400;

          line-height: 1.48;

          overflow-wrap: break-word;
        }

        /* =================================
           OPPORTUNITY HEADING
        ================================= */

        .wsfd-section
        .wsfd-opportunity-title {
          margin: 8px 0 5px;
          padding: 0;

          color: #292929;

          font-size: 12.5px;
          font-weight: 700;

          line-height: 1.4;
        }

        /* =================================
           OPPORTUNITY LIST
        ================================= */

        .wsfd-section .wsfd-opportunities {
          display: block;

          margin: 0;

          padding: 0 0 0 17px;

          list-style-type: disc;
          list-style-position: outside;

          color: #4A4A4A;

          font-size: 12.5px;
          font-weight: 400;

          line-height: 1.45;
        }

        .wsfd-section .wsfd-opportunities li {
          margin: 0 0 3px;
          padding: 0;

          overflow-wrap: break-word;
        }

        .wsfd-opportunities li::marker {
          color: #777777;
          font-size: 0.75em;
        }

        /* =================================
           BOTTOM CTA
        ================================= */

        .wsfd-bottom-cta {
          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;
          max-width: 850px;

          margin: 30px auto 0;

          text-align: center;
        }

        .wsfd-section
        .wsfd-cta-description {
          margin: 0 0 14px;
          padding: 0;

          color: #444444;

          font-size: 13px;
          font-weight: 400;

          line-height: 1.6;
        }

        /* =================================
           REGISTRATION BUTTON
        ================================= */

        .wsfd-register-button {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          min-height: 44px;

          padding: 12px 22px;

          overflow: hidden;

          border: 0;
          border-radius: 9px;

          background-color: #EB4630;

          color: #FFFFFF;

          font-family: inherit;
          font-size: 15px;
          font-weight: 700;

          line-height: 1.2;

          text-decoration: none;

          cursor: pointer;

          transition:
            background-color 300ms ease,

            transform 300ms ease,

            box-shadow 300ms ease;
        }

        .wsfd-button-label {
          position: relative;
          z-index: 2;
        }

        .wsfd-button-arrow {
          position: relative;
          z-index: 2;

          display: block;

          flex: 0 0 auto;

          width: 19px;
          height: 19px;

          transition:
            transform 300ms ease;
        }

        .wsfd-button-shine {
          position: absolute;

          top: 0;
          bottom: 0;
          left: -100%;

          width: 50%;

          pointer-events: none;

          transform: skewX(-25deg);

          background:
            linear-gradient(
              to right,
              transparent,
              rgba(255,255,255,0.3),
              transparent
            );

          transition:
            left 700ms ease;
        }

        .wsfd-register-button:hover {
          background-color: #D93A25;

          color: #FFFFFF;

          box-shadow:
            0 8px 20px
            rgba(235,70,48,0.25);
        }

        .wsfd-register-button:focus-visible {
          outline: 2px solid #1005A8;

          outline-offset: 4px;
        }

        /* =================================
           SAFE SCROLL REVEAL

           CONTENT IS ALWAYS VISIBLE
           BEFORE JAVASCRIPT LOADS
        ================================= */

        .wsfd-section .wsfd-reveal {
          opacity: 1;

          visibility: visible;

          transform: none;
        }

        @keyframes wsfdScrollFadeIn {

          from {
            opacity: 0.35;

            transform:
              translate3d(0, 24px, 0);
          }

          to {
            opacity: 1;

            transform:
              translate3d(0, 0, 0);
          }
        }

        /* =================================
           ENABLE SCROLL ANIMATION
        ================================= */

        @media (prefers-reduced-motion: no-preference) {

          .wsfd-section
          .wsfd-reveal[data-wsfd-animate="true"] {

            animation:
              wsfdScrollFadeIn
              850ms
              cubic-bezier(0.22,1,0.36,1);

            animation-delay:
              var(--wsfd-delay, 0ms);

            /*
              Do not permanently override
              the hover transform.
            */

            animation-fill-mode: backwards;
          }
        }

        /* =================================
           CARD HOVER ANIMATION

           SUBTLE PREMIUM CARD LIFT
        ================================= */

        @media
          (hover: hover) and
          (pointer: fine) and
          (prefers-reduced-motion: no-preference) {

          .wsfd-card:hover {

            transform:
              translate3d(0, -6px, 0);

            border-color:
              rgba(16,5,168,0.15);

            box-shadow:
              0 14px 30px
              rgba(16,5,168,0.10);
          }

          .wsfd-card:hover
          .wsfd-image {

            transform: scale(1.06);

            filter: saturate(1.05);
          }

          .wsfd-card:hover
          .wsfd-image-overlay {

            opacity: 1;
          }

          .wsfd-card:hover
          .wsfd-country-name {

            color: #2413D0;
          }

          .wsfd-register-button:hover {

            transform:
              translateY(-2px);
          }

          .wsfd-register-button:hover
          .wsfd-button-arrow {

            transform:
              translateX(4px);
          }

          .wsfd-register-button:hover
          .wsfd-button-shine {

            left: 140%;
          }
        }

        /* =================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 374px) {

          .wsfd-section {
            padding:
              36px 15px 28px;
          }

          .wsfd-section .wsfd-title {
            font-size: 23px;
          }

          .wsfd-card-content {
            padding: 12px;
          }

          .wsfd-section
          .wsfd-description,

          .wsfd-section
          .wsfd-opportunities {

            font-size: 12px;
          }
        }

        /* =================================
           TABLET - 640PX AND ABOVE

           TWO CARDS PER ROW
        ================================= */

        @media (min-width: 640px) {

          .wsfd-section {
            padding:
              56px 32px 36px;
          }

          .wsfd-heading {
            margin-bottom: 32px;
          }

          .wsfd-grid {

            grid-template-columns:
              repeat(2, minmax(0,1fr));

            gap: 28px;
          }

          .wsfd-card-content {
            padding:
              14px 14px 18px;
          }

          .wsfd-section
          .wsfd-country-name {
            font-size: 18px;
          }

          .wsfd-section
          .wsfd-subtitle {
            font-size: 14px;
          }

          .wsfd-bottom-cta {
            margin-top: 36px;
          }

          .wsfd-section
          .wsfd-cta-description {
            font-size: 14px;
          }
        }

        /* =================================
           DESKTOP - 1024PX AND ABOVE

           ROW 1: THREE CARDS
           ROW 2: THREE CARDS
           ROW 3: TWO CENTERED CARDS
        ================================= */

        @media (min-width: 1024px) {

          .wsfd-section {
            padding:
              60px 48px 32px;
          }

          .wsfd-heading {
            margin-bottom: 30px;
          }

          .wsfd-grid {

            grid-template-columns:
              repeat(6, minmax(0,1fr));

            column-gap: 38px;
            row-gap: 48px;
          }

          .wsfd-card {
            grid-column: span 2;
          }

          /*
            Center the final two cards.
          */

          .wsfd-card:nth-child(7) {
            grid-column: 2 / span 2;
          }

          .wsfd-card:nth-child(8) {
            grid-column: 4 / span 2;
          }

          .wsfd-card-content {
            padding:
              13px 13px 17px;
          }

          .wsfd-section
          .wsfd-country-name {
            font-size: 18px;
          }

          .wsfd-section
          .wsfd-description,

          .wsfd-section
          .wsfd-opportunities,

          .wsfd-section
          .wsfd-opportunity-title {

            font-size: 12.5px;
          }

          .wsfd-bottom-cta {
            margin-top: 32px;
          }
        }

        /* =================================
           LARGE DESKTOP
        ================================= */

        @media (min-width: 1280px) {

          .wsfd-section {
            padding:
              64px 64px 34px;
          }

          .wsfd-grid {
            max-width: 1050px;

            column-gap: 48px;
            row-gap: 56px;
          }

          .wsfd-section
          .wsfd-country-name {
            font-size: 19px;
          }

          .wsfd-section
          .wsfd-description,

          .wsfd-section
          .wsfd-opportunities,

          .wsfd-section
          .wsfd-opportunity-title {

            font-size: 13px;
          }

          .wsfd-card-content {
            padding:
              14px 14px 18px;
          }
        }

        /* =================================
           IMAGE ASPECT RATIO FALLBACK
        ================================= */

        @supports not (aspect-ratio: 1 / 1) {

          .wsfd-image-wrapper::before {
            display: block;

            padding-top: 54.6875%;

            content: "";
          }

          .wsfd-image {
            position: absolute;

            inset: 0;
          }
        }

        /* =================================
           REDUCED MOTION ACCESSIBILITY
        ================================= */

        @media (prefers-reduced-motion: reduce) {

          .wsfd-section *,
          .wsfd-section *::before,
          .wsfd-section *::after {

            animation: none !important;

            transition: none !important;
          }

          .wsfd-section .wsfd-reveal {

            opacity: 1 !important;

            visibility: visible !important;

            transform: none !important;
          }

          .wsfd-button-shine {
            display: none;
          }
        }

      `}</style>
    </section>
  );
}
