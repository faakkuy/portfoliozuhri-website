"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Experience = {
  logo: string;
  institution: string;
  role: string;
  badge?: { text: string; color: string };
  period: string;
  description: string;
  dotColor: string;
  instagram: string;
};

type ExperienceTimelineItemProps = {
  exp: Experience;
  index: number;
};

export default function ExperienceTimelineItem({
  exp,
  index,
}: ExperienceTimelineItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = itemRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animasi hanya sekali saat pertama kali muncul — setelah itu observer dimatikan
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        // Persempit area deteksi ke 80px dari bawah viewport, agar card terdeteksi
        // satu per satu saat mulai masuk layar, bukan semua sekaligus saat section dibuka
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      className={`timeline-item relative ${
        isVisible ? "timeline-item-visible" : "timeline-item-hidden"
      }`}
      style={{ transitionDelay: isVisible ? `${index * 0.25}s` : "0s" }}
    >
      {/* Titik penanda di garis timeline */}
      <span
        className="absolute -left-8 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#0a0a0a]"
        style={{
          backgroundColor: exp.dotColor,
          boxShadow: `0 0 8px ${exp.dotColor}80`,
        }}
      />

      {/* Card ringkas — bisa diklik, buka Instagram di tab baru */}
      <a
        href={exp.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-sm p-4 transition-colors duration-300 active:bg-white/[0.08]"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 relative flex-shrink-0 rounded-full overflow-hidden bg-white/5">
            <Image
              src={exp.logo}
              alt={exp.institution}
              fill
              sizes="36px"
              className="object-contain"
            />
          </div>
          <h3 className="text-white font-semibold text-sm leading-snug">
            {exp.institution}
          </h3>
        </div>

        {exp.role && <p className="text-white/70 text-xs mb-1">{exp.role}</p>}
        {exp.badge && (
          <p className="text-xs font-medium mb-1" style={{ color: exp.badge.color }}>
            {exp.badge.text}
          </p>
        )}
        <p className="text-white/40 text-[10px] uppercase tracking-wide mb-2">
          {exp.period}
        </p>
        <p className="text-white/50 text-xs leading-relaxed">{exp.description}</p>
      </a>
    </div>
  );
}