"use client";

import { useEffect, useState } from "react";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Primary orange/warm glow */}
      <div
        className="pointer-events-none fixed z-30 hidden transition-opacity duration-500 lg:block"
        style={{
          left: position.x,
          top: position.y,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div
          className="absolute h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,135,50,0.08) 0%, rgba(180,80,180,0.04) 40%, transparent 70%)",
          }}
        />
      </div>
      {/* Secondary purple accent glow */}
      <div
        className="pointer-events-none fixed z-30 hidden transition-opacity duration-700 lg:block"
        style={{
          left: position.x,
          top: position.y,
          opacity: isVisible ? 0.8 : 0,
        }}
      >
        <div
          className="absolute h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(180,80,180,0.06) 0%, transparent 60%)",
          }}
        />
      </div>
    </>
  );
}
