"use client";

import { useRef } from "react";

/**
 * Cinematic food presentation.
 * Large photo with realistic lighting, shadows, depth, and subtle 3D tilt on hover.
 * Makes the dish feel like it's actually sitting in front of you.
 */
export default function DishImage({ image, alt }: { image: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    img.style.transform = `perspective(1500px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
  };

  const handleLeave = () => {
    const img = imgRef.current;
    if (!img) return;
    img.style.transform = "perspective(1500px) rotateY(0deg) rotateX(0deg) scale(1)";
  };

  return (
    <div
      ref={wrapRef}
      className="relative w-full aspect-square"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: "1500px" }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-6 rounded-[40%] bg-[--accent]/20 blur-3xl animate-float" />

      {/* Dramatic shadow */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-12 rounded-full blur-3xl"
        style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.7), transparent 70%)" }}
      />

      {/* Main dish photo */}
      <div
        ref={imgRef}
        className="relative w-full h-full transition-transform duration-500 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="w-full h-full rounded-3xl overflow-hidden relative"
          style={{
            boxShadow: `
              0 50px 100px -20px rgba(0, 0, 0, 0.7),
              0 30px 60px -30px rgba(212, 175, 55, 0.4),
              0 0 0 1px rgba(212, 175, 55, 0.15),
              inset 0 1px 0 0 rgba(255, 255, 255, 0.1)
            `,
          }}
        >
          <img
            src={image}
            alt={alt}
            className="w-full h-full object-cover"
            draggable={false}
          />

          {/* Top light highlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, transparent 30%, transparent 70%, rgba(0, 0, 0, 0.35) 100%)",
            }}
          />

          {/* Side vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 70% 60% at center, transparent 50%, rgba(0, 0, 0, 0.3) 100%)",
            }}
          />

          {/* Subtle shimmer */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              background: "linear-gradient(135deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
