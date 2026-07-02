"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Skill = {
  name: string;
  icon: string;
};

type SkillCategory = {
  title: string;
  description: string;
  categoryIcon: string;
  skills: Skill[];
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Mobile Development",
    description: "Building cross-platform apps with modern technologies.",
    categoryIcon: "/images/tech-icons/category-mobile.png",
    skills: [
      { name: "Flutter", icon: "/images/tech-icons/flutter.png" },
      { name: "Dart", icon: "/images/tech-icons/dart.png" },
      { name: "Android Studio", icon: "/images/tech-icons/android-studio.png" },
      { name: "Firebase", icon: "/images/tech-icons/firebase.png" },
      { name: "React Native", icon: "/images/tech-icons/react-native.png" },
    ],
  },
  {
    title: "Programming",
    description: "Languages and tools I use to build robust solutions.",
    categoryIcon: "/images/tech-icons/category-programming.png",
    skills: [
      { name: "Next.js", icon: "/images/tech-icons/nextjs.png" },
      { name: "Python", icon: "/images/tech-icons/python.png" },
      { name: "JavaScript", icon: "/images/tech-icons/javascript.png" },
      { name: "Golang", icon: "/images/tech-icons/golang.png" },
      { name: "Laravel", icon: "/images/tech-icons/laravel.png" },
    ],
  },
  {
    title: "Product & Design",
    description: "Designing intuitive interfaces and managing product development.",
    categoryIcon: "/images/tech-icons/category-design.png",
    skills: [
      { name: "Figma", icon: "/images/tech-icons/figma.png" },
      { name: "Canva", icon: "/images/tech-icons/canva.png" },
      { name: "Github", icon: "/images/tech-icons/github.png" },
      { name: "Jira", icon: "/images/tech-icons/jira.png" },
      { name: "Trello", icon: "/images/tech-icons/trello.png" },
    ],
  },
  {
    title: "Data & AI",
    description: "Turning data into insights and building intelligent solutions.",
    categoryIcon: "/images/tech-icons/category-data.png",
    skills: [
      { name: "Spreadsheet/ Microsoft Excel", icon: "/images/tech-icons/excel.png" },
      { name: "Python", icon: "/images/tech-icons/python.png" },
      { name: "Tableau", icon: "/images/tech-icons/tableau.png" },
      { name: "Jupyter Notebook", icon: "/images/tech-icons/jupyter.png" },
      { name: "MySQL", icon: "/images/tech-icons/mysql.png" },
    ],
  },
];

export default function SkillsSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-16 md:px-16 lg:px-24 md:py-20"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 15% 55%, rgba(255,184,77,0.12), transparent 40%), radial-gradient(circle at 85% 65%, rgba(120,80,255,0.14), transparent 45%), radial-gradient(circle at 50% 100%, rgba(255,90,90,0.1), transparent 45%), #0a0a0a",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-48 sm:h-64 md:h-80 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, #0a0a0a 0%, #0a0a0a 25%, transparent 100%)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-48 sm:h-64 md:h-80 pointer-events-none"
        style={{ background: "linear-gradient(to top, #0a0a0a 0%, #0a0a0a 25%, transparent 100%)" }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className="inline-flex flex-col mb-10 md:mb-12">
          <h2 className="heading-shine text-3xl md:text-5xl font-semibold mb-3">
            Skills &amp; Tech Stack
          </h2>
          <div className="flex items-center gap-2 h-[3px]">
            <div className="h-full bg-white/80 w-[195px] md:w-[330px]" />
            <div className="flex gap-1">
              <span className="h-[3px] w-3 bg-white/40" />
              <span className="h-[3px] w-3 bg-white/40" />
            </div>
          </div>
        </div>

        {/* === MOBILE layout (< md) — tidak berubah === */}
        <div className="md:hidden flex flex-col gap-8">
          {SKILL_CATEGORIES.map((category, catIndex) => {
            const categoryDelay = catIndex * 0.85;
            return (
              <div key={category.title}>
                <div
                  className="flex items-center gap-2 mb-3 transition-all duration-500"
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: `${categoryDelay}s`,
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
                  }}
                >
                  <div className="w-6 h-6 relative flex-shrink-0">
                    <Image src={category.categoryIcon} alt={category.title} fill sizes="24px" className="object-contain" />
                  </div>
                  <h3 className="text-white font-semibold text-base">{category.title}</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill.name}
                      className="skill-card-pulse rounded-xl border border-white/15 bg-white/[0.03] backdrop-blur-sm px-3 py-3 flex items-center gap-3 transition-all duration-500"
                      style={{
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        transitionDelay: `${categoryDelay + 0.15 + skillIndex * 0.08}s`,
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
                      }}
                    >
                      <div className="w-8 h-8 relative flex-shrink-0">
                        <Image src={skill.icon} alt={skill.name} fill sizes="32px" className="object-contain" />
                      </div>
                      <span className="text-white/80 text-xs leading-snug">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* === TABLET layout (md - lg, 768-1024px) === */}
        <div className="hidden md:flex lg:hidden flex-col gap-8">
          {SKILL_CATEGORIES.map((category, catIndex) => {
            const categoryDelay = catIndex * 0.85;
            return (
              <div key={category.title}>
                {/* Header — plain, tanpa card */}
                <div
                  className="flex items-center gap-3 mb-4 transition-all duration-500"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0)" : "translateY(16px)",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: `${categoryDelay}s`,
                  }}
                >
                  <div className="w-8 h-8 relative flex-shrink-0">
                    <Image src={category.categoryIcon} alt={category.title} fill sizes="32px" className="object-contain" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-base">{category.title}</h3>
                    <p className="text-white/45 text-xs">{category.description}</p>
                  </div>
                  {/* Garis aksen di kanan */}
                  <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent ml-2" />
                </div>

                {/* Skill cards — 5 kolom, animasi stagger + hover glow */}
                <div className="grid grid-cols-5 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill.name}
                      className="group relative rounded-xl border border-white/15 bg-white/[0.03] p-3 flex flex-col items-center justify-center gap-2 aspect-square overflow-hidden cursor-pointer transition-all duration-300 hover:border-white/40 hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
                      style={{
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
                        transitionProperty: "opacity, transform, border-color, box-shadow",
                        transitionDuration: "0.5s",
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        transitionDelay: `${categoryDelay + 0.15 + skillIndex * 0.08}s`,
                      }}
                    >
                      {/* Shimmer overlay on hover */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)",
                        }}
                      />
                      {/* Glow dot di pojok kanan atas on hover */}
                      <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-white/0 group-hover:bg-white/40 transition-all duration-300" />

                      <div className="w-9 h-9 relative transition-transform duration-300 group-hover:scale-115 group-hover:-translate-y-0.5">
                        <Image src={skill.icon} alt={skill.name} fill sizes="36px" className="object-contain" />
                      </div>
                      <span className="text-white/55 text-[10px] text-center leading-snug transition-colors duration-300 group-hover:text-white/90 relative z-10">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* === DESKTOP layout (lg ke atas) — tidak berubah === */}
        <div className="hidden lg:flex lg:flex-col gap-4">
          {SKILL_CATEGORIES.map((category, catIndex) => {
            const categoryDelay = catIndex * 0.85;
            return (
              <div key={category.title} className="grid lg:grid-cols-[260px_repeat(5,1fr)] gap-4">
                <div
                  className="group rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-sm p-5 flex flex-col gap-3 transition-all duration-300 hover:border-white/40 hover:bg-white/[0.08] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
                    transitionProperty: "opacity, transform, border-color, background-color, box-shadow",
                    transitionDuration: "0.5s",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: `${categoryDelay}s`,
                  }}
                >
                  <div className="w-10 h-10 relative transition-transform duration-300 group-hover:scale-110">
                    <Image src={category.categoryIcon} alt={category.title} fill sizes="40px" className="object-contain" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-base mb-1">{category.title}</h3>
                    <p className="text-white/50 text-xs leading-snug">{category.description}</p>
                  </div>
                </div>
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-sm p-4 flex flex-col items-center justify-center gap-3 aspect-square transition-all duration-300 hover:border-white/40 hover:bg-white/[0.08] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] cursor-pointer"
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
                      transitionProperty: "opacity, transform, border-color, background-color, box-shadow",
                      transitionDuration: "0.5s",
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      transitionDelay: `${categoryDelay + 0.15 + skillIndex * 0.08}s`,
                    }}
                  >
                    <div className="w-12 h-12 relative transition-transform duration-300 group-hover:scale-125">
                      <Image src={skill.icon} alt={skill.name} fill sizes="48px" className="object-contain" />
                    </div>
                    <span className="text-white/60 text-xs text-center leading-snug transition-colors duration-300 group-hover:text-white">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}