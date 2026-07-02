"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const RESUME_PATH = "/Resume_Zuhri_Pratisto_Basuki.pdf";

function smoothScrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    smoothScrollTo(href);
    setMenuOpen(false);
  };

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-7 md:px-16 md:py-9">
      <div className="flex items-center justify-between">
        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-base text-white/90 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Resume button — desktop */}
        <a
          href={RESUME_PATH}
          download
          className="hidden md:flex items-center gap-2 text-base font-semibold text-white hover:opacity-80 transition-opacity"
        >
          Resume
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        {/* Resume button — mobile */}
        <a
          href={RESUME_PATH}
          download
          className="md:hidden flex items-center gap-1.5 text-sm font-semibold text-white"
          aria-label="Download Resume"
        >
          Resume
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 bg-black/40 backdrop-blur-md rounded-xl p-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-sm text-white/90"
            >
              {link.label}
            </a>
          ))}
          <a href={RESUME_PATH} download className="text-sm font-medium text-white">
            Resume ↓
          </a>
        </div>
      )}
    </nav>
  );
}