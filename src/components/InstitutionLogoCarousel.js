
import { asset } from "@/lib/asset";

/* ==========================================
   INSTITUTION DATA
========================================== */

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
    name: "University of Melbourne",
    logo: "/institution-logos/logo-07.png",
  },
  {
    name: "Monash University",
    logo: "/institution-logos/logo-08.png",
  },
  {
    name: "University of Sydney",
    logo: "/institution-logos/logo-09.png",
  },
  {
    name: "Deakin University",
    logo: "/institution-logos/logo-10.png",
  },
  {
    name: "RMIT University",
    logo: "/institution-logos/logo-11.png",
  },
  {
    name: "La Trobe University",
    logo: "/institution-logos/logo-12.png",
  },
  {
    name: "Griffith University",
    logo: "/institution-logos/logo-13.png",
  },
  {
    name: "University of Adelaide",
    logo: "/institution-logos/logo-15.png",
  },
  {
    name: "Queensland University of Technology",
    logo: "/institution-logos/logo-16.png",
  },
  {
    name: "Flinders University",
    logo: "/institution-logos/logo-17.png",
  },
  {
    name: "Edith Cowan University",
    logo: "/institution-logos/logo-18.png",
  },
  {
    name: "Charles Sturt University",
    logo: "/institution-logos/logo-19.png",
  },
  {
    name: "Federation University",
    logo: "/institution-logos/logo-20.png",
  },
];

/* ==========================================
   LOGO CARD
   STATIC HOSTING COMPATIBLE
========================================== */

function LogoCard({
  institution,
  duplicate = false,
}) {
  return (
    <li
      className="pfec-institution-logo-card"
      title={duplicate ? undefined : institution.name}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(institution.logo)}
        alt={duplicate ? "" : institution.name}
        width={220}
        height={110}
        loading="eager"
        decoding="async"
        draggable={false}
        className="pfec-institution-logo-image"
        style={{
          display: "block",
          width: "100%",
          maxWidth: "100%",
          objectFit: "contain",
        }}
      />
    </li>
  );
}

/* ==========================================
   MAIN INSTITUTION CAROUSEL
========================================== */

export default function InstitutionLogoCarousel() {
  return (
    <section
      id="institutions"
      aria-labelledby="institution-title"
      className="pfec-institution-section"
    >
      {/* MAIN CONTAINER */}

      <div className="pfec-institution-container">

        {/* FIXED LEFT CONTENT */}

        <div className="pfec-institution-heading">

          <p className="pfec-institution-subtitle">
            Explore
          </p>

          <h2
            id="institution-title"
            className="pfec-institution-title"
          >
            20+ Institutions
            <br className="pfec-institution-break" />
            {" "}From Australia
          </h2>

        </div>

        {/* LOGO CAROUSEL */}

        <div className="pfec-institution-carousel">

          {/* LEFT GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pfec-institution-fade
              pfec-institution-fade-left
            "
          />

          {/* RIGHT GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pfec-institution-fade
              pfec-institution-fade-right
            "
          />

          {/* INFINITE MARQUEE TRACK */}

          <div className="pfec-institution-track">

            {/* ORIGINAL LOGO GROUP */}

            <ul
              aria-label="Australian institutions"
              className="pfec-institution-list"
            >
              {institutions.map((institution) => (
                <LogoCard
                  key={`original-${institution.name}`}
                  institution={institution}
                />
              ))}
            </ul>

            {/* DUPLICATE LOGO GROUP */}

            <ul
              aria-hidden="true"
              className="
                pfec-institution-list
                pfec-institution-duplicate
              "
            >
              {institutions.map((institution) => (
                <LogoCard
                  key={`duplicate-${institution.name}`}
                  institution={institution}
                  duplicate
                />
              ))}
            </ul>

          </div>
        </div>
      </div>

      {/* =====================================
          COMPONENT CSS
          STATIC HOSTING COMPATIBLE
      ===================================== */}

      <style>{`

        /* =================================
           MAIN SECTION
        ================================= */

        .pfec-institution-section {
          position: relative;
          isolation: isolate;
          display: block;

          width: 100%;
          min-width: 0;
          max-width: 100%;

          overflow: hidden;

          background-color: #ffffff;

          border-top: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;

          box-sizing: border-box;

          opacity: 1;
          visibility: visible;
        }

        .pfec-institution-section *,
        .pfec-institution-section *::before,
        .pfec-institution-section *::after {
          box-sizing: border-box;
        }

        /* =================================
           MAIN CONTAINER
        ================================= */

        .pfec-institution-container {
          position: relative;

          display: flex;
          flex-direction: column;

          width: 100%;
          min-width: 0;
          max-width: 1920px;

          margin: 0 auto;

          opacity: 1;
          visibility: visible;
        }

        /* =================================
           FIXED LEFT HEADING
        ================================= */

        .pfec-institution-heading {
          position: relative;
          z-index: 20;

          display: flex;
          flex-direction: column;

          align-items: center;
          justify-content: center;

          flex: 0 0 auto;

          width: 100%;

          padding: 16px 20px;

          text-align: center;

          background-color: #ffffff;

          border-bottom: 1px solid #e5e5e5;
        }

        .pfec-institution-subtitle {
          display: block;

          margin: 0 0 4px;
          padding: 0;

          color: #666666;

          font-family: inherit;
          font-size: 13px;
          font-weight: 500;

          line-height: 1.2;
          letter-spacing: 0.025em;
        }

        .pfec-institution-title {
          display: block;

          margin: 0;
          padding: 0;

          color: #25117e;

          font-family: inherit;
          font-size: 18px;
          font-weight: 800;

          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .pfec-institution-break {
          display: none;
        }

        /* =================================
           CAROUSEL CONTAINER
        ================================= */

        .pfec-institution-carousel {
          position: relative;

          display: flex;

          flex: 0 0 auto;

          align-items: center;

          width: 100%;
          min-width: 0;
          min-height: 76px;

          overflow: hidden;

          background-color: #ffffff;
        }

        /* =================================
           GRADIENT FADES
        ================================= */

        .pfec-institution-fade {
          position: absolute;

          top: 0;
          bottom: 0;

          z-index: 10;

          width: 20px;

          pointer-events: none;
        }

        .pfec-institution-fade-left {
          left: 0;

          background: linear-gradient(
            to right,
            #ffffff,
            rgba(255, 255, 255, 0.7),
            transparent
          );
        }

        .pfec-institution-fade-right {
          right: 0;

          background: linear-gradient(
            to left,
            #ffffff,
            rgba(255, 255, 255, 0.7),
            transparent
          );
        }

        /* =================================
           INFINITE MARQUEE TRACK
        ================================= */

        .pfec-institution-track {
          position: relative;

          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;

          align-items: center;

          flex: 0 0 auto;

          width: max-content;
          max-width: none;

          margin: 0;
          padding: 0;

          gap: 0;

          animation:
            pfecInstitutionMarquee
            35s
            linear
            infinite;

          will-change: transform;

          backface-visibility: hidden;
        }

        .pfec-institution-list {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;

          align-items: center;

          flex: 0 0 auto;

          width: max-content;
          max-width: none;

          list-style: none;

          margin: 0;
          padding: 0;

          gap: 0;
        }

        /* =================================
           LOGO CARD
        ================================= */

        .pfec-institution-logo-card {
          position: relative;

          display: flex;

          align-items: center;
          justify-content: center;

          flex: 0 0 auto;

          width: 145px;
          min-width: 145px;
          height: 76px;

          margin: 0;
          padding: 8px 16px;

          overflow: hidden;

          list-style: none;

          background-color: #ffffff;

          transition:
            background-color 300ms ease;
        }

        /* =================================
           LOGO IMAGE
        ================================= */

        .pfec-institution-logo-image {
          display: block;

          width: 100%;
          height: 54px;

          max-width: 100%;
          max-height: 100%;

          margin: 0;
          padding: 0;

          border: 0;

          object-fit: contain;
          object-position: center;

          mix-blend-mode: multiply;

          user-select: none;
          -webkit-user-drag: none;

          transition:
            transform 300ms ease-out;
        }

        /* =================================
           INFINITE MARQUEE ANIMATION
        ================================= */

        @keyframes pfecInstitutionMarquee {

          0% {
            transform: translate3d(0, 0, 0);
          }

          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        /* =================================
           SAFE ENTRANCE ANIMATION
        ================================= */

        @keyframes pfecInstitutionEnter {

          from {
            opacity: 0.65;
            transform: translate3d(0, 10px, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @media (
          prefers-reduced-motion: no-preference
        ) {

          .pfec-institution-container {
            animation:
              pfecInstitutionEnter
              700ms
              ease-out;
          }
        }

        /* =================================
           HOVER EFFECTS
        ================================= */

        @media (hover: hover) and (pointer: fine) {

          .pfec-institution-carousel:hover
          .pfec-institution-track {
            animation-play-state: paused;
          }

          .pfec-institution-logo-card:hover {
            background-color: #fafafa;
          }

          .pfec-institution-logo-card:hover
          .pfec-institution-logo-image {
            transform: scale(1.05);
          }
        }

        /* =================================
           TABLET: 640PX AND ABOVE
        ================================= */

        @media (min-width: 640px) {

          .pfec-institution-container {
            flex-direction: row;
            align-items: stretch;
          }

          .pfec-institution-heading {
            width: 190px;
            min-width: 190px;

            align-items: flex-start;

            padding: 12px 24px;

            text-align: left;

            border-bottom: 0;
            border-right: 1px solid #e5e5e5;
          }

          .pfec-institution-subtitle {
            font-size: 14px;
          }

          .pfec-institution-title {
            font-size: 17px;
          }

          .pfec-institution-break {
            display: block;
          }

          .pfec-institution-carousel {
            flex: 1 1 0%;

            width: auto;
            min-width: 0;
            min-height: 88px;
          }

          .pfec-institution-logo-card {
            width: 170px;
            min-width: 170px;
            height: 88px;
          }

          .pfec-institution-logo-image {
            height: 62px;
          }

          .pfec-institution-fade {
            width: 32px;
          }

          .pfec-institution-track {
            animation-duration: 45s;
          }
        }

        /* =================================
           DESKTOP: 1024PX AND ABOVE
        ================================= */

        @media (min-width: 1024px) {

          .pfec-institution-heading {
            width: 235px;
            min-width: 235px;

            padding-left: 32px;
            padding-right: 32px;
          }

          .pfec-institution-title {
            font-size: 20px;
          }

          .pfec-institution-carousel {
            min-height: 96px;
          }

          .pfec-institution-logo-card {
            width: 185px;
            min-width: 185px;
            height: 96px;
          }

          .pfec-institution-logo-image {
            height: 70px;
          }

          .pfec-institution-fade {
            width: 48px;
          }
        }

        /* =================================
           LARGE DESKTOP: 1280PX
        ================================= */

        @media (min-width: 1280px) {

          .pfec-institution-heading {
            width: 270px;
            min-width: 270px;

            padding-left: 40px;
            padding-right: 40px;
          }

          .pfec-institution-subtitle {
            font-size: 16px;
          }

          .pfec-institution-title {
            font-size: 22px;
          }

          .pfec-institution-logo-card {
            width: 200px;
            min-width: 200px;
          }

          .pfec-institution-logo-image {
            height: 74px;
          }
        }

        /* =================================
           EXTRA LARGE DESKTOP: 1536PX
        ================================= */

        @media (min-width: 1536px) {

          .pfec-institution-heading {
            width: 300px;
            min-width: 300px;

            padding-left: 48px;
            padding-right: 48px;
          }

          .pfec-institution-title {
            font-size: 24px;
          }

          .pfec-institution-logo-card {
            width: 215px;
            min-width: 215px;
          }

          .pfec-institution-track {
            animation-duration: 55s;
          }
        }

        /* =================================
           REDUCED MOTION ACCESSIBILITY
        ================================= */

        @media (prefers-reduced-motion: reduce) {

          .pfec-institution-container {
            animation: none !important;

            opacity: 1 !important;

            transform: none !important;
          }

          .pfec-institution-track {
            animation: none !important;

            transform: none !important;

            will-change: auto;
          }

          .pfec-institution-carousel {
            overflow-x: auto;
          }

          .pfec-institution-duplicate,
          .pfec-institution-fade {
            display: none !important;
          }

          .pfec-institution-logo-image {
            transition: none !important;
            transform: none !important;
          }
        }

      `}</style>
    </section>
  );
}
