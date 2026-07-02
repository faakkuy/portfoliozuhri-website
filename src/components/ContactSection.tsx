"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const CONTACT_INFO = [
  {
    label: "Email",
    value: "pratistozuhri@gmail.com",
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.12)",
    border: "rgba(167,139,250,0.35)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+62 82170677488",
    color: "#fb923c",
    bg: "rgba(251,146,60,0.12)",
    border: "rgba(251,146,60,0.35)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Bandung, Indonesia",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.12)",
    border: "rgba(96,165,250,0.35)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    label: "Response Time",
    value: "Usually replies within 24h",
    color: "#4ade80",
    bg: "rgba(74,222,128,0.12)",
    border: "rgba(74,222,128,0.35)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

type SocialLink = {
  name: string;
  href: string;
  iconImage?: string;
  bgColor: string;
  fallbackIcon: React.ReactNode;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/zuhrii4/",
    iconImage: "/images/sosmed/Instagram.png",
    bgColor: "linear-gradient(135deg, #f9ce34, #ee2a7b, #6228d7)",
    fallbackIcon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
      </svg>
    ),
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/zuhripratisto/",
    iconImage: "/images/sosmed/LinkedIn.png",
    bgColor: "#0a66c2",
    fallbackIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34V10.5H5.67v7.84h2.67zM7 9.4a1.54 1.54 0 1 0 0-3.08 1.54 1.54 0 0 0 0 3.08zM18.34 18.34v-4.3c0-2.3-1.23-3.37-2.87-3.37a2.48 2.48 0 0 0-2.25 1.24h-.03V10.5h-2.56c.03.7 0 7.84 0 7.84h2.56v-4.38c0-.23.02-.47.09-.64.2-.47.64-.96 1.39-.96.98 0 1.37.75 1.37 1.84v4.14h2.3z" />
      </svg>
    ),
  },
  {
    name: "Tiktok",
    href: "https://www.tiktok.com/@.faakkuy",
    iconImage: "/images/sosmed/TikTok.png",
    bgColor: "#1a1a1a",
    fallbackIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
      </svg>
    ),
  },
  {
    name: "Github",
    href: "https://github.com/faakkuy",
    iconImage: "/images/sosmed/GitHub.png",
    bgColor: "#24292e",
    fallbackIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.05 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.71 1.03 1.62 1.03 2.74 0 3.92-2.34 4.78-4.57 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49C19.14 20.6 22 16.76 22 12.25 22 6.58 17.52 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "Whatssap",
    href: "https://wa.me/6282170677488",
    iconImage: "/images/sosmed/WhatsApp.png",
    bgColor: "#25D366",
    fallbackIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M17.5 14.4c-.3-.15-1.7-.85-2-.94-.27-.1-.46-.15-.66.15-.2.3-.76.94-.93 1.13-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.91-2.18-.24-.58-.48-.5-.66-.5-.17 0-.37-.02-.56-.02-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.7-.7 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.27-.2-.57-.34z" />
        <path d="M12 2a10 10 0 0 0-8.5 15.27L2 22l4.86-1.47A10 10 0 1 0 12 2z" stroke="white" strokeWidth="0.3" />
      </svg>
    ),
  },
  {
    name: "Youtube",
    href: "https://www.youtube.com/@zuhripratisto1772",
    iconImage: "/images/sosmed/Youtube.png",
    bgColor: "#FF0000",
    fallbackIcon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M22.5 6.2a2.78 2.78 0 0 0-1.96-1.97C18.88 3.75 12 3.75 12 3.75s-6.88 0-8.54.48A2.78 2.78 0 0 0 1.5 6.2 29 29 0 0 0 1 11.5a29 29 0 0 0 .5 5.3 2.78 2.78 0 0 0 1.96 1.97c1.66.48 8.54.48 8.54.48s6.88 0 8.54-.48a2.78 2.78 0 0 0 1.96-1.97 29 29 0 0 0 .5-5.3 29 29 0 0 0-.5-5.3zM9.75 14.85V8.15l5.75 3.35-5.75 3.35z" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const { ref: headRef, visible: headVisible } = useFadeIn();
  const { ref: cardsRef, visible: cardsVisible } = useFadeIn();
  const { ref: socialRef, visible: socialVisible } = useFadeIn();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 10000);
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newErrors.email = "Invalid email format";
      }
    }

    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast("error", "Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        showToast("success", "Message sent successfully! Thanks for reaching out. I'll get back to you as soon as possible.");
        setForm({ firstName: "", lastName: "", email: "", message: "" });
        setErrors({});
      } else {
        showToast("error", data.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      showToast("error", "An error occurred. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0a0a0a] px-6 py-16 md:px-16 lg:px-24 md:py-20 -mt-1"
    >
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, 20px) scale(1.08); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-25px, 25px) scale(1.06); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -20px) scale(1.05); }
        }
        @keyframes inputGlow {
          0% { box-shadow: 0 0 0 0 rgba(129,140,248,0); }
          100% { box-shadow: 0 0 0 3px rgba(129,140,248,0.15); }
        }
        @keyframes btnShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .contact-input-wrap:focus-within {
          animation: inputGlow 0.3s ease forwards;
          border-color: rgba(129,140,248,0.5) !important;
        }
        .contact-info-icon {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .contact-info-row:hover .contact-info-icon,
        .contact-info-row:active .contact-info-icon {
          transform: scale(1.12) rotate(-4deg);
          box-shadow: 0 0 16px -2px currentColor;
        }
        .social-icon-box {
          transition: box-shadow 0.3s ease;
        }
        .social-link-card:hover .social-icon-box,
        .social-link-card:active .social-icon-box {
          box-shadow: 0 4px 20px -4px rgba(255,255,255,0.25);
        }
        .social-link-card:active {
          transform: scale(0.96);
          transition: transform 0.15s ease;
        }
        @keyframes iconPop {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .icon-pop-in {
          animation: iconPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }
        @keyframes btnPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0.4); }
          50% { box-shadow: 0 0 0 8px rgba(249,115,22,0); }
        }
        .submit-btn-animated {
          background-size: 200% 200% !important;
          animation: btnShimmer 3s ease infinite, btnPulse 2.5s ease infinite;
        }
        .submit-btn-animated:disabled {
          animation: none;
          opacity: 0.6;
          cursor: not-allowed;
        }
        @keyframes toastSlideIn {
          from { opacity: 0; transform: translateY(16px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (min-width: 640px) {
          @keyframes toastSlideIn {
            from { opacity: 0; transform: translateY(-16px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .toast-notif {
          animation: toastSlideIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .input-error {
          border-color: rgba(248,113,113,0.6) !important;
          animation: shake 0.4s ease;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 0.7s linear infinite;
        }
      `}</style>

      {/* Background color glows */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-260px",
          left: "-100px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(129,140,248,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
          zIndex: 0,
          pointerEvents: "none",
          animation: "float1 12s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-180px",
          right: "-150px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,115,22,0.14) 0%, transparent 70%)",
          filter: "blur(70px)",
          zIndex: 0,
          pointerEvents: "none",
          animation: "float2 14s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "30%",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34,197,94,0.10) 0%, transparent 70%)",
          filter: "blur(60px)",
          zIndex: 0,
          pointerEvents: "none",
          animation: "float3 16s ease-in-out infinite",
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Heading */}
        <div
          ref={headRef}
          className="inline-flex flex-col mb-4"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h2 className="heading-shine text-3xl md:text-5xl font-semibold mb-3">
            Lets Connect
          </h2>
          <div className="flex items-center gap-2 h-[3px]">
            <div className="h-full bg-white/80 w-[150px] md:w-[210px]" />
            <div className="flex gap-1">
              <span className="h-[3px] w-3 bg-white/40" />
              <span className="h-[3px] w-3 bg-white/40" />
            </div>
          </div>
        </div>

        <p className="text-white/60 text-base md:text-lg mb-10 md:mb-14 max-w-2xl">
          Have a project in mind, a question, or just want to say hi? I&apos;d
          love to hear from you!
        </p>

        {/* 2 kolom: Get in Touch + Send Message */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-5 mb-14"
          style={{
            opacity: cardsVisible ? 1 : 0,
            transform: cardsVisible ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* === Get in Touch card === */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-7 flex flex-col h-full">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-white text-xl md:text-2xl font-bold">
                Get&apos; in Touch
              </h3>
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <p className="text-white/50 text-sm mb-7 leading-relaxed mt-2">
              Send me a message directly, and I&apos;ll get back to you as soon
              as possible!
            </p>

            <div className="flex flex-col gap-15">
              {CONTACT_INFO.map((info, i) => (
                <div key={info.label} className="flex items-start gap-3 contact-info-row">
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 contact-info-icon ${cardsVisible ? "icon-pop-in" : ""}`}
                    style={{
                      backgroundColor: info.bg,
                      border: `1px solid ${info.border}`,
                      color: info.color,
                      animationDelay: cardsVisible ? `${300 + i * 120}ms` : undefined,
                    }}
                  >
                    {info.icon}
                  </span>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">{info.label}</p>
                    <p className="text-white text-sm font-medium break-all">
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* === Send Me a Message card === */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-7">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white text-xl md:text-2xl font-bold">
                Send Me a Message
              </h3>
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 flex-shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <div
                    className={`flex items-center gap-2 rounded-lg border bg-white/5 px-3.5 py-3 contact-input-wrap transition-colors duration-300 ${
                      errors.firstName ? "input-error" : "border-white/10"
                    }`}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-white/40 flex-shrink-0">
                      <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    <input
                      type="text"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={(e) => {
                        setForm({ ...form, firstName: e.target.value });
                        if (errors.firstName) setErrors({ ...errors, firstName: "" });
                      }}
                      className="bg-transparent text-white text-sm placeholder:text-white/40 outline-none w-full"
                    />
                  </div>
                  {errors.firstName && (
                    <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.firstName}</p>
                  )}
                </div>
                <div>
                  <div
                    className={`flex items-center gap-2 rounded-lg border bg-white/5 px-3.5 py-3 contact-input-wrap transition-colors duration-300 ${
                      errors.lastName ? "input-error" : "border-white/10"
                    }`}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-white/40 flex-shrink-0">
                      <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={(e) => {
                        setForm({ ...form, lastName: e.target.value });
                        if (errors.lastName) setErrors({ ...errors, lastName: "" });
                      }}
                      className="bg-transparent text-white text-sm placeholder:text-white/40 outline-none w-full"
                    />
                  </div>
                  {errors.lastName && (
                    <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div>
                <div
                  className={`flex items-center gap-2 rounded-lg border bg-white/5 px-3.5 py-3 contact-input-wrap transition-colors duration-300 ${
                    errors.email ? "input-error" : "border-white/10"
                  }`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-white/40 flex-shrink-0">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    className="bg-transparent text-white text-sm placeholder:text-white/40 outline-none w-full"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.email}</p>
                )}
              </div>

              <div>
                <div
                  className={`flex items-start gap-2 rounded-lg border bg-white/5 px-3.5 py-3 min-h-[120px] contact-input-wrap transition-colors duration-300 ${
                    errors.message ? "input-error" : "border-white/10"
                  }`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-white/40 flex-shrink-0 mt-0.5">
                    <path
                      d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <textarea
                    placeholder="Message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    className="bg-transparent text-white text-sm placeholder:text-white/40 outline-none w-full resize-none"
                  />
                </div>
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1.5 ml-1">{errors.message}</p>
                )}
              </div>

              {/* Info box */}
              <div className="flex items-start gap-3 rounded-lg bg-white/5 border border-white/10 px-3.5 py-3 mt-1">
                <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60 flex-shrink-0">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-white/50 text-xs leading-relaxed">
                  <span className="text-white/70 font-medium">How it works</span>
                  <br />
                  Your message will be sent directly to my email (
                  <span className="text-orange-400">pratistozuhri@gmail.com</span>
                  ).
                </p>
              </div>

              {/* Inline status banner — renders in normal document flow, always visible */}
              {toast && (
                <div
                  className="toast-notif flex items-center gap-3 rounded-lg px-4 py-3"
                  style={{
                    background: toast.type === "success" ? "rgba(22,163,74,0.18)" : "rgba(220,38,38,0.18)",
                    border: `1px solid ${toast.type === "success" ? "rgba(74,222,128,0.4)" : "rgba(248,113,113,0.4)"}`,
                  }}
                >
                  {toast.type === "success" ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                      <circle cx="12" cy="12" r="10" stroke="#4ade80" strokeWidth="2" />
                      <path d="M8 12l3 3 5-6" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                      <circle cx="12" cy="12" r="10" stroke="#f87171" strokeWidth="2" />
                      <path d="M12 8v5M12 16h.01" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}
                  <p
                    className="text-sm font-medium"
                    style={{ color: toast.type === "success" ? "#4ade80" : "#f87171" }}
                  >
                    {toast.message}
                  </p>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full rounded-lg py-3.5 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99] submit-btn-animated"
                style={{
                  background: "linear-gradient(90deg, #818cf8, #f97316, #818cf8)",
                }}
              >
                {isSubmitting ? (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="spinner">
                      <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2.5" strokeOpacity="0.25" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                    Mengirim...
                  </>
                ) : (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center text-white/30 text-[11px] mt-1">
                Your information is safe and will never be shared.
              </p>
            </form>
          </div>
        </div>

        {/* === Social media grid === */}
        <div
          ref={socialRef}
          style={{
            opacity: socialVisible ? 1 : 0,
            transform: socialVisible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h3 className="text-white text-xl md:text-2xl font-bold mb-5">
            Social Links
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 md:gap-4">
            {SOCIAL_LINKS.map((social, i) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06] hover:-translate-y-1 social-link-card"
                style={{
                  opacity: socialVisible ? 1 : 0,
                  transform: socialVisible ? "translateY(0)" : "translateY(16px)",
                  transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms, border-color 0.3s, background-color 0.3s`,
                }}
              >
                <span
                  className="w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110 social-icon-box"
                  style={{ background: social.bgColor }}
                >
                  {social.iconImage ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={social.iconImage}
                        alt={social.name}
                        fill
                        sizes="56px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    social.fallbackIcon
                  )}
                </span>
                <span className="text-white/70 text-xs font-medium">
                  {social.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}