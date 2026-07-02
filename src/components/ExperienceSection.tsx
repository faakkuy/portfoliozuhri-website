import ExperienceCard from "./ExperienceCard";
import ExperienceTimelineItem from "./ExperienceTimelineItem";

type Experience = {
  logo: string; // path ke /public/images/company-logos/xxx.png
  institution: string;
  role: string;
  badge?: { text: string; color: string }; // optional: badge tambahan dengan warna custom
  period: string;
  description: string;
  dotColor: string; // warna titik penanda di timeline mobile
  instagram: string; // link Instagram organisasi/lab terkait
};

const EXPERIENCES: Experience[] = [
  {
    logo: "/images/company-logos/humic.png",
    institution: "Humic (Human Centric) Engineering Research Center",
    role: "Mobile Developer",
    period: "Feb 2026 - Present",
    description:
      "Developing Flutter-based mobile applications, integrating REST APIs, and collaborating with cross-functional teams to deliver scalable, high-performance, and user-centered digital solutions.",
    dotColor: "#f87171",
    instagram: "https://www.instagram.com/humicengineering/",
  },
  {
    logo: "/images/company-logos/eisd.png",
    institution: "EISD Laboratory, Faculty Of Industrial Engineering, Telkom University",
    role: "",
    badge: { text: "Research & Community Staff", color: "#7c7ce0" },
    period: "Sept 2025 - Present",
    description:
      "Contributing to research and community service programs through coding education, digital literacy initiatives, and collaborative research projects while strengthening project coordination and communication skills.",
    dotColor: "#a78bfa",
    instagram: "https://www.instagram.com/peopleateisd/",
  },
  {
    logo: "/images/company-logos/ikrar.png",
    institution: "IKRAR Telkom University",
    role: "",
    badge: { text: "Head Of Creative & Media Division & Business Staff", color: "#4ade80" },
    period: "March 2025 - Present",
    description:
      "Started as Business Staff and currently serving as Head of Creative & Media Division. Contributed to fundraising initiatives, sponsorship management, merchandise sales, social media strategy, content creation, and organizational branding across multiple digital platforms.",
    dotColor: "#4ade80",
    instagram: "https://www.instagram.com/ikrartelkom/",
  },
  {
    logo: "/images/company-logos/prodigi.png",
    institution: "Prodigi Laboratory, Faculty Of Informatics, Telkom University",
    role: "",
    badge: { text: "Entrepreneurship Competition Staff", color: "#facc15" },
    period: "March 2025 - March 2026",
    description:
      "Coordinated mentoring programs and competition preparation for Informatics students participating in faculty, national, and international entrepreneurship competitions, ensuring effective collaboration between mentors and participants.",
    dotColor: "#60a5fa",
    instagram: "https://www.instagram.com/helloprodigi/",
  },
  {
    logo: "/images/company-logos/al-fath.png",
    institution: "Al-Fath Telkom University",
    role: "",
    badge: { text: "Business Development Staff & Chief Organizer Fundnovation 2025", color: "#f87171" },
    period: "January 2025 - January 2026",
    description:
      "Supported business development initiatives through fundraising programs, merchandise and food sales, and event management activities. Also led Fundnovation 2025, a business webinar attended by more than 300 participants.",
    dotColor: "#f472b6",
    instagram: "https://www.instagram.com/alfathtelu/",
  },
  {
    logo: "/images/company-logos/himaif.png",
    institution: "Informatics Student Association Telkom University",
    role: "",
    badge: { text: "Junior Business & Entrepreneurship Staff", color: "#60a5fa" },
    period: "September 2024 - January 2025",
    description:
      "Contributed to business and entrepreneurship initiatives through merchandise sales, partnership development, and workshop coordination, generating a 20% profit margin while supporting organizational growth and sustainability.",
    dotColor: "#5eead4",
    instagram: "https://www.instagram.com/himaiftelkomuniv/",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="work"
      className="relative bg-[#0a0a0a] px-6 py-16 md:px-16 lg:px-24 md:py-20"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Heading dengan underline solid + dashed */}
        <div className="inline-flex flex-col mb-12 md:mb-16">
          <h2 className="heading-shine text-3xl md:text-5xl font-semibold mb-3">
            Experience
          </h2>
          <div className="flex items-center gap-2 h-[3px]">
            <div className="h-full bg-white/80 w-[106px] md:w-[180px]" />
            <div className="flex gap-1">
              <span className="h-[3px] w-3 bg-white/40" />
              <span className="h-[3px] w-3 bg-white/40" />
            </div>
          </div>
        </div>

        {/* === MOBILE LAYOUT (di bawah md) — timeline vertikal dengan garis + titik berwarna === */}
        <div className="md:hidden relative pl-8">
          {/* Garis vertikal timeline */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/15" />

          <div className="flex flex-col gap-7">
            {EXPERIENCES.map((exp, index) => (
              <ExperienceTimelineItem
                key={exp.institution}
                exp={exp}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* === DESKTOP LAYOUT (md ke atas) — grid 3 kolom x 2 baris, tidak diubah === */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPERIENCES.map((exp, index) => (
            <ExperienceCard key={exp.institution} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}