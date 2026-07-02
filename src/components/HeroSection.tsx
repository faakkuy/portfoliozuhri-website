"use client";

import Image from "next/image";
import Navbar from "./Navbar";

const ROLES = [
  "Mobile Developer",
  "UI/UX Designer",
  "Front End Developer",
  "Data Analyst",
  "Project Manager",
];

function smoothScrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0a0a0a] flex flex-col min-h-[100dvh]"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(255,184,77,0.25), transparent 45%), radial-gradient(circle at 80% 10%, rgba(120,80,255,0.25), transparent 50%), radial-gradient(circle at 90% 60%, rgba(255,90,90,0.2), transparent 45%), #0a0a0a",
        }}
      />

      <Navbar />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24 pt-28 pb-4 md:pt-40 md:pb-16 flex-1 flex items-center w-full">
        <div className="flex flex-col md:flex-row items-center gap-6 w-full">

          {/* Text content */}
          <div className="flex-1 flex flex-col justify-center text-center md:text-left">
            <p className="text-orange-400 text-xl md:text-3xl font-medium mb-2">
              I&apos;m
            </p>
            <h1 className="heading-shine text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight mb-4 md:mb-6">
              Zuhri Pratisto
              <br />
              Basuki
            </h1>
            <p className="text-white/70 text-sm md:text-lg max-w-md mx-auto md:mx-0 mb-6 md:mb-8">
              Aspiring Mobile Developer and Product Builder, turning ideas
              into impactful digital solutions through technology, design,
              and data.
            </p>

            <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6">
              {/* Tombol Hire Me */}
              <div className="group relative inline-block">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); smoothScrollTo("#contact"); }}
                  className="block px-7 py-3.5 md:px-10 md:py-5 rounded-full bg-white text-black text-base md:text-lg font-semibold transition-all duration-300 ease-out hover:bg-white/95 hover:scale-105 hover:shadow-[0_8px_24px_rgba(255,255,255,0.25)] active:scale-100 whitespace-nowrap"
                >
                  Hire Me
                </a>
                <div
                  className="absolute pointer-events-none z-20 transition-transform duration-300 ease-out group-hover:scale-110"
                  style={{ width: "40px", height: "39px", top: "-17px", right: "-14px", transform: "rotate(13.76deg)" }}
                >
                  <Image src="/images/icon-briefcase.png" alt="" fill sizes="40px" className="object-contain drop-shadow-lg" />
                </div>
              </div>

              {/* Tombol My Story */}
              <div className="group relative inline-block">
                <a
                  href="#about"
                  onClick={(e) => { e.preventDefault(); smoothScrollTo("#about"); }}
                  className="block px-7 py-3.5 md:px-10 md:py-5 rounded-full bg-white/10 text-white text-base md:text-lg font-semibold border border-transparent transition-all duration-300 ease-out hover:bg-white/20 hover:border-white/30 hover:scale-105 hover:shadow-[0_8px_24px_rgba(255,255,255,0.1)] active:scale-100 whitespace-nowrap"
                >
                  My Story
                </a>
                <div
                  className="absolute pointer-events-none z-20 transition-transform duration-300 ease-out group-hover:scale-110"
                  style={{ width: "34px", height: "33px", top: "-14px", right: "-12px", transform: "rotate(3.07deg)" }}
                >
                  <Image src="/images/icon-mic.png" alt="" fill sizes="34px" className="object-contain drop-shadow-lg" />
                </div>
              </div>
            </div>
          </div>

          {/* Avatar */}
          {/* Mobile: lebar 80vw, tinggi auto proporsional */}
          {/* Desktop: lebar fixed clamp, margin negatif ke kanan */}
          <div className="flex-1 flex justify-center md:justify-end w-full">
            {/* Mobile avatar */}
            <div className="block md:hidden avatar-float relative w-[78vw] h-[78vw]">
              <Image
                src="/images/ZUHRI.png"
                alt="Zuhri Pratisto Basuki"
                fill
                priority
                sizes="78vw"
                className="object-contain object-bottom"
              />
            </div>
            {/* Desktop avatar */}
            <div
              className="hidden md:block avatar-float relative"
              style={{
                width: "clamp(320px, 44vw, 560px)",
                height: "clamp(420px, 60vw, 780px)",
                marginRight: "-70px",
                marginTop: "-200px",
              }}
            >
              <Image
                src="/images/ZUHRI.png"
                alt="Zuhri Pratisto Basuki"
                fill
                priority
                sizes="(max-width: 1024px) 400px, 560px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 overflow-hidden bg-[#1C1C1C] py-4 -rotate-2 scale-x-110 mt-4 mb-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...ROLES, ...ROLES, ...ROLES].map((role, i) => (
            <span key={i} className="flex items-center text-white/80 text-sm md:text-base font-medium mx-4">
              {role}
              <span className="mx-4 text-white/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Fade bawah */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 md:h-64 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent 0%, #0a0a0a 70%, #0a0a0a 100%)", zIndex: 5 }}
      />
    </section>
  );
}