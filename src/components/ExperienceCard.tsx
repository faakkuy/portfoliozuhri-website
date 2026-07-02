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
  instagram: string;
};

type ExperienceCardProps = {
  exp: Experience;
  index: number;
};

export default function ExperienceCard({ exp, index }: ExperienceCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 } // trigger saat 20% card terlihat
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={cardRef}
      href={exp.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className={`experience-card card-border-shine group rounded-2xl border border-white/15 bg-white/[0.02] backdrop-blur-sm p-7 flex flex-col items-center text-center transition-all duration-300 hover:border-white/40 hover:bg-white/[0.08] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] cursor-pointer ${
        isVisible ? "experience-card-visible" : "experience-card-hidden"
      }`}
      style={{ transitionDelay: isVisible ? `${index * 0.15}s` : "0s" }}
    >
      {/* Logo — polos, hover tetap scale+rotate seperti sebelumnya (tidak diubah) */}
      <div className="relative w-16 h-16 mb-4">
        <div className="logo-hover-smooth relative w-full h-full group-hover:scale-125 group-hover:rotate-6">
          <Image
            src={exp.logo}
            alt={exp.institution}
            fill
            sizes="64px"
            className="object-contain"
          />
        </div>
      </div>

      {/* Institution name */}
      <h3 className="text-white/90 font-semibold text-base mb-2 leading-snug transition-colors duration-300 group-hover:text-white">
        {exp.institution}
      </h3>

      {/* Role or badge */}
      {exp.role && <p className="text-white/70 text-sm mb-1">{exp.role}</p>}
      {exp.badge && (
        <p className="text-sm font-medium mb-1" style={{ color: exp.badge.color }}>
          {exp.badge.text}
        </p>
      )}

      {/* Period */}
      <p className="text-white/40 text-xs uppercase tracking-wide mb-4">
        {exp.period}
      </p>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed">{exp.description}</p>
    </a>
  );
}