"use client";

import { useEffect, useState } from "react";

type TypewriterTextProps = {
  text: string;
  className?: string;
  speedMs?: number; // kecepatan tiap karakter (ms), makin kecil makin cepat
};

export default function TypewriterText({
  text,
  className,
  speedMs = 15,
}: TypewriterTextProps) {
  const [displayedCount, setDisplayedCount] = useState(0);

  useEffect(() => {
    if (displayedCount >= text.length) return;

    const timer = setTimeout(() => {
      setDisplayedCount((prev) => prev + 1);
    }, speedMs);

    return () => clearTimeout(timer);
  }, [displayedCount, text.length, speedMs]);

  return (
    <p className={className} lang="en">
      {text.slice(0, displayedCount)}
      {/* Kursor berkedip selama animasi masih berjalan */}
      {displayedCount < text.length && (
        <span className="typewriter-cursor">|</span>
      )}
    </p>
  );
}