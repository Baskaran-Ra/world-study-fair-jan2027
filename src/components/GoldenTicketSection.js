
"use client";

import { useEffect, useRef } from "react";
import LeadForm from "@/components/LeadForm";

/* ==========================================
   GOLDEN TICKET BENEFITS DATA
========================================== */

const withoutGoldenTicket = [
  {
    text: "Access to 150+ Institutions across 6 Countries",
  },
  {
    text: "Zero Application Fee for Select institutions",
  },
  {
    text: "More time spent while entering the event & while applying",
  },
  {
    text: "Limited access to Special Offers provided by PFEC and it's partners",
  },
];

const withGoldenTicket = [
  {
    text: "Access to 150+ Institutions across 6 Countries",
  },
  {
    text: "Zero Application Fee for Select Institutions",
  },
  {
    text: "Faster & Hassle Free Application process",
    highlight: true,
  },
  {
    text: "Instant Entry at the event (Only a quick check-in is required)",
    highlight: true,
  },
  {
    text: "300 AUD (or equivalent) Gift Voucher for all Successful Applicants",
    highlight: true,
  },
  {
    text: "Entry to pre-event workshops that will help students ace their applications",
    highlight: true,
  },
];

/* ==========================================
   DECORATIVE BLUE SLASHES
========================================== */

function GoldenSlashes() {
  return (
    <div
      aria-hidden="true"
      className="wsf-golden-slashes"
    >
      <span className="wsf-slash wsf-slash-one" />

      <span className="wsf-slash wsf-slash-two" />

      <span className="wsf-slash wsf-slash-three" />
    </div>
  );
}

/* ==========================================
   BENEFIT ITEM
========================================== */

function BenefitItem({
  children,
  highlight = false,
}) {
  return (
    <li className="wsf-benefit-item">
      <span
        aria-hidden="true"
        className="wsf-benefit-bullet"
      />

      <span
        className={
          highlight
            ? "wsf-benefit-text wsf-benefit-highlight"
            : "wsf-benefit-text"
        }
      >
        {children}
      </span>
    </li>
  );
}

/* ==========================================
   DESKTOP CURVED ARROW
========================================== */

function DesktopArrow() {
  return (
    <div className="wsf-desktop-arrow">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="220"
        height="75"
        viewBox="0 0 220 75"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M25 6 C25 56 112 76 202 30"
          stroke="#1D178A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        <g transform="translate(202 30) rotate(-26)">
          <path
            d="M-11 -6 L0 0 L-11 6"
            stroke="#1D178A"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

/* ==========================================
   MOBILE DOWNWARD ARROW
========================================== */

function MobileArrow() {
  return (
    <div className="wsf-mobile-arrow">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1D178A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v18" />

        <path d="m5 14 7 7 7-7" />
      </svg>
    </div>
  );
}

/* ==========================================
   REGISTRATION BUTTON
========================================== */

function RegistrationButton() {
  return (
    <a
      href="#register"
      className="wsf-golden-register-button"
    >
      <span className="wsf-button-label">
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
        className="wsf-golden-button-arrow"
      >
        <path d="M5 12h14" />

        <path d="m12 5 7 7-7 7" />
      </svg>

      <span
        aria-hidden="true"
        className="wsf-golden-button-shine"
      />
    </a>
  );
}

/* ==========================================
   MAIN GOLDEN TICKET SECTION
========================================== */

export default function GoldenTicketSection() {
  const containerRef = useRef(null);

  /* ========================================
     PRODUCTION-SAFE SCROLL REVEAL

     Content is visible before hydration.
     Animation starts when entering viewport.
  ======================================== */

  useEffect(() => {
    const root = containerRef.current;

    if (!root) return;

    const elements = Array.from(
      root.querySelectorAll(".wsf-scroll-reveal")
    );

    if (!elements.length) return;

    let observer = null;
    let motionQuery = null;

    function resetAnimations() {
      elements.forEach((element) => {
        element.removeAttribute("data-wsf-pending");
        element.removeAttribute("data-wsf-visible");
      });
    }

    function disconnectObserver() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    }

    function handleMotionChange(event) {
      if (event.matches) {
        disconnectObserver();
        resetAnimations();
      }
    }

    /* BROWSER COMPATIBILITY */

    if (
      typeof window === "undefined" ||
      typeof window.IntersectionObserver !== "function"
    ) {
      resetAnimations();
      return;
    }

    if (typeof window.matchMedia === "function") {
      motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );
    }

    if (motionQuery?.matches) {
      resetAnimations();
      return;
    }

    /* INITIALISE SCROLL OBSERVER */

    try {
      observer = new window.IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const element = entry.target;

            element.removeAttribute(
              "data-wsf-pending"
            );

            element.setAttribute(
              "data-wsf-visible",
              "true"
            );

            /*
              Animate only once.
              Prevent repeated hiding after scrolling.
            */

            observer?.unobserve(element);
          });
        },
        {
          threshold: 0,
          rootMargin: "0px 0px -20px 0px",
        }
      );

      elements.forEach((element) => {
        const rect =
          element.getBoundingClientRect();

        /*
          Only prepare elements below the viewport.

          Already visible content remains visible,
          preventing a flash during hydration.
        */

        if (rect.top >= window.innerHeight) {
          element.setAttribute(
            "data-wsf-pending",
            "true"
          );

          observer.observe(element);
        } else {
          element.setAttribute(
            "data-wsf-visible",
            "true"
          );
        }
      });

      /* REDUCED MOTION SUPPORT */

      if (motionQuery?.addEventListener) {
        motionQuery.addEventListener(
          "change",
          handleMotionChange
        );
      } else if (motionQuery?.addListener) {
        motionQuery.addListener(
          handleMotionChange
        );
      }
    } catch {
      disconnectObserver();
      resetAnimations();
    }

    /* REACT CLEANUP */

    return () => {
      disconnectObserver();

      resetAnimations();

      if (motionQuery?.removeEventListener) {
        motionQuery.removeEventListener(
          "change",
          handleMotionChange
        );
      } else if (motionQuery?.removeListener) {
        motionQuery.removeListener(
          handleMotionChange
        );
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="wsf-golden-ticket-section"
    >

      {/* =====================================
          SECTION 1 - REGISTRATION
      ===================================== */}

      <section
        id="register"
        aria-labelledby="registration-title"
        className="wsf-registration-section"
      >
        <div className="wsf-section-container">

          {/* REGISTRATION HEADING */}

          <div
            className="
              wsf-scroll-reveal
              wsf-registration-heading
            "
          >
            <h2
              id="registration-title"
              className="wsf-section-title font-display"
            >
              Register for PFEC Global&apos;s

              <br className="wsf-responsive-break" />

              {" "}

              World Study Fair (Jan 2027 Edition)
            </h2>

            <p className="wsf-registration-description">
              Our Team will First Assess your Profile. All Eligible
              Students will get a Golden Ticket.*

              <br className="wsf-responsive-break" />

              {" "}

              This ticket provides you access to{" "}

              <strong>
                priority service, gift voucher and other benefits!
              </strong>
            </p>
          </div>

          {/* =====================================
              REGISTRATION FORM AREA
          ===================================== */}

          <div
            className="
              wsf-scroll-reveal
              wsf-registration-form-area
            "
            style={{
              "--wsf-reveal-delay": "100ms",
            }}
          >

            {/* LEFT DECORATIVE SLASHES */}

            <div
              className="
                wsf-decoration
                wsf-decoration-left
              "
              aria-hidden="true"
            >
              <GoldenSlashes />
            </div>

            {/* EXISTING LEAD FORM */}

            <div className="wsf-lead-form-card">
              <LeadForm />
            </div>

            {/* RIGHT DECORATIVE SLASHES */}

            <div
              className="
                wsf-decoration
                wsf-decoration-right
              "
              aria-hidden="true"
            >
              <GoldenSlashes />
            </div>

          </div>

          {/* REGISTRATION DISCLAIMER */}

          <p
            className="
              wsf-scroll-reveal
              wsf-registration-disclaimer
            "
            style={{
              "--wsf-reveal-delay": "150ms",
            }}
          >
            *This offer is only applicable for the students who
            register at least 1 week prior to the event.

            <br className="wsf-responsive-break" />

            {" "}

            The terms of eligibility for the golden ticket are
            subject to PFEC&apos;s discretion. Talk to your
            counselor to learn more.
          </p>

        </div>
      </section>

      {/* =====================================
          SECTION 2 - GOLDEN TICKET BENEFITS
      ===================================== */}

      <section
        id="golden-ticket-benefits"
        aria-labelledby="golden-ticket-title"
        className="wsf-benefits-section"
      >
        <div className="wsf-section-container">

          {/* BENEFITS HEADING */}

          <div
            className="
              wsf-scroll-reveal
              wsf-benefits-heading
            "
          >
            <h2
              id="golden-ticket-title"
              className="wsf-section-title font-display"
            >
              If You Don&apos;t Get the Golden Ticket,

              <br className="wsf-responsive-break" />

              {" "}

              You May Miss Out on Some Exciting Rewards!
            </h2>

            <p className="wsf-benefits-description">
              Here&apos;s what makes the Golden Ticket Special.
            </p>
          </div>

          {/* =====================================
              GOLDEN TICKET COMPARISON
          ===================================== */}

          <div className="wsf-comparison-grid">

            {/* LEFT CARD - WITHOUT GOLDEN TICKET */}

            <div
              className="
                wsf-scroll-reveal
                wsf-comparison-column
              "
              style={{
                "--wsf-reveal-delay": "100ms",
              }}
            >
              <div
                className="
                  wsf-comparison-card
                  wsf-without-ticket-card
                "
              >
                <h3 className="wsf-comparison-title">
                  Without

                  <br />

                  Golden Ticket
                </h3>

                <ul className="wsf-benefits-list">
                  {withoutGoldenTicket.map((benefit) => (
                    <BenefitItem key={benefit.text}>
                      {benefit.text}
                    </BenefitItem>
                  ))}
                </ul>
              </div>

              {/* BEST OPTION DESCRIPTION */}

              <div className="wsf-best-option">
                <p>
                  <strong className="wsf-best-serif">
                    The Best Option
                  </strong>

                  {" "}

                  <span className="wsf-best-option-normal">
                    if you want a
                  </span>

                  <br />

                  <strong>
                    &apos;More Rewarding Experience&apos;
                  </strong>
                </p>

                <DesktopArrow />

                <MobileArrow />
              </div>
            </div>

            {/* RIGHT CARD - WITH GOLDEN TICKET */}

            <div
              className="
                wsf-scroll-reveal
                wsf-comparison-column
              "
              style={{
                "--wsf-reveal-delay": "200ms",
              }}
            >
              <div
                className="
                  wsf-comparison-card
                  wsf-with-ticket-card
                "
              >

                {/* GOLDEN SHINE EFFECT */}

                <span
                  aria-hidden="true"
                  className="wsf-ticket-card-shine"
                />

                <h3 className="wsf-comparison-title">
                  With the

                  <br />

                  Golden Ticket
                </h3>

                <ul className="wsf-benefits-list">
                  {withGoldenTicket.map((benefit) => (
                    <BenefitItem
                      key={benefit.text}
                      highlight={benefit.highlight}
                    >
                      {benefit.text}
                    </BenefitItem>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* =====================================
              BOTTOM REGISTRATION CTA
          ===================================== */}

          <div
            className="
              wsf-scroll-reveal
              wsf-bottom-registration
            "
            style={{
              "--wsf-reveal-delay": "150ms",
            }}
          >
            <p className="wsf-bottom-description">
              Let our Experts assess your profile and check your
              eligibility.
            </p>

            <RegistrationButton />
          </div>

        </div>
      </section>

      {/* =====================================
          SELF-CONTAINED COMPONENT CSS

          LAYOUT DOES NOT REQUIRE TAILWIND
      ===================================== */}

      <style>{`

        /* =================================
           MAIN SECTION
        ================================= */

        .wsf-golden-ticket-section {
          position: relative;
          isolation: isolate;

          display: block;

          width: 100%;
          min-width: 0;
          max-width: 100%;

          margin: 0;
          padding: 0;

          overflow: hidden;

          box-sizing: border-box;

          background-color: #F8EED3;

          background-image: linear-gradient(
            180deg,
            #C0C5F8 0%,
            #DADAF5 24%,
            #F8EED3 48%,
            #FBF1D4 82%,
            #FFFDF7 100%
          );

          font-family: inherit;

          opacity: 1;
          visibility: visible;
        }

        .wsf-golden-ticket-section *,
        .wsf-golden-ticket-section *::before,
        .wsf-golden-ticket-section *::after {
          box-sizing: border-box;
        }

        /* =================================
           SECTION CONTAINERS
        ================================= */

        .wsf-registration-section,
        .wsf-benefits-section {
          position: relative;
          isolation: isolate;

          display: block;

          width: 100%;
          min-width: 0;

          overflow: hidden;
        }

        .wsf-registration-section {
          padding: 40px 20px;

          scroll-margin-top: 80px;
        }

        .wsf-benefits-section {
          padding: 24px 20px 48px;
        }

        .wsf-section-container {
          position: relative;

          width: 100%;
          min-width: 0;
          max-width: 1440px;

          margin: 0 auto;
        }

        /* =================================
           SECTION HEADINGS
        ================================= */

        .wsf-registration-heading,
        .wsf-benefits-heading {
          width: 100%;
          max-width: 1000px;

          margin-left: auto;
          margin-right: auto;

          text-align: center;
        }

        .wsf-registration-heading {
          margin-bottom: 20px;
        }

        .wsf-benefits-heading {
          margin-bottom: 32px;
        }

        .wsf-golden-ticket-section
        .wsf-section-title {
          margin: 0;
          padding: 0;

          color: #1005A8;

          font-size: clamp(
            1.8rem,
            3vw,
            3rem
          );

          font-weight: 400;

          line-height: 1.1;

          letter-spacing: -0.015em;

          text-transform: uppercase;
        }

        .wsf-responsive-break {
          display: none;
        }

        /* =================================
           REGISTRATION DESCRIPTION
        ================================= */

        .wsf-golden-ticket-section
        .wsf-registration-description {
          max-width: 800px;

          margin: 16px auto 0;

          padding: 0;

          color: #333333;

          font-size: 13px;
          font-weight: 400;

          line-height: 1.625;
        }

        .wsf-registration-description strong {
          font-weight: 700;

          color: #101820;
        }

        /* =================================
           REGISTRATION FORM AREA
        ================================= */

        .wsf-registration-form-area {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          width: 100%;
          min-width: 0;
          max-width: 1000px;

          margin: 0 auto;
        }

        .wsf-lead-form-card {
          position: relative;

          z-index: 10;

          width: 100%;
          min-width: 0;
          max-width: 440px;

          padding: 16px;

          border: 1px solid
            rgba(255,255,255,0.8);

          border-radius: 12px;

          background-color: #FFFFFF;

          box-shadow:
            0 6px 30px
            rgba(0,0,0,0.08);
        }

        /* =================================
           DECORATIVE BLUE SLASHES
        ================================= */

        .wsf-decoration {
          position: absolute;

          top: 50%;

          display: none;

          transform: translateY(-50%);

          pointer-events: none;
        }

        .wsf-decoration-left {
          left: 5%;
        }

        .wsf-decoration-right {
          right: 5%;
        }

        .wsf-golden-slashes {
          display: flex;

          align-items: center;
          justify-content: center;

          gap: 8px;
        }

        .wsf-slash {
          display: block;

          flex: 0 0 auto;

          width: 28px;
          height: 48px;

          transform: skewX(-20deg);
        }

        .wsf-slash-one {
          background-color: #0F05A8;
        }

        .wsf-slash-two {
          background-color: #8E89BD;
        }

        .wsf-slash-three {
          background-color: #C9CAE5;
        }

        /* =================================
           REGISTRATION DISCLAIMER
        ================================= */

        .wsf-golden-ticket-section
        .wsf-registration-disclaimer {
          max-width: 850px;

          margin: 24px auto 0;

          padding: 0;

          color: #444444;

          font-size: 11px;
          font-weight: 400;

          line-height: 1.625;

          text-align: center;
        }

        /* =================================
           BENEFITS DESCRIPTION
        ================================= */

        .wsf-golden-ticket-section
        .wsf-benefits-description {
          margin: 16px 0 0;

          padding: 0;

          color: #444444;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.625;
        }

        /* =================================
           COMPARISON GRID
        ================================= */

        .wsf-comparison-grid {
          display: grid;

          grid-template-columns:
            minmax(0, 1fr);

          align-items: start;

          gap: 24px;

          width: 100%;
          min-width: 0;
          max-width: 850px;

          margin: 0 auto;
        }

        .wsf-comparison-column {
          position: relative;

          width: 100%;
          min-width: 0;
        }

        /* =================================
           COMMON COMPARISON CARD
        ================================= */

        .wsf-comparison-card {
          position: relative;
          isolation: isolate;

          width: 100%;
          min-width: 0;

          padding: 24px;

          overflow: hidden;

          border-radius: 12px;

          transition:
            transform 300ms ease,
            box-shadow 300ms ease;
        }

        /* =================================
           WITHOUT GOLDEN TICKET CARD
        ================================= */

        .wsf-without-ticket-card {
          color: #FFFFFF;

          border: 1px solid #7E78B2;

          background-color: #424375;

          background-image: linear-gradient(
            180deg,
            #150A42 0%,
            #424375 55%,
            #777FAD 100%
          );

          box-shadow:
            0 4px 15px
            rgba(0,0,0,0.12);
        }

        .wsf-without-ticket-card:hover {
          box-shadow:
            0 10px 25px
            rgba(0,0,0,0.18);
        }

        /* =================================
           WITH GOLDEN TICKET CARD
        ================================= */

        .wsf-with-ticket-card {
          color: #33220A;

          border: 1px solid #D8BC54;

          background-color: #FFE066;

          background-image: linear-gradient(
            150deg,
            #FFF5A8 0%,
            #FFE066 52%,
            #FFB800 100%
          );

          box-shadow:
            0 6px 18px
            rgba(109,82,16,0.16);
        }

        .wsf-with-ticket-card:hover {
          box-shadow:
            0 12px 30px
            rgba(109,82,16,0.24);
        }

        /* =================================
           CARD HEADINGS
        ================================= */

        .wsf-golden-ticket-section
        .wsf-comparison-title {
          position: relative;

          z-index: 2;

          margin: 0 0 24px;

          padding: 0;

          font-size: 23px;
          font-weight: 800;

          line-height: 1.15;

          letter-spacing: -0.025em;
        }

        .wsf-without-ticket-card
        .wsf-comparison-title {
          color: #FFFFFF;
        }

        .wsf-with-ticket-card
        .wsf-comparison-title {
          color: #7A500B;
        }

        /* =================================
           BENEFIT LIST
        ================================= */

        .wsf-golden-ticket-section
        .wsf-benefits-list {
          position: relative;

          z-index: 2;

          display: flex;
          flex-direction: column;

          gap: 20px;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .wsf-golden-ticket-section
        .wsf-benefit-item {
          display: flex;

          align-items: flex-start;

          gap: 12px;

          min-width: 0;

          margin: 0;
          padding: 0;

          list-style: none;
        }

        .wsf-benefit-bullet {
          display: block;

          flex: 0 0 auto;

          width: 9px;
          height: 14px;

          margin-top: 5px;

          background-color: #1708A8;

          transform: skewX(-20deg);
        }

        .wsf-benefit-text {
          display: block;

          min-width: 0;

          color: inherit;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.5;

          overflow-wrap: break-word;
        }

        .wsf-benefit-highlight {
          color: #1A1305;

          font-weight: 700;
        }

        /* =================================
           BEST OPTION DESCRIPTION
        ================================= */

        .wsf-best-option {
          position: relative;

          padding: 24px 12px 0;

          text-align: center;
        }

        .wsf-golden-ticket-section
        .wsf-best-option p {
          margin: 0;
          padding: 0;

          color: #2D2A7B;

          font-size: 14px;

          line-height: 1.625;
        }

        .wsf-best-option strong {
          color: #1005A8;

          font-weight: 800;
        }

        .wsf-best-serif {
          font-family:
            "Playfair Display",
            Georgia,
            "Times New Roman",
            Times,
            serif;
        }

        .wsf-best-option-normal {
          color: #3C3FA3;

          font-weight: 400;
        }

        /* =================================
           DESKTOP CURVED ARROW
        ================================= */

        .wsf-desktop-arrow {
          display: none;

          width: 240px;
          height: 80px;

          max-width: 100%;

          margin: 12px auto 0;
        }

        .wsf-desktop-arrow svg {
          display: block;

          width: 100%;
          height: 100%;

          overflow: visible;
        }

        /* =================================
           MOBILE DOWNWARD ARROW
        ================================= */

        .wsf-mobile-arrow {
          display: flex;

          align-items: center;
          justify-content: center;

          margin-top: 12px;
        }

        .wsf-mobile-arrow svg {
          display: block;

          width: 32px;
          height: 32px;
        }

        /* =================================
           BOTTOM REGISTRATION CTA
        ================================= */

        .wsf-bottom-registration {
          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          width: 100%;
          max-width: 800px;

          margin: 32px auto 0;

          text-align: center;
        }

        .wsf-golden-ticket-section
        .wsf-bottom-description {
          margin: 0 0 20px;

          padding: 0;

          color: #444444;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.625;
        }

        /* =================================
           REGISTRATION BUTTON
        ================================= */

        .wsf-golden-register-button {
          position: relative;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          gap: 12px;

          min-height: 48px;

          padding: 14px 24px;

          overflow: hidden;

          border: 0;
          border-radius: 10px;

          background-color: #EB4630;

          color: #FFFFFF;

          font-family: inherit;
          font-size: 14px;
          font-weight: 700;

          line-height: 1.25;

          text-decoration: none;

          cursor: pointer;

          transition:
            transform 300ms ease,
            background-color 300ms ease,
            box-shadow 300ms ease;
        }

        .wsf-button-label,
        .wsf-golden-button-arrow {
          position: relative;

          z-index: 2;
        }

        .wsf-golden-button-arrow {
          display: block;

          flex: 0 0 auto;

          width: 19px;
          height: 19px;

          transition: transform 300ms ease;
        }

        .wsf-golden-register-button:hover {
          background-color: #D93A25;

          color: #FFFFFF;

          box-shadow:
            0 8px 20px
            rgba(235,70,48,0.28);
        }

        .wsf-golden-register-button:focus-visible {
          outline: 2px solid #EB4630;

          outline-offset: 4px;
        }

        /* =================================
           BUTTON SHINE EFFECT
        ================================= */

        .wsf-golden-button-shine {
          position: absolute;

          top: 0;
          bottom: 0;
          left: -80%;

          width: 50%;

          pointer-events: none;

          transform: skewX(-25deg);

          background: linear-gradient(
            to right,
            transparent,
            rgba(255,255,255,0.3),
            transparent
          );

          transition: left 700ms ease;
        }

        /* =================================
           GOLDEN CARD SHINE
        ================================= */

        .wsf-ticket-card-shine {
          position: absolute;

          top: 0;
          bottom: 0;
          left: -100%;

          z-index: 1;

          width: 45%;

          pointer-events: none;

          transform: skewX(-25deg);

          background: linear-gradient(
            to right,
            transparent,
            rgba(255,255,255,0.3),
            transparent
          );
        }

        @keyframes wsfGoldenTicketCardShine {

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

        /* =================================
           IMPORTANT SCROLL ANIMATION FIX

           Visible by default.

           Content only becomes pending after
           successful observer initialisation.
        ================================= */

        .wsf-golden-ticket-section
        .wsf-scroll-reveal {
          opacity: 1;

          visibility: visible;

          transform: none;
        }

        /* =================================
           SCROLL FADE-IN AND SLIDE-UP
        ================================= */

        @media (prefers-reduced-motion: no-preference) {

          .wsf-golden-ticket-section
          .wsf-scroll-reveal {
            transition:
              opacity 750ms
                cubic-bezier(0.22,1,0.36,1),

              transform 750ms
                cubic-bezier(0.22,1,0.36,1);

            transition-delay:
              var(--wsf-reveal-delay,0ms);
          }

          .wsf-golden-ticket-section
          .wsf-scroll-reveal[data-wsf-pending="true"] {
            opacity: 0;

            transform:
              translate3d(0,24px,0);
          }

          .wsf-golden-ticket-section
          .wsf-scroll-reveal[data-wsf-visible="true"] {
            opacity: 1;

            transform:
              translate3d(0,0,0);
          }

          /*
            Prevent hidden form controls from
            remaining invisible during keyboard focus.
          */

          .wsf-golden-ticket-section
          .wsf-scroll-reveal:focus-within {
            opacity: 1;

            transform: none;

            transition-delay: 0ms;
          }

          .wsf-ticket-card-shine {
            animation:
              wsfGoldenTicketCardShine
              7s
              ease-in-out
              infinite;
          }

          @media (hover: hover) {

            .wsf-comparison-card:hover {
              transform:
                translateY(-4px);
            }

            .wsf-golden-register-button:hover {
              transform:
                translateY(-2px);
            }

            .wsf-golden-register-button:hover
            .wsf-golden-button-arrow {
              transform:
                translateX(4px);
            }

            .wsf-golden-register-button:hover
            .wsf-golden-button-shine {
              left: 130%;
            }
          }
        }

        /* =================================
           TABLET - 640PX
        ================================= */

        @media (min-width: 640px) {

          .wsf-registration-section {
            padding: 48px 32px;
          }

          .wsf-benefits-section {
            padding: 32px 32px 56px;
          }

          .wsf-registration-heading {
            margin-bottom: 24px;
          }

          .wsf-benefits-heading {
            margin-bottom: 40px;
          }

          .wsf-responsive-break {
            display: block;
          }

          .wsf-golden-ticket-section
          .wsf-registration-description {
            font-size: 15px;
          }

          .wsf-lead-form-card {
            padding: 24px;
          }

          .wsf-golden-ticket-section
          .wsf-registration-disclaimer {
            font-size: 12px;
          }

          .wsf-golden-ticket-section
          .wsf-benefits-description {
            font-size: 15px;
          }

          .wsf-comparison-card {
            padding: 28px;
          }

          .wsf-golden-ticket-section
          .wsf-comparison-title {
            font-size: 26px;
          }

          .wsf-benefit-text {
            font-size: 15px;
          }

          .wsf-benefit-bullet {
            width: 11px;
            height: 16px;
          }

          .wsf-best-option {
            padding-top: 28px;
          }

          .wsf-golden-ticket-section
          .wsf-best-option p {
            font-size: 15px;
          }

          .wsf-bottom-registration {
            margin-top: 40px;
          }

          .wsf-golden-ticket-section
          .wsf-bottom-description {
            font-size: 15px;
          }

          .wsf-golden-register-button {
            padding-left: 28px;
            padding-right: 28px;

            font-size: 16px;
          }
        }

        /* =================================
           TABLET LANDSCAPE - 768PX
        ================================= */

        @media (min-width: 768px) {

          .wsf-comparison-grid {
            grid-template-columns:
              repeat(2,minmax(0,1fr));

            gap: 20px;
          }

          .wsf-desktop-arrow {
            display: block;
          }

          .wsf-mobile-arrow {
            display: none;
          }
        }

        /* =================================
           DESKTOP - 1024PX
        ================================= */

        @media (min-width: 1024px) {

          .wsf-registration-section {
            padding: 56px 48px;
          }

          .wsf-benefits-section {
            padding: 40px 48px 64px;
          }

          .wsf-decoration {
            display: block;
          }

          .wsf-lead-form-card {
            max-width: 480px;

            padding: 28px;
          }

          .wsf-golden-ticket-section
          .wsf-registration-description {
            font-size: 16px;
          }

          .wsf-golden-ticket-section
          .wsf-registration-disclaimer {
            font-size: 13px;
          }

          .wsf-golden-ticket-section
          .wsf-benefits-description {
            font-size: 17px;
          }

          .wsf-comparison-grid {
            gap: 28px;
          }

          .wsf-comparison-card {
            padding: 32px;
          }

          .wsf-desktop-arrow {
            width: 270px;
          }

          .wsf-golden-ticket-section
          .wsf-best-option p {
            font-size: 16px;
          }

          .wsf-bottom-registration {
            margin-top: 48px;
          }

          .wsf-golden-ticket-section
          .wsf-bottom-description {
            font-size: 17px;
          }

          .wsf-golden-register-button {
            font-size: 17px;
          }
        }

        /* =================================
           LARGE DESKTOP - 1280PX
        ================================= */

        @media (min-width: 1280px) {

          .wsf-registration-section {
            padding: 64px;
          }

          .wsf-benefits-section {
            padding: 40px 64px 80px;
          }

          .wsf-decoration-left {
            left: 3%;
          }

          .wsf-decoration-right {
            right: 3%;
          }

          .wsf-golden-slashes {
            gap: 12px;
          }

          .wsf-slash {
            width: 36px;
            height: 64px;
          }

          .wsf-golden-ticket-section
          .wsf-registration-description {
            font-size: 17px;
          }

          .wsf-golden-ticket-section
          .wsf-comparison-title {
            font-size: 30px;
          }

          .wsf-benefit-text {
            font-size: 16px;
          }
        }

        /* =================================
           EXTRA LARGE DESKTOP - 1536PX
        ================================= */

        @media (min-width: 1536px) {

          .wsf-registration-section,
          .wsf-benefits-section {
            padding-left: 80px;
            padding-right: 80px;
          }
        }

        /* =================================
           REDUCED MOTION ACCESSIBILITY
        ================================= */

        @media (prefers-reduced-motion: reduce) {

          .wsf-golden-ticket-section
          .wsf-scroll-reveal {
            opacity: 1 !important;

            visibility: visible !important;

            transform: none !important;

            animation: none !important;

            transition: none !important;
          }

          .wsf-ticket-card-shine {
            display: none;

            animation: none !important;
          }

          .wsf-comparison-card,
          .wsf-golden-register-button,
          .wsf-golden-button-arrow,
          .wsf-golden-button-shine {
            animation: none !important;

            transition: none !important;

            transform: none !important;
          }

          .wsf-golden-button-shine {
            display: none;
          }
        }

      `}</style>
    </div>
  );
}
