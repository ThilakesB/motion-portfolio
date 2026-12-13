import GlyphFanMotionTemplate from "@/components/ui/glyph-fan-motion-template"
import PortfolioDetails from "./PortfolioDetails"

const name = "Thilakeswaran B"

export default function MotionPortfolio() {
  return (
    <>
      <GlyphFanMotionTemplate
        name={name}
        headline={name}
        contactHref="https://www.linkedin.com/in/thilakeswaran-b-50b431280"
      />
      <PortfolioDetails />
    </>
  )
}
