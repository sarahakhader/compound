import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Compound Index · The Material Archive",
  description: "An ongoing study of the materials that shape our world: their origins, sensory qualities, and Compound's interpretation of each.",
  openGraph: {
    title:       "Compound Index · The Material Archive",
    description: "An ongoing study of the materials that shape our world.",
  },
}

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
