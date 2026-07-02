import Image from "next/image";
import TypewriterText from "./TypewriterText";

const STATS = [
  { value: "2+", label: "Years of Design Experience" },
  { value: "6+", label: "Certifications" },
  { value: "13+", label: "Projects I Have Worked on" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#0a0a0a] px-6 py-20 md:px-16 lg:px-24 md:py-28"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}
        <div className="inline-flex flex-col mb-12 md:mb-16">
          <h2 className="heading-shine text-3xl md:text-5xl font-semibold mb-3">
            About Me
          </h2>
          <div className="flex items-center gap-2 h-[3px]">
            <div className="h-full bg-white/80 w-[88px] md:w-[150px]" />
            <div className="flex gap-1">
              <span className="h-[3px] w-3 bg-white/40" />
              <span className="h-[3px] w-3 bg-white/40" />
            </div>
          </div>
        </div>

        {/* Content: image + text */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center md:items-start mb-16 md:mb-24">

          {/* Avatar — portrait card style */}
          <div className="relative flex-shrink-0">
            {/* Sparkle icons */}
            <svg className="absolute -top-4 right-2 w-9 h-9 text-white/80 z-10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0l1.8 7.2L21 9l-7.2 1.8L12 18l-1.8-7.2L3 9l7.2-1.8L12 0z" />
            </svg>
            <svg className="absolute top-2 right-14 w-4 h-4 text-white/60 z-10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0l1.8 7.2L21 9l-7.2 1.8L12 18l-1.8-7.2L3 9l7.2-1.8L12 0z" />
            </svg>

            {/* Glow behind photo */}
            <div
              style={{
                position: "absolute",
                inset: "-12px",
                borderRadius: "24px",
                background: "radial-gradient(ellipse at 50% 100%, rgba(233,79,124,0.25) 0%, transparent 70%)",
                filter: "blur(16px)",
                zIndex: 0,
              }}
            />

            {/* Photo container — portrait ratio 3:4 */}
            <div
              className="relative overflow-hidden"
              style={{
                width: "clamp(180px, 28vw, 280px)",
                height: "clamp(240px, 37vw, 370px)",
                borderRadius: "20px",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
                zIndex: 1,
              }}
            >
              <Image
                src="/images/ZRI.jpeg"
                alt="Zuhri Pratisto Basuki"
                fill
                className="object-cover"
                style={{
                  objectPosition: "50% 100%",
                }}
              />
              {/* Subtle gradient overlay at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "35%",
                  background: "linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 100%)",
                  zIndex: 2,
                }}
              />
            </div>

            {/* Decorative dashed rings behind card */}
            <div
              className="absolute -z-10"
              style={{
                inset: "-20px",
                borderRadius: "50%",
                border: "1px dashed rgba(255,255,255,0.15)",
                transform: "rotate(12deg) scale(1.1)",
              }}
            />
            <div
              className="absolute -z-10"
              style={{
                inset: "-30px",
                borderRadius: "50%",
                border: "1px dashed rgba(255,255,255,0.08)",
                transform: "rotate(-6deg) scale(1.2)",
              }}
            />
          </div>

          {/* Bio text */}
          <TypewriterText
            text={`Hey there! I'm Zuhri, an Informatics undergraduate student at Telkom University with a passion for software development, mobile technologies, and data-driven innovation. I enjoy transforming ideas into impactful digital products through a combination of technical expertise, analytical thinking, and problem-solving skills. With experience in mobile development, UI/UX design, project management, and technology-driven projects, I am committed to building scalable solutions that create meaningful value and seamless user experiences. Let's collaborate and bring innovative ideas to life!

          Currently, I am seeking opportunities to contribute to impactful projects while expanding my expertise in software engineering, artificial intelligence, and mobile application development. I enjoy working in collaborative environments, embracing new challenges, and continuously learning to build solutions that are both innovative and user-centered.`}
            speedMs={12}
            className="flex-1 whitespace-pre-line text-white/70 text-base md:text-lg leading-relaxed text-justify pt-0 md:pt-4"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 items-stretch text-center">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-start px-2 sm:px-4 ${
                i !== 0 ? "border-l border-white/20" : ""
              }`}
            >
              <span
                className="stat-shine text-4xl sm:text-5xl md:text-7xl font-bold mb-3 leading-none"
                style={{
                  color: "#e94f7c",
                  textShadow: "0 0 28px rgba(233, 79, 124, 0.6)",
                }}
              >
                {stat.value}
              </span>
              <span className="text-white/60 text-xs sm:text-sm md:text-base leading-snug max-w-[180px] text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}