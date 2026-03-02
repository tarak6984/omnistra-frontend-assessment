import ChargeflowNavbar from "@/components/chargeflow/navbar"
import ChargeflowHero from "@/components/chargeflow/hero"
import DomuIntegrations from "@/components/domu/integrations"

export default function Home() {
  return (
    <main>
      {/* Section 1: Chargeflow Navbar (sticky, on top) */}
      <ChargeflowNavbar />

      {/* Section 2: Chargeflow Hero (provides scrollable context for navbar transition) */}
      <ChargeflowHero />

      {/* Section 3: Domu Integrations Section */}
      <DomuIntegrations />

      {/* Spacer to allow scroll testing */}
      <div className="h-[50vh] bg-[#f0f4ff]" />
    </main>
  )
}
