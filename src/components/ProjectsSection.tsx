"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tools: string[];
  projectUrl?: string;
  layout: "small" | "large";
  accentColor: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "HewanKu",
    description:
      "Digital platform that connects pet owners with trusted services while simplifying pet care management through a user-friendly experience.",
    image: "/images/projects/HewanKu.png",
    tools: ["FLUTTER", "JIRA", "NEXT JS", "WEB DEV", "JAVA"],
    projectUrl: "https://hewan-ku-fe.vercel.app/login",
    layout: "small",
    accentColor: "rgba(99,102,241,0.4)",
  },
  {
    id: 2,
    title: "Consulife",
    description:
      "AI-based consultation application that provides data-driven decision support and intelligent user interactions through advancedmachine learning models.",
    image: "/images/projects/Consulife.png",
    tools: ["FLUTTER", "REST API", "AI", "MOBILE DEV"],
    projectUrl: "https://github.com/wrapresearchshiphumic2024/consulife-mobile-dev",
    layout: "small",
    accentColor: "rgba(234,179,8,0.35)",
  },
  {
    id: 3,
    title: "EISD Website",
    description:
      "Official laboratory website designed to showcase research activities, academic programs, and community initiatives through a modern digital presence.",
    image: "/images/projects/EISDWEB.png",
    tools: ["JAVASCRIPT", "FIGMA", "NEXT JS", "WEB DEV"],
    projectUrl: "https://www.eisd.site/",
    layout: "large",
    accentColor: "rgba(59,130,246,0.28)",
  },
  {
    id: 4,
    title: "KakiLima",
    description:
      "Digital platform empowering street vendors and micro-businesses through online ordering, promotion, and business management solutions.",
    image: "/images/projects/KakiLimaa.png",
    tools: ["JIRA", "UI/UX DESIGNER", "FIGMA", "FINANCIAL PROJECTION"],
    projectUrl: "https://drive.google.com/file/d/1anFp3iT4bZH-Sbb5Zt4FRMaV2bjLvxQT/view",
    layout: "small",
    accentColor: "rgba(34,197,94,0.28)",
  },
  {
    id: 5,
    title: "SiLogistik Website",
    description:
      "Web-based logistics management system for shipment ordering, tracking, invoice management, and customer operations.",
    image: "/images/projects/MandiriPerkasa.png",
    tools: ["JAVA", "NEXT JS", "REST API", "FIGMA"],
    projectUrl: "https://silogismpl-user.vercel.app/",
    layout: "small",
    accentColor: "rgba(234,179,8,0.30)",
  },
];

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.10 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function ProjectsSection() {
  const { ref: headRef, visible: headVisible } = useFadeIn();
  const topTwo = PROJECTS.filter((p) => p.layout === "small").slice(0, 2);
  const midOne = PROJECTS.find((p) => p.layout === "large")!;
  const botTwo = PROJECTS.filter((p) => p.layout === "small").slice(2);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-16 md:px-16 lg:px-24 md:py-20"
    >
      {/* Gradient blur background — warna-warni penuh sesuai Figma */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 8% 20%, rgba(59,130,246,0.35), transparent 40%), radial-gradient(circle at 50% 15%, rgba(236,72,153,0.3), transparent 42%), radial-gradient(circle at 92% 25%, rgba(234,179,8,0.32), transparent 42%), radial-gradient(circle at 12% 85%, rgba(99,102,241,0.3), transparent 42%), radial-gradient(circle at 88% 88%, rgba(234,179,8,0.28), transparent 42%), #0a0a0a",
        }}
      />
      {/* Fade gelap solid di tepi atas — menyatukan transisi dengan Experience Section (hitam solid) */}
      <div
        className="absolute top-0 left-0 right-0 h-48 sm:h-64 md:h-80 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, #0a0a0a 0%, #0a0a0a 25%, transparent 100%)",
        }}
      />
      {/* Fade gelap solid di tepi bawah — menyatukan transisi ke section berikutnya */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 sm:h-64 md:h-80 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #0a0a0a 0%, #0a0a0a 25%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Heading */}
        <div
          ref={headRef}
          className="inline-flex flex-col mb-12 md:mb-16"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h2 className="heading-shine text-3xl md:text-5xl font-semibold mb-3">
            Projects
          </h2>
          <div className="flex items-center gap-2 h-[3px]">
            <div className="h-full bg-white/80 w-[106px] md:w-[180px]" />
            <div className="flex gap-1">
              <span className="h-[3px] w-3 bg-white/40" />
              <span className="h-[3px] w-3 bg-white/40" />
            </div>
          </div>
        </div>

        {/* === DESKTOP LAYOUT (lg ke atas) — TIDAK DIUBAH, cuma breakpoint-nya dinaikkan dari md ke lg === */}
        <div className="hidden lg:block">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {topTwo.map((p, i) => (
              <SmallCard key={p.id} project={p} delay={i * 100} />
            ))}
          </div>

          {/* Row 2 */}
          <div className="mb-4">
            <LargeCard project={midOne} delay={200} />
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {botTwo.map((p, i) => (
              <SmallCard key={p.id} project={p} delay={300 + i * 100} />
            ))}
          </div>
        </div>

        {/* === TABLET LAYOUT (md sampai sebelum lg) — BARU: gambar contain & pas di card, interaksi tap seperti mobile === */}
        <div className="hidden md:block lg:hidden">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            {topTwo.map((p, i) => (
              <TabletProjectCard key={p.id} project={p} delay={i * 100} />
            ))}
          </div>

          {/* Row 2 */}
          <div className="mb-4">
            <TabletProjectCard project={midOne} delay={200} large />
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 gap-4">
            {botTwo.map((p, i) => (
              <TabletProjectCard key={p.id} project={p} delay={300 + i * 100} />
            ))}
          </div>
        </div>

        {/* === MOBILE LAYOUT (di bawah md) — TIDAK DIUBAH SAMA SEKALI === */}
        <div className="md:hidden flex flex-col gap-5">
          {PROJECTS.map((p, i) => (
            <MobileProjectCard key={p.id} project={p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TABLET CARD (BARU)
   - Gambar pakai `fill` + `objectFit: contain` di dalam container
     dengan tinggi tetap → gambar SELALU pas mengikuti card,
     tidak pernah kepotong/overflow seperti di layout desktop.
   - Interaksi pakai TAP (state, bukan hover) sama seperti di mobile,
     supaya di layar tablet (touch) tetap terasa natural.
   ============================================================ */
function TabletProjectCard({
  project,
  delay,
  large = false,
}: {
  project: Project;
  delay: number;
  large?: boolean;
}) {
  const { ref, visible } = useFadeIn();
  const [tapped, setTapped] = useState(false);

  const imageHeight = large ? "260px" : "210px";

  return (
    <div
      ref={ref}
      onClick={() => setTapped((prev) => !prev)}
      className="card-border-shine"
      style={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        backgroundColor: "#111114",
        border: "1px solid rgba(255,255,255,0.08)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        cursor: "pointer",
      }}
    >
      {/* Area gambar — tinggi tetap, gambar selalu contain jadi tidak pernah kepotong */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: imageHeight,
          backgroundColor: "#0d0d10",
        }}
      >
        {/* Accent glow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)`,
            filter: "blur(26px)",
            zIndex: 0,
          }}
        />
        {/* Watermark halus, konsisten dengan desktop/mobile */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "60px",
            fontWeight: 900,
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.035)",
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 0,
            lineHeight: 1,
          }}
        >
          ZUHRI
        </span>

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            padding: 0,
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            style={{
              objectFit: "cover",
              objectPosition: large ? "center 20%" : "center20%",
              transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
              transform: tapped ? "scale(1.04)" : "scale(1)",
            }}
            className="relative z-10"
            sizes="(max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </div>

      {/* Text block — sama seperti mobile, terpisah penuh di bawah gambar */}
      <div style={{ padding: "16px 18px 22px" }}>
        <h3
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: large ? "24px" : "20px",
            lineHeight: 1.2,
            margin: 0,
            marginBottom: "8px",
          }}
        >
          {project.title}
        </h3>

        {/* Wrapper description+tools+link — collapse total saat belum di-tap */}
        <div
          style={{
            maxHeight: tapped ? "240px" : "0px",
            opacity: tapped ? 1 : 0,
            overflow: "hidden",
            transition:
              "max-height 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.35s cubic-bezier(0.22,1,0.36,1) " +
              (tapped ? "0.05s" : "0s"),
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "13px",
              lineHeight: 1.6,
              margin: 0,
              marginBottom: "12px",
              display: "-webkit-box",
              WebkitLineClamp: large ? 4 : 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              transform: tapped ? "translateY(0)" : "translateY(12px)",
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.05s",
            }}
          >
            {project.description}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "14px",
              transform: tapped ? "translateY(0)" : "translateY(12px)",
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.1s",
            }}
          >
            {project.tools.map((tool) => (
              <span
                key={tool}
                style={{
                  display: "inline-block",
                  padding: "4px 10px",
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.11)",
                  fontSize: "9.5px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <a
            href={project.projectUrl ?? "#"}
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "14px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.75)",
              textDecoration: "none",
              transform: tapped ? "translateY(0)" : "translateY(12px)",
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.15s",
              pointerEvents: tapped ? "auto" : "none",
            }}
          >
            View Project →
          </a>
        </div>

        {/* Hint kecil saat belum di-tap */}
        <div
          style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.35)",
            marginTop: tapped ? 0 : "2px",
            maxHeight: tapped ? "0px" : "20px",
            opacity: tapped ? 0 : 1,
            overflow: "hidden",
            transition: "all 0.3s ease",
          }}
        >
          Tap to see details →
        </div>
      </div>
    </div>
  );
}

function MobileProjectCard({
  project,
  delay,
}: {
  project: Project;
  delay: number;
}) {
  const { ref, visible } = useFadeIn();
  const [tapped, setTapped] = useState(false);

  return (
    <div
      ref={ref}
      onClick={() => setTapped((prev) => !prev)}
      className="card-border-shine"
      style={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        backgroundColor: "#111114",
        border: "1px solid rgba(255,255,255,0.08)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        cursor: "pointer",
      }}
    >
      {/* Gambar device — area sendiri di atas, dengan padding lega di sekeliling agar tidak mepet tepi */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "200px",
          backgroundColor: "#0d0d10",
        }}
      >
        {/* Accent glow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)`,
            filter: "blur(24px)",
            zIndex: 0,
          }}
        />
        <div style={{ position: "relative", width: "100%", height: "100%" , marginTop: "-10px"}}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            style={{
              objectFit: "contain",
              objectPosition: "center",
              transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
              transform: tapped ? "scale(1.06)" : "scale(1)",
            }}
            className="relative z-10"
            sizes="100vw"
          />
        </div>
      </div>

      {/* Text block — terpisah penuh di bawah gambar, tidak overlap */}
      <div style={{ padding: "16px 18px 24px" }}>
        <h3
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "20px",
            lineHeight: 1.2,
            margin: 0,
            marginBottom: "8px",
          }}
        >
          {project.title}
        </h3>

        {/* Wrapper description+tools+link — collapse total saat belum di-tap, terbuka saat di-tap (mirip hover di desktop) */}
        <div
          style={{
            maxHeight: tapped ? "220px" : "0px",
            opacity: tapped ? 1 : 0,
            overflow: "hidden",
            transition:
              "max-height 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.35s cubic-bezier(0.22,1,0.36,1) " +
              (tapped ? "0.05s" : "0s"),
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "13px",
              lineHeight: 1.6,
              margin: 0,
              marginBottom: "12px",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              transform: tapped ? "translateY(0)" : "translateY(12px)",
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.05s",
            }}
          >
            {project.description}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "14px",
              transform: tapped ? "translateY(0)" : "translateY(12px)",
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.1s",
            }}
          >
            {project.tools.map((tool) => (
              <span
                key={tool}
                style={{
                  display: "inline-block",
                  padding: "4px 10px",
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.11)",
                  fontSize: "9.5px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <a
            href={project.projectUrl ?? "#"}
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "14px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.75)",
              textDecoration: "none",
              transform: tapped ? "translateY(0)" : "translateY(12px)",
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1) 0.15s",
              pointerEvents: tapped ? "auto" : "none",
            }}
          >
            View Project →
          </a>
        </div>

        {/* Hint kecil saat belum di-tap, supaya user tahu card bisa diinteraksi */}
        <div
          style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.35)",
            marginTop: tapped ? 0 : "2px",
            maxHeight: tapped ? "0px" : "20px",
            opacity: tapped ? 0 : 1,
            overflow: "hidden",
            transition: "all 0.3s ease",
          }}
        >
          Tap to see details →
        </div>
      </div>
    </div>
  );
}

function SmallCard({ project, delay }: { project: Project; delay: number }) {
  const { ref, visible } = useFadeIn();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        height: "320px",
        borderRadius: "22px",
        overflow: "hidden",
        backgroundColor: "#111114",
        border: "1px solid rgba(255,255,255,0.08)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,

      }}
    >
      {/* Accent glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-50px",
          right: "-50px",
          width: "260px",
          height: "260px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)`,
          filter: "blur(30px)",
          zIndex: 0,
        }}
      />

      {/* Bottom spotlight */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "180px",
          background:
            "radial-gradient(ellipse 100% 80% at 50% 110%, rgba(255,255,255,0.09) 0%, transparent 65%)",
          zIndex: 0,
        }}
      />

      {/* Watermark */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "90px",
          fontWeight: 900,
          letterSpacing: "0.3em",
          color: "rgba(255,255,255,0.038)",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
          lineHeight: 1,
        }}
      >
        ZUHRI
      </span>

      {/* Gambar device */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-2%",
          width: "80%",
          height: "118%",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{
            objectFit: "contain",
            objectPosition: "center",
            transform: "scale(1.23)",
          }}
          sizes="(max-width:768px) 80vw, 35vw"
        />
      </div>

      {/* Gradient fade kiri */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "60%",
          background:
            "linear-gradient(to right,#111114 40%,rgba(17,17,20,.92) 62%,transparent 90%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Text block — title selalu di flow normal (anchor otomatis di pojok bawah), description/tools/link collapse height 0 saat tidak hover */}
      <div
        style={{
          position: "absolute",
          bottom: 22,
          left: 20,
          zIndex: 3,
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          width: "50%",
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "32px",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {project.title}
        </h3>

        {/* Wrapper description+tools+link — collapse total (height 0) saat tidak hover, sehingga title otomatis "duduk" pas di bawah tanpa celah */}
        <div
          style={{
            maxHeight: hovered ? "260px" : "0px",
            opacity: hovered ? 1 : 0,
            overflow: "hidden",
            transition:
              "max-height 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.4s cubic-bezier(0.22,1,0.36,1) " +
              (hovered ? "0.05s" : "0s"),
          }}
        >
          {/* Description — muncul dari bawah saat hover */}
          <p
            style={{
              color: "rgba(255,255,255,.52)",
              fontSize: "13px",
              lineHeight: 1.7,
              margin: 0,
              marginTop: "12px",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              transform: hovered ? "translateY(0)" : "translateY(16px)",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1) 0.05s",
            }}
          >
            {project.description}
          </p>

          {/* Tools — muncul dari bawah saat hover (sedikit lebih lambat dari description) */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "9px",
              marginBottom: "12px",
              transform: hovered ? "translateY(0)" : "translateY(16px)",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1) 0.1s",
            }}
          >
            {project.tools.map((tool) => (
              <span
                key={tool}
                style={{
                  display: "inline-block",
                  padding: "3px 9px",
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.11)",
                  fontSize: "9.5px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.10em",
                  color: "rgba(255,255,255,0.58)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          {/* View Project — muncul dari bawah saat hover (paling akhir) */}
          <a
            href={project.projectUrl ?? "#"}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              marginTop: "4px",
              fontSize: "15px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.65)",
              textDecoration: "none",
              transform: hovered ? "translateY(0)" : "translateY(16px)",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1) 0.15s",
              pointerEvents: hovered ? "auto" : "none",
            }}
          >
            View Project →
          </a>
        </div>
      </div>
    </div>
  );
}

function LargeCard({ project, delay }: { project: Project; delay: number }) {
  const { ref, visible } = useFadeIn();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        height: "390px",
        borderRadius: "22px",
        overflow: "hidden",
        backgroundColor: "#111114",
        border: "1px solid rgba(255,255,255,0.08)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {/* Accent glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-60px",
          right: "-60px",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)`,
          filter: "blur(40px)",
          zIndex: 0,
        }}
      />

      {/* Bottom spotlight */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "220px",
          background:
            "radial-gradient(ellipse 90% 80% at 50% 110%, rgba(255,255,255,0.07) 0%, transparent 58%)",
          zIndex: 0,
        }}
      />

      {/* Watermark */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "130px",
          fontWeight: 900,
          letterSpacing: "0.32em",
          color: "rgba(255,255,255,0.038)",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
          lineHeight: 1,
        }}
      >
        ZUHRI
      </span>

      {/* Gambar laptop */}
      <div
        style={{
          position: "absolute",
          top: "-8%",
          right: "-2%",
          width: "74%",
          height: "150%",
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          style={{
            objectFit: "contain",
            objectPosition: "right center",
          }}
          sizes="(max-width: 768px) 90vw, 60vw"
        />
      </div>

      {/* Gradient fade kiri */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "65%",
          background:
            "linear-gradient(to right, #111114 48%, rgba(17,17,20,0.88) 72%, transparent 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Text block — title selalu di flow normal, description/tools/link collapse height 0 saat tidak hover */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: 22,
          zIndex: 3,
          padding: "36px 36px",
          display: "flex",
          flexDirection: "column",
          width: "52%",
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "40px",
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          {project.title}
        </h3>

        {/* Wrapper description+tools+link — collapse total saat tidak hover, title otomatis "duduk" pas di bawah */}
        <div
          style={{
            maxHeight: hovered ? "300px" : "0px",
            opacity: hovered ? 1 : 0,
            overflow: "hidden",
            transition:
              "max-height 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.4s cubic-bezier(0.22,1,0.36,1) " +
              (hovered ? "0.05s" : "0s"),
          }}
        >
          {/* Description — muncul dari bawah saat hover */}
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "13px",
              lineHeight: 1.7,
              margin: 0,
              marginTop: "16px",
              display: "-webkit-box",
              WebkitLineClamp: 4,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              transform: hovered ? "translateY(0)" : "translateY(16px)",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1) 0.05s",
            }}
          >
            {project.description}
          </p>

          {/* Tools — muncul dari bawah saat hover */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "9px",
              marginBottom: "12px",
              transform: hovered ? "translateY(0)" : "translateY(16px)",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1) 0.1s",
            }}
          >
            {project.tools.map((tool) => (
              <span
                key={tool}
                style={{
                  display: "inline-block",
                  padding: "3px 9px",
                  borderRadius: "9999px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.11)",
                  fontSize: "9.5px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.10em",
                  color: "rgba(255,255,255,0.58)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          {/* View Project — muncul dari bawah saat hover (paling akhir) */}
          <a
            href={project.projectUrl ?? "#"}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              marginTop: "4px",
              fontSize: "15px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.65)",
              textDecoration: "none",
              transform: hovered ? "translateY(0)" : "translateY(16px)",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1) 0.15s",
              pointerEvents: hovered ? "auto" : "none",
            }}
          >
            View Project →
          </a>
        </div>
      </div>
    </div>
  );
}