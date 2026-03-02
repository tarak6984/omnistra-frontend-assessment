"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

/* ─── Integration Logo Data ─── */
interface IntegrationLogo {
  name: string
  color: string
  textColor?: string
  icon: "nice" | "latitude" | "salesforce" | "fiserv" | "comet" | "abstract" | "dots" | "waves" | "arrows" | "flow" | "connect"
  position: { x: number; y: number }
  size: "sm" | "md" | "lg"
  delay: number
}

const LOGOS: IntegrationLogo[] = [
  { name: "NICE", color: "#1a1a2e", textColor: "#ffffff", icon: "nice", position: { x: 15, y: 18 }, size: "md", delay: 0 },
  { name: "Verint", color: "#0e7490", textColor: "#ffffff", icon: "abstract", position: { x: 35, y: 12 }, size: "md", delay: 0.2 },
  { name: "Latitude", color: "#ea580c", textColor: "#ffffff", icon: "latitude", position: { x: 55, y: 15 }, size: "md", delay: 0.4 },
  { name: "Databricks", color: "#e11d48", textColor: "#ffffff", icon: "dots", position: { x: 75, y: 18 }, size: "md", delay: 0.6 },
  { name: "eClerx", color: "#059669", textColor: "#ffffff", icon: "comet", position: { x: 20, y: 38 }, size: "lg", delay: 0.3 },
  { name: "Coherent", color: "#0284c7", textColor: "#ffffff", icon: "waves", position: { x: 72, y: 35 }, size: "lg", delay: 0.5 },
  { name: "Salesforce", color: "#00a1e0", textColor: "#ffffff", icon: "salesforce", position: { x: 25, y: 58 }, size: "md", delay: 0.7 },
  { name: "Pega", color: "#1e3a5f", textColor: "#ffffff", icon: "connect", position: { x: 18, y: 78 }, size: "md", delay: 0.9 },
  { name: "Fiserv", color: "#f97316", textColor: "#ffffff", icon: "fiserv", position: { x: 48, y: 80 }, size: "md", delay: 1.1 },
  { name: "Arrow", color: "#dc2626", textColor: "#ffffff", icon: "arrows", position: { x: 75, y: 78 }, size: "md", delay: 0.8 },
  { name: "Flow", color: "#7c3aed", textColor: "#ffffff", icon: "flow", position: { x: 60, y: 60 }, size: "sm", delay: 1.0 },
]

/* ─── Logo Icon Renderer ─── */
function LogoIcon({ icon, color, name }: { icon: IntegrationLogo["icon"]; color: string; name: string }) {
  switch (icon) {
    case "nice":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <span className="text-[13px] font-black tracking-wider" style={{ color }}>NICE<sup className="text-[7px]">{"(R)"}</sup></span>
        </div>
      )
    case "salesforce":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="36" height="26" viewBox="0 0 36 26" fill="none">
            <ellipse cx="18" cy="13" rx="16" ry="11" fill="#00a1e0" />
            <text x="18" y="17" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="sans-serif">salesforce</text>
          </svg>
        </div>
      )
    case "latitude":
      return (
        <div className="flex flex-col items-center justify-center w-full h-full gap-0.5">
          <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
            <path d="M14 0C8 0 3 4 3 9C3 14 8 18 14 18C20 18 25 14 25 9" stroke="#ea580c" strokeWidth="2" fill="none" />
            <circle cx="14" cy="9" r="2" fill="#ea580c" />
          </svg>
          <span className="text-[8px] font-semibold text-[#ea580c]">Latitude</span>
        </div>
      )
    case "fiserv":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <span className="text-[14px] font-bold italic" style={{ color: "#f97316" }}>fiserv.</span>
        </div>
      )
    case "dots":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="6" cy="6" r="3.5" fill="#e11d48" />
            <circle cx="18" cy="6" r="3.5" fill="#e11d48" />
            <circle cx="12" cy="18" r="3.5" fill="#e11d48" />
          </svg>
        </div>
      )
    case "waves":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
            {[0, 4, 8, 12, 16].map((y) => (
              <path key={y} d={`M2 ${y + 3}C6 ${y + 1} 10 ${y + 5} 14 ${y + 3}C18 ${y + 1} 22 ${y + 5} 24 ${y + 3}`} stroke="#0284c7" strokeWidth="2" fill="none" />
            ))}
          </svg>
        </div>
      )
    case "comet":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="4" fill="#059669" />
            <text x="12" y="16" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="sans-serif">e</text>
          </svg>
        </div>
      )
    case "abstract":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L8 8L14 14L20 8L14 2Z" stroke="#64748b" strokeWidth="1.5" fill="none" />
            <path d="M14 14L8 20L14 26L20 20L14 14Z" stroke="#64748b" strokeWidth="1.5" fill="none" />
            <path d="M2 14L8 8V20L2 14Z" stroke="#64748b" strokeWidth="1.5" fill="none" />
            <path d="M26 14L20 8V20L26 14Z" stroke="#64748b" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      )
    case "connect":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M6 6C6 4.89543 6.89543 4 8 4H10C11.1046 4 12 4.89543 12 6V10C12 11.1046 11.1046 12 10 12H8C6.89543 12 6 11.1046 6 10V6Z" fill="#1e3a5f" />
            <path d="M12 14C12 12.8954 12.8954 12 14 12H16C17.1046 12 18 12.8954 18 14V18C18 19.1046 17.1046 20 16 20H14C12.8954 20 12 19.1046 12 18V14Z" fill="#1e3a5f" />
            <line x1="10" y1="12" x2="14" y2="12" stroke="#1e3a5f" strokeWidth="2" />
          </svg>
        </div>
      )
    case "arrows":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 12L10 6V18L4 12Z" fill="#dc2626" />
            <path d="M14 12L20 6V18L14 12Z" fill="#dc2626" />
          </svg>
        </div>
      )
    case "flow":
      return (
        <div className="flex items-center justify-center w-full h-full">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2 10C2 5.58 5.58 2 10 2S18 5.58 18 10" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="10" cy="16" r="2.5" fill="#7c3aed" />
          </svg>
        </div>
      )
    default:
      return <span className="text-[10px] font-bold">{name}</span>
  }
}

/* ─── Orbital Connection Lines SVG ─── */
function OrbitalLines() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1000 800"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="dotPattern" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.5" fill="#c7d2fe" opacity="0.4" />
        </pattern>
      </defs>

      {/* Dashed orbital ellipses */}
      {[
        { cx: 500, cy: 400, rx: 200, ry: 150 },
        { cx: 500, cy: 400, rx: 320, ry: 240 },
        { cx: 500, cy: 400, rx: 440, ry: 330 },
      ].map((e, i) => (
        <ellipse
          key={i}
          cx={e.cx}
          cy={e.cy}
          rx={e.rx}
          ry={e.ry}
          stroke="#c7d2fe"
          strokeWidth="0.8"
          strokeDasharray="6 6"
          fill="none"
          opacity="0.4"
          className="animate-orbit-rotate"
          style={{ animationDuration: `${60 + i * 20}s` }}
        />
      ))}

      {/* Small dots on paths */}
      {[
        { cx: 280, cy: 200 },
        { cx: 720, cy: 200 },
        { cx: 180, cy: 400 },
        { cx: 820, cy: 400 },
        { cx: 300, cy: 600 },
        { cx: 700, cy: 600 },
        { cx: 500, cy: 150 },
        { cx: 500, cy: 650 },
      ].map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r="2"
          fill="#93a3f8"
          opacity="0.5"
        />
      ))}
    </svg>
  )
}

/* ─── Single Logo Card ─── */
function LogoCard({ logo, index }: { logo: IntegrationLogo; index: number }) {
  const [visible, setVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), logo.delay * 1000 + 200)
    return () => clearTimeout(timer)
  }, [logo.delay])

  const sizeClasses = {
    sm: "w-14 h-14",
    md: "w-[72px] h-[72px]",
    lg: "w-20 h-20",
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        "absolute rounded-xl bg-white shadow-md shadow-black/5 border border-[#e5e7eb] flex items-center justify-center cursor-pointer",
        "transition-all duration-500 ease-out",
        "hover:shadow-lg hover:shadow-black/10 hover:scale-110 hover:-translate-y-1",
        sizeClasses[logo.size],
        visible ? "opacity-100 scale-100" : "opacity-0 scale-75"
      )}
      style={{
        left: `${logo.position.x}%`,
        top: `${logo.position.y}%`,
        transform: visible ? "translate(-50%, -50%)" : "translate(-50%, -50%) scale(0.75)",
        animationDelay: `${logo.delay}s`,
      }}
    >
      <div
        className="animate-float-gentle"
        style={{
          animationDelay: `${index * 0.4}s`,
          animationDuration: `${4 + index * 0.3}s`,
        }}
      >
        <LogoIcon icon={logo.icon} color={logo.color} name={logo.name} />
      </div>
    </div>
  )
}

/* ─── Main Integrations Section ─── */
export default function DomuIntegrations() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#f0f4ff] py-24 md:py-32 overflow-hidden"
    >
      {/* Dot grid pattern background */}
      <div
        className="absolute inset-0 opacity-30"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle, #c7d2fe 0.5px, transparent 0.5px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-5">
        {/* Logo orbit area */}
        <div className="relative mx-auto w-full max-w-[900px] aspect-[10/8] md:aspect-[10/7]">
          {/* Orbital connection lines */}
          <OrbitalLines />

          {/* Logo cards */}
          {inView &&
            LOGOS.map((logo, i) => (
              <LogoCard key={logo.name} logo={logo} index={i} />
            ))}

          {/* Center content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 pointer-events-none px-4">
            <h2
              className={cn(
                "text-3xl font-bold text-[#0f1729] sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.1] text-balance transition-all duration-700 delay-200",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              One platform,
              <br />
              unlimited integrations
            </h2>
            <a
              href="#"
              className={cn(
                "pointer-events-auto mt-8 flex items-center gap-2 rounded-full bg-[#2563eb] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1d4ed8] hover:shadow-lg hover:shadow-blue-500/25",
                "transition-all duration-700 delay-500",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
            >
              View all integrations
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
