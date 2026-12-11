
import Image from "next/image";
import { asset } from "@/lib/asset";
import CountUp from "./CountUp";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

/* =====================================
   STATISTICS
===================================== */

const stats = [
  {
    to: 22000,
    suffix: "+",
    label: ["Students", "Assisted"],
  },
  {
    to: 550,
    suffix: "+",
    label: ["Institutions across", "11 Countries"],
  },
  {
    to: 20,
    suffix: "+",
    label: ["Years of", "Experience"],
  },
  {
    to: 18,
    suffix: "",
    label: ["Offices across", "the Globe"],
  },
];

/* =====================================
   LEGAL LINKS
===================================== */

const legal = [
  {
    href: "https://pfecglobal.com.lk/terms-of-use/",
    label: "Terms & Conditions",
  },
  {
    href: "https://pfecglobal.com.lk/privacy-policy/",
    label: "Privacy Policy",
  },
];

/* =====================================
   FOOTER COMPONENT
===================================== */

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden">

      {/* =================================
          MAIN FOOTER
      ================================= */}

      <div
        className="
          relative overflow-hidden
          bg-gradient-to-br
          from-[#f7fbfd]
          via-[#e6f3f9]
          to-[#c4e0ee]
          py-9 sm:py-11 lg:py-12
        "
      >

        {/* SUBTLE BACKGROUND DECORATION */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-24 -top-32
            h-[300px] w-[300px]
            rounded-full bg-white/30
            blur-[90px]
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-32 -left-20
            h-[280px] w-[280px]
            rounded-full bg-[#8cc9e5]/20
            blur-[90px]
          "
        />

        {/* FOOTER CONTENT */}

        <div
          className="
            relative z-10 mx-auto
            grid w-full max-w-[1200px]
            grid-cols-1 items-center
            gap-8 px-5

            sm:px-8

           lg:grid-cols-[minmax(0,1fr)_390px]
lg:gap-10
            lg:px-10
          "
        >

          {/* =================================
              LEFT CONTENT
          ================================= */}

          <Reveal className="min-w-0 max-w-[850px]">

            {/* LOGO */}

          <Image
  src={asset("/pfec_footer.png")}
  alt="PFEC Global - Study Abroad | Visa"
  width={500}
  height={153}
  priority
  className="
    h-10 w-auto
    rounded-sm object-contain
    sm:h-11
  "
/>

            {/* HEADING */}

            <h2
  className={`
    ${bebas.className}
    mt-4
    max-w-[800px]
    text-[20px]
    uppercase
    leading-[1.2]
    tracking-wide
    text-[#182c91]
    sm:text-[26px]
    lg:text-[36px]
  `}
>
  Your Study Abroad Journey Starts With One Conversation.
</h2>

            {/* DESCRIPTION */}

            <p
              className="
                mt-3 max-w-[650px]
                text-[10px]
                leading-[1.6]
                text-[#343b43]

                sm:text-[11px]
                lg:text-[16px]
              "
            >
              Beginning in 2006, PFEC Global&rsquo;s expertise in student
              migration consultancy evolved from a single Melbourne office
              to a multinational presence, spanning Australia, Bangladesh,
              Sri Lanka, and India. We now proudly represent international
              educational institutions, consistently turning students&rsquo;
              dreams into their reality.
            </p>

            {/* CTA */}

            <div className="mt-4">
              <CtaButton size="md">
                Book Free Consultation
              </CtaButton>
            </div>

          </Reveal>


          {/* =================================
              RIGHT STATISTICS
          ================================= */}

         
<ul
  className="
    grid grid-cols-2
    gap-3
    sm:gap-4
    lg:w-full
  "
>
  {stats.map((stat, index) => (
    <Reveal
      as="li"
      key={stat.label.join(" ")}
      delay={index * 90}
      className="
        group flex min-h-[95px]
        flex-col justify-center
        rounded-xl
        border border-white/90
        bg-white/95
        px-4 py-4

        shadow-[0_4px_14px_rgba(30,60,90,0.06)]

        transition-all duration-300
        hover:-translate-y-1.5
        hover:bg-white
        hover:shadow-[0_10px_24px_rgba(30,60,90,0.12)]

        sm:min-h-[105px]
        sm:px-5 sm:py-4
      "
    >
      <CountUp
        to={stat.to}
        suffix={stat.suffix}
        className="
          block text-[21px]
          font-extrabold
          leading-tight
          text-[#ed4635]
          sm:text-[24px]
        "
      />

      <p
        className="
          mt-1 text-[10px]
          leading-[1.4]
          text-[#62676d]
          sm:text-[12px]
        "
      >
        {stat.label[0]}
        <br />
        {stat.label[1]}
      </p>
    </Reveal>
  ))}
</ul>


        </div>

      </div>


      {/* =================================
          BOTTOM LEGAL BAR
      ================================= */}

      <div
        className="
          border-t border-[#a9cddd]/50
          bg-[#c4e0ee]
        "
      >

        <div
          className="
            mx-auto flex max-w-[1200px]
            flex-col items-center
            justify-between gap-3
            px-5 py-3

            text-[10px]
            text-[#42515b]

            sm:flex-row
            sm:px-8 sm:text-[11px]
            lg:px-10
          "
        >

          {/* COPYRIGHT */}

          <p>
            &copy; {new Date().getFullYear()} PFEC Global |
            All Rights Reserved
          </p>

          {/* LEGAL LINKS */}

          <nav
            aria-label="Legal"
            className="
              flex flex-wrap
              justify-center gap-x-6 gap-y-2
            "
          >
            {legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  transition-colors
                  duration-200
                  hover:text-[#1005a8]
                "
              >
                {item.label}
              </a>
            ))}
          </nav>

        </div>

      </div>

    </footer>
  );
}
