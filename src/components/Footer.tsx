"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

function AvatarOrInitials({ size }: { size: number }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div
        className="w-full h-full flex items-center justify-center text-white font-bold"
        style={{
          background: "linear-gradient(135deg, #818cf8, #f97316)",
          fontSize: size * 0.35,
        }}
      >
        ZP
      </div>
    );
  }

  const zoom = 1.5;
  const moveX = -5;
  const moveY = 2;
  
  return (
      <Image
      src="/images/footer.jpeg"
      alt="Zuhri Pratisto Basuki"
      fill
      className="object-cover"
      style={{
        transform: `scale(${zoom}) translate(${moveX}px, ${moveY}px)`,
      }}
      onError={() => setError(true)}
    />
  );
}

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 px-6 py-6 md:px-16 lg:px-24">
      <style jsx>{`
        .scroll-top-btn {
          transition: transform 0.3s ease, background-color 0.3s ease;
        }
        .scroll-top-btn:hover { transform: translateY(-3px); background-color: rgba(255,255,255,0.10); }
        .scroll-top-btn:active { transform: scale(0.94); }
      `}</style>

      <div className="max-w-[1400px] mx-auto">

        {/* ── MOBILE layout (< sm) ── */}
        <div className="sm:hidden flex items-center justify-between gap-4">
          {/* Kiri: avatar + nama */}
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0 w-12 h-12 rounded-full overflow-hidden border border-white/15">
              <AvatarOrInitials size={48} />
            </div>
            <div>
              <p className="text-white text-xs font-semibold leading-tight">Zuhri Pratisto Basuki</p>
              <p className="text-white/40 text-[11px] mt-0.5">© {currentYear} · All rights reserved.</p>
            </div>
          </div>

          {/* Kanan: scroll to top */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="scroll-top-btn flex-shrink-0 w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/70"
            style={{ opacity: showTopBtn ? 1 : 0.45 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* ── DESKTOP layout (≥ sm) ── */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          {/* Avatar kiri */}
          <div className="flex-shrink-0">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/15">
              <AvatarOrInitials size={64} />
            </div>
          </div>

          {/* Copyright tengah */}
          <div className="flex-1 text-center">
            <p className="text-white/70 text-sm md:text-base">
              © {currentYear} <span className="text-white font-semibold">Zuhri Pratisto Basuki.</span>
            </p>
            <p className="text-white/40 text-xs md:text-sm mt-0.5 flex items-center justify-center gap-1.5">
              All rights reserved. <span className="text-orange-400">✦</span>
            </p>
          </div>

          {/* Scroll to top kanan */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="scroll-top-btn flex-shrink-0 w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/70"
            style={{ opacity: showTopBtn ? 1 : 0.45 }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

      </div>
    </footer>
  );
}