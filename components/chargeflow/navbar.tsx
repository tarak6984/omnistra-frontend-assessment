"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronDown, ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

/* ─── Types ─── */
interface DropdownItem {
  label: string
  description?: string
  href: string
}

interface NavLink {
  label: string
  href: string
  dropdown?: DropdownItem[]
}

/* ─── Data ─── */
const NAV_LINKS: NavLink[] = [
  {
    label: "PRODUCT",
    href: "#",
    dropdown: [
      { label: "Automation", description: "Fully automated chargeback solution", href: "#" },
      { label: "Alerts", description: "Prevent chargebacks before they happen", href: "#" },
      { label: "Insights", description: "Data-driven chargeback analytics", href: "#" },
      { label: "Integrations", description: "100+ supported integrations", href: "#" },
    ],
  },
  {
    label: "CUSTOMERS",
    href: "#",
    dropdown: [
      { label: "Case Studies", description: "See how brands succeed with Chargeflow", href: "#" },
      { label: "Reviews", description: "600+ five-star reviews", href: "#" },
    ],
  },
  {
    label: "PRICING",
    href: "#",
  },
  {
    label: "INTEGRATIONS",
    href: "#",
  },
  {
    label: "RESOURCES",
    href: "#",
    dropdown: [
      { label: "Blog", description: "Latest insights and updates", href: "#" },
      { label: "Guides", description: "In-depth chargeback guides", href: "#" },
      { label: "Webinars", description: "Expert-led sessions", href: "#" },
      { label: "Help Center", description: "Support and documentation", href: "#" },
    ],
  },
  {
    label: "COMPANY",
    href: "#",
    dropdown: [
      { label: "About", description: "Our mission and story", href: "#" },
      { label: "Careers", description: "Join the Chargeflow team", href: "#" },
      { label: "Press", description: "News and media coverage", href: "#" },
    ],
  },
]

/* ─── Chargeflow Logo ─── */
function ChargeflowLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Chargeflow"
    >
      <path
        d="M15 2L4 8.5V21.5L15 28L26 21.5V8.5L15 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M15 2L4 8.5L15 15L26 8.5L15 2Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M10 11L15 8L20 11L15 14L10 11Z"
        fill="currentColor"
      />
      <path
        d="M10 11V17L15 20V14L10 11Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M20 11V17L15 20V14L20 11Z"
        fill="currentColor"
        opacity="0.4"
      />
    </svg>
  )
}

/* ─── Dropdown Panel ─── */
function DropdownPanel({
  items,
  isOpen,
  onClose,
}: {
  items: DropdownItem[]
  isOpen: boolean
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, onClose])

  return (
    <div
      ref={ref}
      className={cn(
        "absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[280px] rounded-xl border border-[#2a2a2a] bg-[#111111] p-2 shadow-2xl shadow-black/50",
        "transition-all duration-200 ease-out origin-top",
        isOpen
          ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
          : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
      )}
    >
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-[#1a1a1a]"
        >
          <span className="text-sm font-medium text-white">{item.label}</span>
          {item.description && (
            <span className="text-xs text-[#888888]">{item.description}</span>
          )}
        </a>
      ))}
    </div>
  )
}

/* ─── Mobile Menu ─── */
function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null)

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] bg-black/95 backdrop-blur-md transition-opacity duration-300",
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex items-center justify-between px-5 py-4">
        <ChargeflowLogo className="h-8 w-8 text-white" />
        <button
          onClick={onClose}
          className="p-2 text-white transition-colors hover:text-[#888888]"
          aria-label="Close menu"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <nav className="px-5 py-4 overflow-y-auto max-h-[calc(100vh-80px)]">
        {NAV_LINKS.map((link) => (
          <div key={link.label} className="border-b border-[#1a1a1a]">
            {link.dropdown ? (
              <>
                <button
                  onClick={() =>
                    setExpandedItem(
                      expandedItem === link.label ? null : link.label
                    )
                  }
                  className="flex w-full items-center justify-between py-4 text-sm font-medium tracking-wide text-white transition-colors hover:text-[#888888]"
                >
                  {link.label}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      expandedItem === link.label && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    expandedItem === link.label
                      ? "max-h-[500px] opacity-100 pb-3"
                      : "max-h-0 opacity-0"
                  )}
                >
                  {link.dropdown.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      className="block py-2 pl-4 text-sm text-[#888888] transition-colors hover:text-white"
                    >
                      {sub.label}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <a
                href={link.href}
                className="block py-4 text-sm font-medium tracking-wide text-white transition-colors hover:text-[#888888]"
              >
                {link.label}
              </a>
            )}
          </div>
        ))}

        <div className="mt-8 flex flex-col gap-3">
          <a
            href="#"
            className="flex items-center justify-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#888888]"
          >
            SIGN IN
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="flex items-center justify-center gap-2 rounded-full bg-[#4361ee] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3451de]"
          >
            SIGN UP
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </nav>
    </div>
  )
}

/* ─── Main Navbar ─── */
export default function ChargeflowNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const handleMouseEnter = useCallback((label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveDropdown(label)
  }, [])

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }, [])

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-[#1a1a1a]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 lg:px-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <ChargeflowLogo className="h-8 w-8 text-white" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center">
            <div className="flex items-center gap-0.5 rounded-full border border-[#2a2a2a] bg-[#0a0a0a]/60 px-2 py-1.5 backdrop-blur-sm">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() =>
                    link.dropdown
                      ? handleMouseEnter(link.label)
                      : setActiveDropdown(null)
                  }
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-medium tracking-wide text-[#999999] transition-colors duration-200",
                      "hover:text-white",
                      activeDropdown === link.label && "text-white"
                    )}
                  >
                    {link.label}
                    {link.dropdown && (
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 transition-transform duration-200",
                          activeDropdown === link.label && "rotate-180"
                        )}
                      />
                    )}
                  </a>
                  {link.dropdown && (
                    <DropdownPanel
                      items={link.dropdown}
                      isOpen={activeDropdown === link.label}
                      onClose={() => setActiveDropdown(null)}
                    />
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Before scroll: SIGN IN + SIGN UP */}
            <div
              className={cn(
                "flex items-center gap-4 transition-all duration-300",
                scrolled ? "opacity-0 pointer-events-none absolute" : "opacity-100"
              )}
            >
              <a
                href="#"
                className="flex items-center gap-1.5 text-[13px] font-medium tracking-wide text-[#999999] transition-colors hover:text-white"
              >
                SIGN IN
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#"
                className="flex items-center gap-1.5 rounded-full bg-[#4361ee] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#3451de] hover:shadow-lg hover:shadow-[#4361ee]/25"
              >
                SIGN UP
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* After scroll: SIGN IN + SCHEDULE A DEMO */}
            <div
              className={cn(
                "flex items-center gap-4 transition-all duration-300",
                scrolled ? "opacity-100" : "opacity-0 pointer-events-none absolute"
              )}
            >
              <a
                href="#"
                className="flex items-center gap-1.5 text-[13px] font-medium tracking-wide text-[#999999] transition-colors hover:text-white"
              >
                SIGN IN
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#"
                className="flex items-center gap-1.5 rounded-full bg-[#4361ee] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#3451de] hover:shadow-lg hover:shadow-[#4361ee]/25"
              >
                SCHEDULE A DEMO
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  )
}
