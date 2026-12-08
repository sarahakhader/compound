"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/* Each entry: origins, sensory qualities, where it lives in architecture,
   and Compound's reading of it. Placeholder copy, written to be edited. */
const MATERIALS = [
  {
    code: "MAT.001", name: "Terracotta", line: "Earth, fired.",
    swatch: "radial-gradient(120% 90% at 30% 20%, #E07A45 0%, #C2562E 45%, #7A2E14 100%)",
    origins: "Clay dug from riverbanks and fired in kilns for over ten thousand years. One of the first materials humans shaped with intent.",
    senses: "Warm, porous, slightly rough. It holds heat, darkens when wet and smells of rain on soil.",
    architecture: "Roof tiles, floor pavers, breeze blocks, garden vessels and sun-baked façades.",
    reading: "Memory made solid. Terracotta is the colour Compound returns to when a space needs to feel grounded and lived in.",
  },
  {
    code: "MAT.002", name: "Chromium", line: "Earth, refined.",
    swatch: "linear-gradient(135deg, #F4F6F7 0%, #9EA4A8 28%, #E3E6E8 46%, #5E6468 70%, #D7DADC 100%)",
    origins: "Extracted from chromite ore and electroplated in microns-thin layers over steel and brass.",
    senses: "Cold to the touch, mirror-bright, endlessly reflective. It returns the room back to itself.",
    architecture: "Tubular furniture, fixtures, hardware and modernist detailing.",
    reading: "The future as it was once imagined. Compound uses chrome as punctuation: a flash of light inside softer worlds.",
  },
  {
    code: "MAT.003", name: "Moss", line: "Earth, living.",
    swatch: "radial-gradient(110% 100% at 60% 30%, #8FAE4A 0%, #4F6B2C 50%, #1F2E12 100%)",
    origins: "Among the oldest land plants on Earth, spreading without roots across stone, bark and shade.",
    senses: "Cool, damp, velvet-soft. Quiet underfoot, with a green, mineral smell.",
    architecture: "Living walls, courtyards, preserved installations and table landscapes.",
    reading: "Proof that softness can be ancient. Moss is how Compound brings slowness into a room.",
  },
  {
    code: "MAT.004", name: "Textile", line: "Earth, softened.",
    swatch: "repeating-linear-gradient(90deg, #3D2645 0 6px, #4E3258 6px 12px), #3D2645",
    origins: "Fibre spun from plants, animals and minerals, then woven, knotted or knitted into cloth.",
    senses: "Weight, drape, warmth and texture. The material the body knows best.",
    architecture: "Drapery, upholstery, wall hangings, acoustic panels and, for Compound, the Bedrock blanket.",
    reading: "The architecture of warmth. Textile is where Compound's objects begin.",
  },
  {
    code: "MAT.005", name: "Glass", line: "Earth, transformed.",
    swatch: "linear-gradient(160deg, rgba(110,206,206,.95) 0%, rgba(110,206,206,.35) 40%, rgba(255,255,255,.7) 55%, rgba(110,206,206,.5) 100%), #1B3A2D",
    origins: "Sand, soda and lime melted above 1,500 °C until stone turns to liquid light.",
    senses: "Smooth, cold, clear or clouded. It bends colour and catches every shift in daylight.",
    architecture: "Windows, vessels, lighting, partitions and glass block walls.",
    reading: "A material that is there and not there. Compound uses glass to let atmosphere pass through.",
  },
  {
    code: "MAT.006", name: "Concrete", line: "Earth, structured.",
    swatch: "radial-gradient(circle at 20% 30%, rgba(0,0,0,.12) 0 2px, transparent 3px) 0 0 / 22px 22px, linear-gradient(140deg, #B5B0A8 0%, #8E8A83 60%, #6F6B65 100%)",
    origins: "Lime, aggregate and water, perfected by the Romans and rediscovered by modernism.",
    senses: "Heavy, cool, matte. Silent mass that absorbs sound and holds the temperature of a room.",
    architecture: "Brutalist structures, floors, plinths, stairs and cast furniture.",
    reading: "Permanence made visible. Compound pairs concrete with softness so each makes the other felt.",
  },
]

export default function ArchivePage() {
  const [openCode, setOpenCode] = useState<string | null>(null)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    gsap.from(".arc-hero > *", { opacity: 0, y: 30, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.2 })
    gsap.from(".arc-entry", {
      scrollTrigger: { trigger: ".arc-list", start: "top 85%" },
      opacity: 0, y: 40, duration: 0.9, ease: "power3.out", stagger: 0.1,
    })
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  // re-measure after an entry expands or collapses
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 450)
    return () => clearTimeout(t)
  }, [openCode])

  return (
    <main className="arc-page">
      <header className="arc-hero">
        <p className="arc-eyebrow">Compound Index · Vol. 001</p>
        <h1 className="arc-title">The Material <em>Archive</em></h1>
        <p className="arc-intro">An ongoing study of the materials that shape our world: where they come from, how they feel, and what they mean to Compound.</p>
      </header>

      <ol className="arc-list">
        {MATERIALS.map(m => {
          const open = openCode === m.code
          return (
            <li key={m.code} className={`arc-entry${open ? " is-open" : ""}`}>
              <button
                type="button"
                className="arc-row"
                aria-expanded={open}
                onClick={() => setOpenCode(open ? null : m.code)}
              >
                <span className="arc-swatch" style={{ background: m.swatch }} aria-hidden />
                <span className="arc-code">{m.code}</span>
                <span className="arc-name">{m.name}</span>
                <span className="arc-line">{m.line}</span>
                <span className="arc-toggle" aria-hidden>{open ? "–" : "+"}</span>
              </button>
              <div className="arc-detail" hidden={!open}>
                <dl className="arc-facts">
                  <div><dt>Origins</dt><dd>{m.origins}</dd></div>
                  <div><dt>Sensory qualities</dt><dd>{m.senses}</dd></div>
                  <div><dt>In architecture</dt><dd>{m.architecture}</dd></div>
                </dl>
                <p className="arc-reading"><span>Compound&apos;s reading</span>{m.reading}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <footer className="arc-foot">
        <p>New entries are added as the research continues.</p>
        <Link href="/#contact" className="arc-foot-link">Suggest a material <span aria-hidden>↗</span></Link>
      </footer>
    </main>
  )
}
