
"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/* ==========================================
   HERO ASSETS
========================================== */

const HERO_ASSETS = {
  banner: "/world-study-fair-banner.png",
};

/* ==========================================
   DESTINATION DATA
========================================== */

const DESTINATIONS = [
  { id: "uk", name: "UK" },
  { id: "canada", name: "Canada" },
  { id: "south-korea", name: "South Korea" },
  { id: "dubai", name: "Dubai" },
  { id: "malaysia", name: "Malaysia" },
  { id: "ireland", name: "Ireland" },
  { id: "australia", name: "Australia" },
  { id: "new-zealand", name: "New Zealand" },
];

/* ==========================================
   FIREWORK CONFIGURATION
========================================== */

const CELEBRATION_CONFIG = {
  duration: 120000,
  desktopInterval: 850,
  mobileInterval: 1500,
  desktopParticles: 420,
  mobileParticles: 150,
  desktopConfetti: 65,
  mobileConfetti: 25,
};

const COLORS = [
  "#FFD700",
  "#FFB800",
  "#FFC107",
  "#FFF4CE",
  "#FFFFFF",
  "#FF9500",
  "#D4AF37",
  "#FFE57F",
  "#EB4C37",
  "#A5B4FC",
];

/* ==========================================
   COUNTRY FLAGS
   INLINE SVG - NO EXTERNAL IMAGE REQUESTS
========================================== */

function CountryFlag({ id }) {
  const props = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: 24,
    height: 24,
    className: "wsf-flag-svg",
    "aria-hidden": true,
  };

  switch (id) {
    case "uk":
      return (
        <svg {...props}>
          <rect width="24" height="24" fill="#012169" />

          <path
            d="M0 0L24 24M24 0L0 24"
            stroke="#FFFFFF"
            strokeWidth="4"
          />

          <path
            d="M0 0L24 24M24 0L0 24"
            stroke="#C8102E"
            strokeWidth="1.6"
          />

          <path
            d="M12 0V24M0 12H24"
            stroke="#FFFFFF"
            strokeWidth="6"
          />

          <path
            d="M12 0V24M0 12H24"
            stroke="#C8102E"
            strokeWidth="3"
          />
        </svg>
      );

    case "canada":
      return (
        <svg {...props}>
          <rect width="24" height="24" fill="#FFFFFF" />

          <path
            d="M0 0H6.5V24H0ZM17.5 0H24V24H17.5Z"
            fill="#D80621"
          />

          <path
            d="M12 5L14 9L17 8L15 12L17 13L13 15L13 19H11L11 15L7 13L9 12L7 8L10 9Z"
            fill="#D80621"
          />
        </svg>
      );

    case "south-korea":
      return (
        <svg {...props}>
          <rect width="24" height="24" fill="#FFFFFF" />

          <path
            d="M7.5 12A4.5 4.5 0 0 1 16.5 12Z"
            fill="#CD2E3A"
          />

          <path
            d="M7.5 12A4.5 4.5 0 0 0 16.5 12Z"
            fill="#0047A0"
          />

          <circle
            cx="9.75"
            cy="12"
            r="2.25"
            fill="#CD2E3A"
          />

          <circle
            cx="14.25"
            cy="12"
            r="2.25"
            fill="#0047A0"
          />

          <path
            d="M5 7L8 4M6 8L9 5M16 19L19 16M15 18L18 15M16 5L19 8M5 17L8 20"
            stroke="#111111"
            strokeWidth="1.3"
          />
        </svg>
      );

    case "dubai":
      return (
        <svg {...props}>
          <rect width="24" height="8" fill="#00732F" />

          <rect
            y="8"
            width="24"
            height="8"
            fill="#FFFFFF"
          />

          <rect
            y="16"
            width="24"
            height="8"
            fill="#000000"
          />

          <rect
            width="7.5"
            height="24"
            fill="#FF0000"
          />
        </svg>
      );

    case "malaysia":
      return (
        <svg {...props}>
          <rect width="24" height="24" fill="#FFFFFF" />

          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect
              key={y}
              width="24"
              height="2"
              y={y}
              fill="#CC0001"
            />
          ))}

          <rect
            width="13"
            height="12.5"
            fill="#010066"
          />

          <circle
            cx="6"
            cy="6"
            r="3.5"
            fill="#FFCC00"
          />

          <circle
            cx="7.4"
            cy="5.7"
            r="2.8"
            fill="#010066"
          />

          <circle
            cx="10"
            cy="6"
            r="1.5"
            fill="#FFCC00"
          />
        </svg>
      );

    case "ireland":
      return (
        <svg {...props}>
          <rect width="8" height="24" fill="#169B62" />

          <rect
            x="8"
            width="8"
            height="24"
            fill="#FFFFFF"
          />

          <rect
            x="16"
            width="8"
            height="24"
            fill="#FF883E"
          />
        </svg>
      );

    case "australia":
    case "new-zealand":
      return (
        <svg {...props}>
          <rect
            width="24"
            height="24"
            fill={
              id === "australia"
                ? "#00008B"
                : "#00247D"
            }
          />

          <path
            d="M0 0L12 12M12 0L0 12"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          <path
            d="M0 6H12M6 0V12"
            stroke="#FFFFFF"
            strokeWidth="3"
          />

          <path
            d="M0 6H12M6 0V12"
            stroke="#CC142B"
            strokeWidth="1.5"
          />

          {[
            [17, 6.5],
            [20, 11],
            [17, 17],
            [14.5, 12],
          ].map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="1.2"
              fill={
                id === "australia"
                  ? "#FFFFFF"
                  : "#CC142B"
              }
              stroke="#FFFFFF"
              strokeWidth="0.4"
            />
          ))}

          {id === "australia" && (
            <circle
              cx="6"
              cy="18"
              r="1.6"
              fill="#FFFFFF"
            />
          )}
        </svg>
      );

    default:
      return null;
  }
}

/* ==========================================
   CALENDAR ICON
========================================== */

function CalendarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="wsf-event-icon"
    >
      <rect
        x="3"
        y="4"
        width="15"
        height="16"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />

      <path
        d="M3 9H18M7 2.5V5.5M14 2.5V5.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      <circle
        cx="17.5"
        cy="17.5"
        r="4.2"
        fill="#1216B9"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <path
        d="M17.5 15.6V17.6L19 18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ==========================================
   LOCATION ICON
========================================== */

function LocationIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="wsf-event-icon"
    >
      <path
        d="M12 21C16 16.8 19 13.1 19 9.2C19 5.2 15.9 2 12 2C8.1 2 5 5.2 5 9.2C5 13.1 8 16.8 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <circle
        cx="12"
        cy="9.2"
        r="2.6"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

/* ==========================================
   REGISTRATION BUTTON
========================================== */

function RegistrationButton({ href }) {
  return (
    <a
      href={href}
      className="wsf-register-button"
    >
      <span>Sign Me Up!</span>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="wsf-button-arrow"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>

      <span
        aria-hidden="true"
        className="wsf-button-shine"
      />
    </a>
  );
}

/* ==========================================
   TWO-MINUTE DIWALI FIREWORKS

   All browser APIs are inside useEffect.
   No browser APIs execute during static build.
========================================== */

function CelebrationFireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    let ctx;

    try {
      ctx = canvas.getContext("2d", {
        alpha: true,
      });
    } catch {
      return;
    }

    if (!ctx) return;

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          )
        : null;

    if (motionQuery?.matches) return;

    let width = 0;
    let height = 0;
    let mobile = false;

    let stopped = false;
    let visible = true;

    let frameId = null;
    let stopTimer = null;
    let resizeObserver = null;
    let intersectionObserver = null;

    let lastFrame = 0;
    let lastLaunch = -2000;
    let lastFountain = -4000;
    let lastConfetti = 0;

    let rockets = [];
    let sparks = [];
    let confetti = [];

    const startTime = performance.now();

    const random = (min, max) =>
      min + Math.random() * (max - min);

    const pick = (items) =>
      items[Math.floor(Math.random() * items.length)];

    /* CANVAS DIMENSIONS */

    function resize() {
      if (stopped) return;

      const rect = canvas.getBoundingClientRect();

      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }

      width = rect.width;
      height = rect.height;

      mobile = window.innerWidth < 768;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
      );

      const nextWidth = Math.max(
        1,
        Math.round(width * dpr)
      );

      const nextHeight = Math.max(
        1,
        Math.round(height * dpr)
      );

      if (
        canvas.width !== nextWidth ||
        canvas.height !== nextHeight
      ) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );
    }

    /* CREATE SPARK */

    function createSpark(
      x,
      y,
      angle,
      speed,
      color,
      type
    ) {
      return {
        x,
        y,

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,

        color,
        life: 1,

        size: random(0.7, 1.7),

        decay:
          type === "willow"
            ? random(0.008, 0.015)
            : random(0.012, 0.024),

        gravity:
          type === "willow"
            ? 0.065
            : 0.035,

        friction:
          type === "willow"
            ? 0.985
            : 0.975,

        trailLength:
          type === "willow" ? 10 : 6,

        trail: [],
      };
    }

    /* ROCKET LAUNCH */

    function launch() {
      if (width <= 0 || height <= 0) {
        return;
      }

      const x = random(
        width * 0.08,
        width * 0.92
      );

      rockets.push({
        x,
        y: height + 10,

        targetX: x + random(-30, 30),

        targetY: random(
          height * 0.12,
          height * 0.48
        ),

        speed: random(5.5, 8.5),

        type: pick([
          "chrysanthemum",
          "willow",
          "starburst",
          "ring",
          "double",
        ]),

        trail: [],
      });
    }

    /* FIREWORK EXPLOSION */

    function explode(x, y, type) {
      const limit = mobile
        ? CELEBRATION_CONFIG.mobileParticles
        : CELEBRATION_CONFIG.desktopParticles;

      const count = Math.min(
        mobile ? 32 : 72,
        Math.max(0, limit - sparks.length)
      );

      const baseColor = pick(COLORS);

      for (let i = 0; i < count; i++) {
        let angle =
          (i / count) * Math.PI * 2;

        let speed = random(1.5, 4.5);

        let color = baseColor;

        if (type === "chrysanthemum") {
          speed = random(2.5, 4.8);

          color =
            i % 4 === 0
              ? "#FFF4CE"
              : baseColor;
        }

        if (type === "willow") {
          speed = random(2.2, 4.6);

          color = pick([
            "#FFD700",
            "#FFB900",
            "#D4AF37",
            "#FFF1B0",
          ]);
        }

        if (type === "starburst") {
          angle =
            ((i % 8) / 8) *
              Math.PI *
              2 +
            random(-0.1, 0.1);

          speed = random(1.2, 5);
        }

        if (type === "ring") {
          speed = 3.8;
        }

        if (type === "double") {
          speed = i % 2 === 0 ? 2 : 4.7;

          color =
            i % 2 === 0
              ? "#FFFFFF"
              : baseColor;
        }

        sparks.push(
          createSpark(
            x,
            y,
            angle,
            speed,
            color,
            type
          )
        );
      }
    }

    /* DIWALI GOLDEN FOUNTAIN */

    function fountain() {
      const limit = mobile
        ? CELEBRATION_CONFIG.mobileParticles
        : CELEBRATION_CONFIG.desktopParticles;

      const x =
        Math.random() > 0.5
          ? width * 0.08
          : width * 0.92;

      const count = Math.min(
        mobile ? 15 : 32,
        Math.max(0, limit - sparks.length)
      );

      for (let i = 0; i < count; i++) {
        sparks.push(
          createSpark(
            x,
            height,
            random(
              -Math.PI * 0.72,
              -Math.PI * 0.28
            ),
            random(3, 8),
            pick([
              "#FFD700",
              "#FFC107",
              "#FFF4CE",
              "#FF9500",
            ]),
            "willow"
          )
        );
      }
    }

    /* CONFETTI */

    function createConfetti(initial = false) {
      return {
        x: random(0, width),

        y: initial
          ? random(-height, height)
          : -15,

        size: mobile
          ? random(3, 6)
          : random(4, 8),

        color: pick(COLORS),

        vx: random(-0.5, 0.5),

        vy: random(0.7, 1.9),

        rotation: random(0, Math.PI * 2),

        rotationSpeed: random(-0.045, 0.045),

        phase: random(0, Math.PI * 2),

        opacity: random(0.4, 0.75),

        shape: pick([
          "square",
          "circle",
          "ribbon",
          "star",
        ]),
      };
    }

    /* DRAW STAR */

    function drawStar(radius) {
      ctx.beginPath();

      for (let i = 0; i < 10; i++) {
        const angle =
          (Math.PI * i) / 5 - Math.PI / 2;

        const r =
          i % 2 === 0
            ? radius
            : radius * 0.4;

        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.closePath();
      ctx.fill();
    }

    /* PAUSE ANIMATION */

    function pause() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }

      lastFrame = 0;
    }

    /* STOP AND CLEANUP */

    function stop() {
      stopped = true;

      pause();

      if (stopTimer !== null) {
        window.clearTimeout(stopTimer);
        stopTimer = null;
      }

      rockets = [];
      sparks = [];
      confetti = [];

      ctx.clearRect(0, 0, width, height);

      canvas.style.opacity = "0";

      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();

      window.removeEventListener("resize", resize);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      if (motionQuery?.removeEventListener) {
        motionQuery.removeEventListener(
          "change",
          handleMotion
        );
      } else if (motionQuery?.removeListener) {
        motionQuery.removeListener(handleMotion);
      }
    }

    /* MAIN ANIMATION */

    function animate(timestamp) {
      frameId = null;

      if (
        stopped ||
        !visible ||
        document.hidden
      ) {
        return;
      }

      const elapsed = timestamp - startTime;

      const remaining =
        CELEBRATION_CONFIG.duration - elapsed;

      if (remaining <= 0) {
        stop();
        return;
      }

      if (width <= 0 || height <= 0) {
        resize();

        frameId =
          window.requestAnimationFrame(animate);

        return;
      }

      const delta = lastFrame
        ? Math.min(
            (timestamp - lastFrame) / 16.667,
            2
          )
        : 1;

      lastFrame = timestamp;

      ctx.clearRect(0, 0, width, height);

      canvas.style.opacity = String(
        Math.min(1, remaining / 3000)
      );

      const finishing = remaining < 3500;

      const interval = mobile
        ? CELEBRATION_CONFIG.mobileInterval
        : CELEBRATION_CONFIG.desktopInterval;

      /* LAUNCH ROCKETS */

      if (
        !finishing &&
        elapsed - lastLaunch >= interval &&
        rockets.length < (mobile ? 2 : 4)
      ) {
        launch();

        if (
          !mobile &&
          Math.random() > 0.7 &&
          rockets.length < 4
        ) {
          launch();
        }

        lastLaunch = elapsed;
      }

      /* GOLDEN FOUNTAIN */

      if (
        !finishing &&
        elapsed - lastFountain > 4500
      ) {
        fountain();
        lastFountain = elapsed;
      }

      /* GENERATE CONFETTI */

      const confettiLimit = mobile
        ? CELEBRATION_CONFIG.mobileConfetti
        : CELEBRATION_CONFIG.desktopConfetti;

      if (
        !finishing &&
        elapsed - lastConfetti > 250 &&
        confetti.length < confettiLimit
      ) {
        confetti.push(createConfetti());

        lastConfetti = elapsed;
      }

      /* UPDATE ROCKETS */

      rockets = rockets.filter((rocket) => {
        rocket.trail.push({
          x: rocket.x,
          y: rocket.y,
        });

        if (rocket.trail.length > 10) {
          rocket.trail.shift();
        }

        const dx =
          rocket.targetX - rocket.x;

        const dy =
          rocket.targetY - rocket.y;

        const distance = Math.hypot(dx, dy);

        if (
          distance <=
          rocket.speed * delta + 4
        ) {
          explode(
            rocket.targetX,
            rocket.targetY,
            rocket.type
          );

          return false;
        }

        rocket.x +=
          (dx / distance) *
          rocket.speed *
          delta;

        rocket.y +=
          (dy / distance) *
          rocket.speed *
          delta;

        rocket.speed *= Math.pow(
          1.012,
          delta
        );

        rocket.trail.forEach(
          (point, index) => {
            const opacity =
              (index + 1) /
              rocket.trail.length;

            ctx.globalAlpha =
              opacity * 0.8;

            ctx.fillStyle = "#FFB800";

            ctx.beginPath();

            ctx.arc(
              point.x,
              point.y,
              opacity * 2,
              0,
              Math.PI * 2
            );

            ctx.fill();
          }
        );

        ctx.globalAlpha = 1;

        ctx.fillStyle = "#FFF4CE";

        ctx.beginPath();

        ctx.arc(
          rocket.x,
          rocket.y,
          2.2,
          0,
          Math.PI * 2
        );

        ctx.fill();

        return true;
      });

      /* UPDATE FIREWORK SPARKS */

      sparks = sparks.filter((spark) => {
        spark.life -= spark.decay * delta;

        if (spark.life <= 0) {
          return false;
        }

        spark.trail.push({
          x: spark.x,
          y: spark.y,
        });

        if (
          spark.trail.length >
          spark.trailLength
        ) {
          spark.trail.shift();
        }

        spark.vx *= Math.pow(
          spark.friction,
          delta
        );

        spark.vy *= Math.pow(
          spark.friction,
          delta
        );

        spark.vy += spark.gravity * delta;

        spark.x += spark.vx * delta;
        spark.y += spark.vy * delta;

        if (spark.trail.length > 1) {
          ctx.beginPath();

          ctx.moveTo(
            spark.trail[0].x,
            spark.trail[0].y
          );

          for (
            let i = 1;
            i < spark.trail.length;
            i++
          ) {
            ctx.lineTo(
              spark.trail[i].x,
              spark.trail[i].y
            );
          }

          ctx.lineTo(spark.x, spark.y);

          ctx.globalAlpha =
            spark.life * 0.7;

          ctx.strokeStyle = spark.color;

          ctx.lineWidth =
            spark.size * 0.8;

          ctx.lineCap = "round";

          ctx.stroke();
        }

        ctx.globalAlpha = spark.life;

        ctx.fillStyle = spark.color;

        ctx.beginPath();

        ctx.arc(
          spark.x,
          spark.y,
          spark.size,
          0,
          Math.PI * 2
        );

        ctx.fill();

        return true;
      });

      /* UPDATE CONFETTI */

      confetti = confetti.filter((particle) => {
        particle.phase += 0.025 * delta;

        particle.x +=
          (
            particle.vx +
            Math.sin(particle.phase) * 0.4
          ) * delta;

        particle.y += particle.vy * delta;

        particle.rotation +=
          particle.rotationSpeed * delta;

        if (particle.y > height + 25) {
          return false;
        }

        ctx.save();

        ctx.translate(
          particle.x,
          particle.y
        );

        ctx.rotate(particle.rotation);

        ctx.scale(
          Math.cos(particle.phase) * 0.65 +
            0.35,
          1
        );

        ctx.globalAlpha = particle.opacity;

        ctx.fillStyle = particle.color;
        ctx.strokeStyle = particle.color;

        const s = particle.size;

        if (particle.shape === "circle") {
          ctx.beginPath();

          ctx.arc(
            0,
            0,
            s * 0.45,
            0,
            Math.PI * 2
          );

          ctx.fill();
        } else if (
          particle.shape === "star"
        ) {
          drawStar(s * 0.7);
        } else if (
          particle.shape === "ribbon"
        ) {
          ctx.beginPath();

          ctx.moveTo(-s / 2, -s);

          ctx.bezierCurveTo(
            s,
            -s / 2,
            -s,
            s / 2,
            s / 2,
            s
          );

          ctx.lineWidth = 1.5;

          ctx.stroke();
        } else {
          ctx.fillRect(
            -s / 2,
            -s / 2,
            s,
            s
          );
        }

        ctx.restore();

        return true;
      });

      ctx.globalAlpha = 1;

      frameId =
        window.requestAnimationFrame(animate);
    }

    /* RESUME ANIMATION */

    function resume() {
      if (
        !stopped &&
        visible &&
        !document.hidden &&
        frameId === null
      ) {
        lastFrame = 0;

        frameId =
          window.requestAnimationFrame(animate);
      }
    }

    function handleVisibility() {
      if (document.hidden) {
        pause();
      } else {
        const rect =
          canvas.getBoundingClientRect();

        visible =
          rect.bottom > 0 &&
          rect.top < window.innerHeight;

        resume();
      }
    }

    function handleMotion(event) {
      if (event.matches) {
        stop();
      }
    }

    /* INITIALISE */

    try {
      resize();

      const initialConfetti = mobile
        ? 14
        : 36;

      for (
        let i = 0;
        i < initialConfetti;
        i++
      ) {
        confetti.push(createConfetti(true));
      }

      canvas.style.opacity = "1";

      if (
        typeof window.IntersectionObserver ===
        "function"
      ) {
        intersectionObserver =
          new window.IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;

              if (visible) {
                resume();
              } else {
                pause();
              }
            },
            {
              threshold: 0.01,
            }
          );

        intersectionObserver.observe(canvas);
      }

      if (
        typeof window.ResizeObserver ===
        "function"
      ) {
        resizeObserver =
          new window.ResizeObserver(resize);

        resizeObserver.observe(canvas);
      }

      window.addEventListener(
        "resize",
        resize,
        { passive: true }
      );

      document.addEventListener(
        "visibilitychange",
        handleVisibility
      );

      if (motionQuery?.addEventListener) {
        motionQuery.addEventListener(
          "change",
          handleMotion
        );
      } else if (motionQuery?.addListener) {
        motionQuery.addListener(handleMotion);
      }

      stopTimer = window.setTimeout(
        stop,
        CELEBRATION_CONFIG.duration
      );

      resume();
    } catch {
      stop();
    }

    return stop;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="wsf-fireworks-canvas"
      style={{
        pointerEvents: "none",
        opacity: 0,
      }}
    />
  );
}

/* ==========================================
   HERO BACKGROUND
========================================== */

function HeroBackground() {
  return (
    <div
      className="wsf-hero-background"
      aria-hidden="true"
    >
      <div className="wsf-background-glow wsf-glow-left" />

      <div className="wsf-background-glow wsf-glow-right" />

      <div className="wsf-background-ticket-aura" />
    </div>
  );
}

/* ==========================================
   MAIN HERO COMPONENT
========================================== */

export default function Hero({
  registrationHref = "#register",
}) {
  return (
    <section
      id="top"
      aria-labelledby="wsf-hero-title"
      className="wsf-hero-section"
    >
      <div className="wsf-hero-container">

        {/* BACKGROUND */}

        <HeroBackground />

        {/* LEFT HEADLINE */}

        <div className="wsf-heading-block">

          <h1
            id="wsf-hero-title"
            className="wsf-main-title"
          >
            World Study Fair
          </h1>

          <div className="wsf-edition-wrapper">

            <p className="wsf-edition">
              FOURTH EDITION
            </p>

            <span
              aria-hidden="true"
              className="wsf-edition-line"
            />

          </div>

          <p className="wsf-main-description">
            Claim your Golden Ticket &amp; Study Abroad
            <br className="wsf-desktop-break" />
            {" "}
            with Exciting Rewards!
          </p>

        </div>

        {/* RIGHT EVENT DETAILS */}

        <div className="wsf-event-block">

          <p className="wsf-event-description">
            Make your study abroad journey more rewarding
            <br className="wsf-desktop-break" />
            {" "}
            with a 300 AUD gift voucher, huge scholarships
            <br className="wsf-desktop-break" />
            {" "}
            and much more.*
          </p>

          {/* EVENT INFORMATION CARD */}

          <div className="wsf-event-card">

            <div className="wsf-event-row">

              <CalendarIcon />

              <p className="wsf-event-text">
                <time dateTime="2027-01-30">
                  30 Jan 2027
                </time>

                {" | 11 AM - 4 PM"}
              </p>

            </div>

            <div className="wsf-event-row">

              <LocationIcon />

              <p className="wsf-event-text">
                The Kingsbury Colombo
              </p>

            </div>

          </div>

          {/* REGISTRATION BUTTON */}

          <div className="wsf-registration-wrapper">
            <RegistrationButton
              href={registrationHref}
            />
          </div>

        </div>

        {/* GOLDEN TICKET ARTWORK */}

        <div className="wsf-artwork">

          <div className="wsf-artwork-image-wrapper">

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(HERO_ASSETS.banner)}
              alt="World Study Fair Golden Ticket surrounded by international study destination landmarks"
              className="wsf-artwork-image"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "center bottom",
              }}
            />

          </div>

          {/* FLOATING COUNTRY PILLS */}

          <div
            className="wsf-destinations"
            aria-label="Study destinations"
          >

            {DESTINATIONS.map((item) => (
              <div
                key={item.id}
                className={
                  `wsf-destination-position wsf-position-${item.id}`
                }
              >

                <div className="wsf-destination-pill">

                  <span className="wsf-flag">
                    <CountryFlag id={item.id} />
                  </span>

                  <span className="wsf-country-name">
                    {item.name}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* TWO-MINUTE CELEBRATION */}

        <CelebrationFireworks />

      </div>

      {/* =====================================
          COMPLETE SELF-CONTAINED HERO CSS

          NO TAILWIND CSS DEPENDENCY
      ===================================== */}

      <style>{`

        /* =================================
           MAIN HERO RESET
        ================================= */

        .wsf-hero-section,
        .wsf-hero-section *,
        .wsf-hero-section *::before,
        .wsf-hero-section *::after {
          box-sizing: border-box;
        }

        .wsf-hero-section {
          position: relative;
          isolation: isolate;

          display: block;

          width: 100%;
          min-width: 0;
          max-width: 100%;

          margin: 0;
          padding: 0;

          overflow: hidden;

          color: #181818;

          background-color: #FBF0D1;

          font-family:
            "Montserrat",
            Arial,
            Helvetica,
            sans-serif;

          opacity: 1;
          visibility: visible;
        }

        .wsf-hero-section h1,
        .wsf-hero-section p {
          margin: 0;
          padding: 0;
        }

        /* =================================
           MAIN CONTAINER
        ================================= */

        .wsf-hero-container {
          position: relative;

          display: flex;
          flex-direction: column;
          align-items: center;

          width: 100%;
          max-width: 1920px;

          margin: 0 auto;

          padding-top: 28px;

          overflow: hidden;

          container-type: inline-size;
        }

        /* =================================
           HERO BACKGROUND
        ================================= */

        .wsf-hero-background {
          position: absolute;

          inset: 0;

          z-index: 0;

          overflow: hidden;

          pointer-events: none;

          background-color: #FBF0D1;

          background-image: linear-gradient(
            180deg,
            #FCF1CF 0%,
            #FCF1CF 34%,
            #EDE4D7 44%,
            #B5B4CF 56%,
            #797CD6 70%,
            #4146C8 85%,
            #151BC4 100%
          );
        }

        .wsf-background-glow {
          position: absolute;

          border-radius: 50%;

          pointer-events: none;

          filter: blur(40px);
        }

        .wsf-glow-left {
          top: -12%;
          left: -8%;

          width: 46%;
          height: 55%;

          background: radial-gradient(
            circle,
            rgba(255,250,232,0.5) 0%,
            transparent 72%
          );
        }

        .wsf-glow-right {
          right: -6%;
          bottom: 6%;

          width: 50%;
          height: 56%;

          background: radial-gradient(
            circle,
            rgba(116,122,242,0.3) 0%,
            transparent 75%
          );
        }

        .wsf-background-ticket-aura {
          position: absolute;

          left: 50%;
          bottom: 18%;

          width: 44%;
          height: 44%;

          transform: translateX(-50%);

          background: radial-gradient(
            ellipse at center,
            rgba(255,219,102,0.24) 0%,
            transparent 70%
          );

          filter: blur(24px);
        }

        /* =================================
           MAIN HEADLINE
        ================================= */

        .wsf-heading-block {
          position: relative;

          z-index: 20;

          width: 100%;
          max-width: 640px;

          padding: 0 20px;

          text-align: center;
        }

        .wsf-hero-section .wsf-main-title {
          margin: 0;

          font-family:
            "Playfair Display",
            Georgia,
            "Times New Roman",
            serif;

          font-size:
            clamp(32px, 8.4vw, 54px);

          font-weight: 700;

          line-height: 1.06;

          letter-spacing: -0.015em;

          color: #0E15C5;
        }

        .wsf-edition-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;

          margin-top: 10px;
        }

        .wsf-hero-section .wsf-edition {
          color: #1B1B1B;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.3;

          letter-spacing: 0.36em;

          text-transform: uppercase;
        }

        .wsf-edition-line {
          display: block;

          width: 148px;
          height: 1.5px;

          margin-top: 8px;

          background-color: #222222;
        }

        .wsf-hero-section
        .wsf-main-description {
          max-width: 440px;

          margin: 14px auto 0;

          color: #181818;

          font-size: 16px;
          font-weight: 400;

          line-height: 1.32;

          letter-spacing: -0.01em;
        }

        .wsf-desktop-break {
          display: none;
        }

        /* =================================
           EVENT DETAILS
        ================================= */

        .wsf-event-block {
          position: relative;

          z-index: 20;

          display: flex;
          flex-direction: column;
          align-items: center;

          width: 100%;
          max-width: 440px;

          margin-top: 20px;

          padding: 0 20px;

          text-align: center;
        }

        .wsf-hero-section
        .wsf-event-description {
          color: #1F1F1F;

          font-size: 13.5px;
          font-weight: 400;

          line-height: 1.42;
        }

        /* =================================
           BLUE EVENT CARD
        ================================= */

        .wsf-event-card {
          display: flex;
          flex-direction: column;
          justify-content: center;

          width: 100%;
          max-width: 320px;

          gap: 8px;

          margin-top: 14px;

          padding: 12px 16px;

          color: #FFFFFF;

          text-align: left;

          border-radius: 10px;

          background-color: #1216B9;

          box-shadow:
            0 5px 14px
            rgba(18,22,185,0.25);
        }

        .wsf-event-row {
          display: flex;
          align-items: center;

          gap: 10px;

          min-width: 0;
        }

        .wsf-event-icon {
          display: block;

          flex: 0 0 auto;

          width: 20px;
          height: 20px;

          color: #FFFFFF;
        }

        .wsf-hero-section .wsf-event-text {
          color: #FFFFFF;

          font-size: 13.5px;
          font-weight: 700;

          line-height: 1.25;

          letter-spacing: -0.01em;
        }

        /* =================================
           REGISTRATION BUTTON
        ================================= */

        .wsf-registration-wrapper {
          margin-top: 12px;
        }

        .wsf-register-button {
          position: relative;

          display: inline-flex;
          align-items: center;
          justify-content: center;

          gap: 10px;

          min-height: 42px;

          padding: 10px 20px;

          overflow: hidden;

          border: 0;
          border-radius: 8px;

          background-color: #EB4C37;

          color: #FFFFFF;

          font-family: inherit;
          font-size: 14px;
          font-weight: 700;

          line-height: 1.2;

          text-decoration: none;

          cursor: pointer;

          box-shadow:
            0 4px 12px
            rgba(235,76,55,0.18);

          transition:
            background-color 300ms ease,
            transform 300ms ease,
            box-shadow 300ms ease;
        }

        .wsf-register-button > span:first-child {
          position: relative;
          z-index: 2;
        }

        .wsf-button-arrow {
          position: relative;
          z-index: 2;

          display: block;

          flex: 0 0 auto;

          width: 17px;
          height: 17px;

          transition: transform 300ms ease;
        }

        .wsf-button-shine {
          position: absolute;

          top: 0;
          bottom: 0;
          left: -100%;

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

        .wsf-register-button:hover {
          color: #FFFFFF;

          background-color: #D93D28;

          transform: translateY(-2px);

          box-shadow:
            0 7px 18px
            rgba(235,76,55,0.25);
        }

        .wsf-register-button:hover
        .wsf-button-arrow {
          transform: translateX(3px);
        }

        .wsf-register-button:hover
        .wsf-button-shine {
          left: 145%;
        }

        .wsf-register-button:focus-visible {
          outline: 2px solid #1216B9;
          outline-offset: 4px;
        }

        /* =================================
           HERO ARTWORK
        ================================= */

        .wsf-artwork {
          position: relative;

          z-index: 10;

          width: 100%;

          aspect-ratio: 1.68 / 1;

          margin-top: 20px;
        }

        .wsf-artwork-image-wrapper {
          position: relative;

          width: 100%;
          height: 100%;
        }

        .wsf-artwork-image {
          display: block;

          width: 100%;
          height: 100%;

          margin: 0;
          padding: 0;

          object-fit: contain;
          object-position: center bottom;

          border: 0;

          user-select: none;
          -webkit-user-drag: none;
        }

        /* =================================
           FLOATING DESTINATION PILLS
        ================================= */

        .wsf-destinations {
          position: absolute;

          inset: 0;

          z-index: 20;

          pointer-events: none;
        }

        .wsf-destination-position {
          position: absolute;
        }

        .wsf-destination-pill {
          display: inline-flex;
          align-items: center;

          gap: 4px;

          padding: 3px 7px;

          border: 1px solid
            rgba(0,0,0,0.035);

          border-radius: 999px;

          background-color:
            rgba(255,255,255,0.96);

          box-shadow:
            0 4px 12px
            rgba(11,16,115,0.12);

          white-space: nowrap;

          pointer-events: auto;
        }

        .wsf-flag {
          display: inline-block;

          flex: 0 0 auto;

          width: 13px;
          height: 13px;

          overflow: hidden;

          border-radius: 50%;
        }

        .wsf-flag-svg {
          display: block;

          width: 100%;
          height: 100%;
        }

        .wsf-country-name {
          color: #222222;

          font-size: 9px;
          font-weight: 500;

          line-height: 1;

          white-space: nowrap;
        }

        /* =================================
           MOBILE FLAG POSITIONS
        ================================= */

        .wsf-position-uk {
          left: 3%;
          top: 22%;
        }

        .wsf-position-canada {
          left: 16.5%;
          top: 12%;
        }

        .wsf-position-south-korea {
          left: 8%;
          top: 46%;
        }

        .wsf-position-dubai {
          left: 24%;
          top: 63%;
        }

        .wsf-position-malaysia {
          right: 21%;
          top: 14%;
        }

        .wsf-position-ireland {
          right: 15%;
          top: 49%;
        }

        .wsf-position-australia {
          right: 3.5%;
          top: 31%;
        }

        .wsf-position-new-zealand {
          right: 3%;
          top: 6%;
        }

        /* =================================
           FIREWORK CANVAS
        ================================= */

        .wsf-fireworks-canvas {
          position: absolute;

          inset: 0;

          z-index: 40;

          display: block;

          width: 100%;
          height: 100%;

          margin: 0;
          padding: 0;

          pointer-events: none !important;

          user-select: none;

          opacity: 0;
        }

        /* =================================
           TABLET DESIGN
        ================================= */

        @media (min-width: 640px) {

          .wsf-hero-container {
            padding-top: 32px;
          }

          .wsf-hero-section
          .wsf-edition {
            font-size: 16px;
          }

          .wsf-edition-line {
            width: 180px;
          }

          .wsf-hero-section
          .wsf-main-description {
            font-size: 19px;
          }

          .wsf-hero-section
          .wsf-event-description {
            font-size: 15px;
          }

          .wsf-event-card {
            max-width: 340px;

            padding: 14px 20px;
          }

          .wsf-hero-section
          .wsf-event-text {
            font-size: 15px;
          }

          .wsf-register-button {
            min-height: 44px;

            font-size: 15px;
          }

          .wsf-artwork {
            aspect-ratio: 2.15 / 1;
          }

          .wsf-destination-pill {
            gap: 5px;

            padding: 4px 9px;
          }

          .wsf-flag {
            width: 16px;
            height: 16px;
          }

          .wsf-country-name {
            font-size: 11.5px;
          }
        }

        /* =================================
           DESKTOP DESIGN

           MATCH REFERENCE IMAGE
        ================================= */

        @media (min-width: 1024px) {

          .wsf-hero-container {
            display: block;

            padding: 0;

            aspect-ratio: 1.85 / 1;
          }

          /* LEFT HEADLINE */

          .wsf-heading-block {
            position: absolute;

            left: 6.5%;
            top: 6.8%;

            width: 49%;
            max-width: none;

            margin: 0;
            padding: 0;

            text-align: left;
          }

          .wsf-hero-section
          .wsf-main-title {
            font-size: 4.15vw;
            font-size: 4.15cqw;

            line-height: 1.06;
          }

          .wsf-edition-wrapper {
            align-items: flex-start;

            margin-top: 0.75vw;
            margin-top: 0.75cqw;
          }

          .wsf-hero-section
          .wsf-edition {
            font-size: 1.9vw;
            font-size: 1.9cqw;

            letter-spacing: 0.36em;
          }

          .wsf-edition-line {
            width: 18vw;
            width: 18cqw;

            margin-top: 0.65vw;
            margin-top: 0.65cqw;
          }

          .wsf-hero-section
          .wsf-main-description {
            max-width: none;

            margin: 0;

            margin-top: 0.9vw;
            margin-top: 0.9cqw;

            font-size: 2.05vw;
            font-size: 2.05cqw;

            line-height: 1.3;
          }

          .wsf-desktop-break {
            display: inline;
          }

          /* RIGHT EVENT DETAILS */

          .wsf-event-block {
            position: absolute;

            top: 5.8%;
            left: 61.5%;

            align-items: flex-start;

            width: 34%;
            max-width: none;

            margin: 0;
            padding: 0;

            text-align: left;
          }

          .wsf-hero-section
          .wsf-event-description {
            font-size: 1.22vw;
            font-size: 1.22cqw;

            line-height: 1.25;
          }

          /* EVENT CARD */

          .wsf-event-card {
            width: auto;
            max-width: none;

            gap: 0.55vw;
            gap: 0.55cqw;

            margin-top: 0.85vw;
            margin-top: 0.85cqw;

            padding: 0.85vw 1.2vw;
            padding: 0.85cqw 1.2cqw;

            border-radius: 0.65vw;
            border-radius: 0.65cqw;
          }

          .wsf-event-row {
            gap: 0.6vw;
            gap: 0.6cqw;
          }

          .wsf-event-icon {
            width: 1.35vw;
            height: 1.35vw;

            width: 1.35cqw;
            height: 1.35cqw;
          }

          .wsf-hero-section
          .wsf-event-text {
            font-size: 1.02vw;
            font-size: 1.02cqw;

            white-space: nowrap;
          }

          /* CTA */

          .wsf-registration-wrapper {
            margin-top: 0.85vw;
            margin-top: 0.85cqw;
          }

          .wsf-register-button {
            min-height: 0;

            gap: 0.65vw;
            gap: 0.65cqw;

            padding: 0.85vw 1.05vw;
            padding: 0.85cqw 1.05cqw;

            border-radius: 0.65vw;
            border-radius: 0.65cqw;

            font-size: 1.05vw;
            font-size: 1.05cqw;
          }

          .wsf-button-arrow {
            width: 1.15vw;
            height: 1.15vw;

            width: 1.15cqw;
            height: 1.15cqw;
          }

          /* HERO ARTWORK */

          .wsf-artwork {
            position: absolute;

            left: 0;
            right: 0;
            bottom: 0;

            width: 100%;
            height: 63.5%;

            margin: 0;

            aspect-ratio: auto;
          }

          /* FLAG DESIGN */

          .wsf-destination-pill {
            gap: 0.35vw;
            gap: 0.35cqw;

            padding: 0.27vw 0.55vw;
            padding: 0.27cqw 0.55cqw;
          }

          .wsf-flag {
            width: 1.3vw;
            height: 1.3vw;

            width: 1.3cqw;
            height: 1.3cqw;
          }

          .wsf-country-name {
            font-size: 0.82vw;
            font-size: 0.82cqw;
          }

          /* DESKTOP FLAG POSITIONS */

          .wsf-position-uk {
            left: 9.8%;
            right: auto;
            top: 27.5%;
          }

          .wsf-position-canada {
            left: 18.2%;
            right: auto;
            top: 26%;
          }

          .wsf-position-south-korea {
            left: 22%;
            right: auto;
            top: 47%;
          }

          .wsf-position-dubai {
            left: 31.6%;
            right: auto;
            top: 61%;
          }

          .wsf-position-malaysia {
            left: 68.4%;
            right: auto;
            top: 18.5%;
          }

          .wsf-position-ireland {
            left: 71%;
            right: auto;
            top: 42%;
          }

          .wsf-position-australia {
            left: 75.8%;
            right: auto;
            top: 28%;
          }

          .wsf-position-new-zealand {
            left: 82.5%;
            right: auto;
            top: 15.5%;
          }
        }

        /* =================================
           ASPECT RATIO FALLBACK
        ================================= */

        @supports not (aspect-ratio: 1 / 1) {

          .wsf-artwork::before {
            display: block;

            padding-top: 59.52%;

            content: "";
          }

          .wsf-artwork-image-wrapper {
            position: absolute;
            inset: 0;
          }

          @media (min-width: 640px) {
            .wsf-artwork::before {
              padding-top: 46.51%;
            }
          }

          @media (min-width: 1024px) {

            .wsf-hero-container::before {
              display: block;

              padding-top: 54.05%;

              content: "";
            }

            .wsf-artwork::before {
              display: none;
            }
          }
        }

        /* =================================
           SMALL MOBILE OPTIMISATION
        ================================= */

        @media (max-width: 374px) {

          .wsf-heading-block,
          .wsf-event-block {
            padding-left: 14px;
            padding-right: 14px;
          }

          .wsf-hero-section
          .wsf-main-title {
            font-size: 29px;
          }

          .wsf-hero-section
          .wsf-edition {
            font-size: 12px;
          }

          .wsf-country-name {
            font-size: 7.5px;
          }

          .wsf-destination-pill {
            gap: 3px;

            padding: 2px 4px;
          }

          .wsf-flag {
            width: 11px;
            height: 11px;
          }
        }

        /* =================================
           SAFE ENTRANCE ANIMATIONS
        ================================= */

        @keyframes wsfHeroEnter {

          from {
            opacity: 0.6;

            transform: translate3d(
              0,
              14px,
              0
            );
          }

          to {
            opacity: 1;

            transform: translate3d(
              0,
              0,
              0
            );
          }
        }

        /* =================================
           COUNTRY FLOAT ANIMATIONS
        ================================= */

        @keyframes wsfFlagFloatOne {

          0%, 100% {
            transform: translate3d(
              0, 0, 0
            );
          }

          50% {
            transform: translate3d(
              3px, -6px, 0
            );
          }
        }

        @keyframes wsfFlagFloatTwo {

          0%, 100% {
            transform: translate3d(
              0, 0, 0
            );
          }

          50% {
            transform: translate3d(
              -3px, -5px, 0
            );
          }
        }

        /* =================================
           ARTWORK FLOAT
        ================================= */

        @keyframes wsfArtworkFloat {

          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-3px);
          }
        }

        /* =================================
           BACKGROUND GLOW ANIMATION
        ================================= */

        @keyframes wsfBackgroundWaveOne {

          0%, 100% {
            transform:
              translate3d(0,0,0)
              scale(1);
          }

          50% {
            transform:
              translate3d(3%,-3%,0)
              scale(1.05);
          }
        }

        @keyframes wsfBackgroundWaveTwo {

          0%, 100% {
            transform:
              translate3d(0,0,0)
              scale(1);
          }

          50% {
            transform:
              translate3d(-3%,3%,0)
              scale(1.04);
          }
        }

        @keyframes wsfAuraPulse {

          0%, 100% {
            opacity: 0.6;

            transform:
              translateX(-50%)
              scale(0.96);
          }

          50% {
            opacity: 1;

            transform:
              translateX(-50%)
              scale(1.06);
          }
        }

        /* =================================
           ENABLE ANIMATIONS
        ================================= */

        @media (
          prefers-reduced-motion: no-preference
        ) {

          .wsf-heading-block {
            animation:
              wsfHeroEnter
              750ms
              ease-out;
          }

          .wsf-event-block {
            animation:
              wsfHeroEnter
              850ms
              ease-out;
          }

          .wsf-artwork {
            animation:
              wsfHeroEnter
              1000ms
              ease-out;
          }

          .wsf-artwork-image-wrapper {
            animation:
              wsfArtworkFloat
              5.5s
              ease-in-out
              1s
              infinite;
          }

          .wsf-position-uk
          .wsf-destination-pill,

          .wsf-position-australia
          .wsf-destination-pill {
            animation:
              wsfFlagFloatOne
              3.8s
              ease-in-out
              infinite;
          }

          .wsf-position-canada
          .wsf-destination-pill,

          .wsf-position-malaysia
          .wsf-destination-pill {
            animation:
              wsfFlagFloatTwo
              4.4s
              ease-in-out
              0.4s
              infinite;
          }

          .wsf-position-south-korea
          .wsf-destination-pill,

          .wsf-position-new-zealand
          .wsf-destination-pill {
            animation:
              wsfFlagFloatOne
              4.9s
              ease-in-out
              0.8s
              infinite;
          }

          .wsf-position-dubai
          .wsf-destination-pill,

          .wsf-position-ireland
          .wsf-destination-pill {
            animation:
              wsfFlagFloatTwo
              4.1s
              ease-in-out
              1.1s
              infinite;
          }

          .wsf-glow-left {
            animation:
              wsfBackgroundWaveOne
              14s
              ease-in-out
              infinite;
          }

          .wsf-glow-right {
            animation:
              wsfBackgroundWaveTwo
              18s
              ease-in-out
              infinite;
          }

          .wsf-background-ticket-aura {
            animation:
              wsfAuraPulse
              4.5s
              ease-in-out
              infinite;
          }
        }

        /* =================================
           REDUCED MOTION ACCESSIBILITY
        ================================= */

        @media (
          prefers-reduced-motion: reduce
        ) {

          .wsf-fireworks-canvas {
            display: none !important;
          }

          .wsf-hero-section *,
          .wsf-hero-section *::before,
          .wsf-hero-section *::after {
            animation: none !important;

            transition: none !important;
          }

          .wsf-heading-block,
          .wsf-event-block,
          .wsf-artwork {
            opacity: 1 !important;

            transform: none !important;
          }
        }

      `}</style>

    </section>
  );
}
