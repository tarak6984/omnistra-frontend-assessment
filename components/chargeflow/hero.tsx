"use client"

import { useEffect, useRef } from "react"
import { ArrowUpRight } from "lucide-react"

/* ─── Animated radial lines background (SVG) ─── */
function RadialBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1800px] h-[1800px] opacity-[0.15]"
        viewBox="0 0 1800 1800"
        fill="none"
      >
        {/* Concentric arcs / ellipses */}
        {[300, 450, 600, 750, 900].map((r) => (
          <ellipse
            key={r}
            cx="900"
            cy="900"
            rx={r}
            ry={r * 0.6}
            stroke="white"
            strokeWidth="0.5"
            opacity="0.4"
          />
        ))}
        {/* Radial lines emanating from center */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24
          const rad = (angle * Math.PI) / 180
          const x2 = 900 + Math.cos(rad) * 900
          const y2 = 900 + Math.sin(rad) * 540
          return (
            <line
              key={i}
              x1="900"
              y1="900"
              x2={x2}
              y2={y2}
              stroke="white"
              strokeWidth="0.3"
              opacity="0.25"
            />
          )
        })}
      </svg>
    </div>
  )
}

/* ─── Floating diamond particles ─── */
interface Diamond {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

const DIAMONDS: Diamond[] = [
  { id: 1, x: 12, y: 20, size: 10, delay: 0, duration: 6 },
  { id: 2, x: 28, y: 12, size: 12, delay: 1.2, duration: 7 },
  { id: 3, x: 45, y: 55, size: 8, delay: 0.5, duration: 5.5 },
  { id: 4, x: 72, y: 25, size: 14, delay: 2, duration: 8 },
  { id: 5, x: 88, y: 15, size: 10, delay: 0.8, duration: 6.5 },
  { id: 6, x: 92, y: 45, size: 9, delay: 1.5, duration: 7 },
  { id: 7, x: 8, y: 65, size: 11, delay: 3, duration: 6 },
  { id: 8, x: 35, y: 80, size: 12, delay: 1, duration: 7.5 },
  { id: 9, x: 55, y: 70, size: 10, delay: 2.5, duration: 6 },
  { id: 10, x: 78, y: 75, size: 8, delay: 0.3, duration: 5 },
  { id: 11, x: 50, y: 35, size: 7, delay: 4, duration: 8 },
  { id: 12, x: 65, y: 15, size: 9, delay: 1.8, duration: 6 },
  { id: 13, x: 20, y: 45, size: 6, delay: 2.2, duration: 7 },
  { id: 14, x: 85, y: 60, size: 10, delay: 0.7, duration: 5.5 },
  { id: 15, x: 40, y: 30, size: 8, delay: 3.5, duration: 6.5 },
  { id: 16, x: 95, y: 80, size: 11, delay: 1.3, duration: 7 },
]

function FloatingDiamonds() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {DIAMONDS.map((d) => (
        <div
          key={d.id}
          className="absolute animate-float-diamond"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
          }}
        >
          <svg
            width={d.size}
            height={d.size}
            viewBox="0 0 14 14"
            fill="none"
          >
            <rect
              x="7"
              y="0"
              width="9.9"
              height="9.9"
              rx="1.5"
              transform="rotate(45 7 0)"
              fill="#4361ee"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}

/* ─── Hero Section ─── */
export default function ChargeflowHero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // fade-in on mount
    const el = sectionRef.current
    if (el) {
      el.style.opacity = "0"
      el.style.transform = "translateY(20px)"
      requestAnimationFrame(() => {
        el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
        el.style.opacity = "1"
        el.style.transform = "translateY(0)"
      })
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background layers */}
      <RadialBackground />
      <FloatingDiamonds />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 pt-32 pb-20">
        <h1 className="text-5xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[84px] text-balance max-w-[900px]">
          {"THE AI"}
          <br />
          {"CHARGEBACK"}
          <br />
          {"PLATFORM."}
        </h1>

        <p className="mt-6 max-w-[600px] text-base text-[#b0b0b0] leading-relaxed sm:text-lg md:text-xl">
          {"Reduce your dispute rate by 90% and maximize chargeback recovery, on autopilot."}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-4">
          <a
            href="#"
            className="group flex items-center gap-2 rounded-full bg-[#4361ee] px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:bg-[#3451de] hover:shadow-lg hover:shadow-[#4361ee]/25"
          >
            GET STARTED NOW
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#"
            className="group flex items-center gap-2 rounded-full border border-[#3a3a3a] bg-[#1a1a1a] px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:border-[#555555] hover:bg-[#222222]"
          >
            SCHEDULE A DEMO
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
