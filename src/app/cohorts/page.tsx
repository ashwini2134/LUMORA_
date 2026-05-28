import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

import CohortSection from "@/components/sections/CohortSection"

import { WaitlistSection } from "@/components/sections/WaitlistSection"

export default function CohortsPage() {
  return (
    <main className="min-h-screen bg-[#F7FBFF]">

      <Navbar />

      <div className="flex-1">

        <CohortSection />

        <WaitlistSection />

      </div>

      <Footer />

    </main>
  )
}