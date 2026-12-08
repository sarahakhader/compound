"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import TextCursorProximity from "@/components/ui/text-cursor-proximity"
import { motion, AnimatePresence } from "motion/react"

const HELLOS = [
  "Hello", "Bonjour", "Hola", "Ciao", "Hallo", "Olá",
  "Merhaba", "Salut", "Hei", "こんにちは", "안녕하세요",
  "你好", "مرحبا", "नमस्ते", "Sawubona", "Привет",
]

function CyclingHello() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % HELLOS.length), 3200)
    return () => clearInterval(id)
  }, [])
  return (
    <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", height: "1.2em", position: "relative", minWidth: "6ch" }}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "inline-block", position: "absolute", left: 0 }}
        >
          {HELLOS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function HoverPopText({ text }: { text: string }) {
  return (
    <span>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          whileHover={{ scale: 1.18 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          style={{ marginRight: "0.28em", cursor: "default" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

gsap.registerPlugin(ScrollTrigger)

const RINGS = [
  { r: 92,  fill: "#3A1A08" },
  { r: 79,  fill: "#8B3A1E" },
  { r: 64,  fill: "#CC4A12" },
  { r: 50,  fill: "#5C2510" },
  { r: 37,  fill: "#3D2645" },
  { r: 23,  fill: "#6ECECE" },
  { r: 9.5, fill: "#050403" },
]

function InteractiveLogoCircles() {
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <>
      {RINGS.map((ring, i) => (
        <circle
          key={i}
          cx="100" cy="100"
          r={ring.r}
          fill={hovered === i ? "#B5CC45" : ring.fill}
          style={{
            transition: "fill 0.18s ease, transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transformBox: "fill-box",
            transformOrigin: "center",
            transform: hovered === i ? "scale(1.2)" : "scale(1)",
            cursor: "pointer",
          }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        />
      ))}
    </>
  )
}

/* Wrap each word of an element in a mask + inner span so it can rise into view.
   Walks text nodes only, so inline markup like <em> keeps its styling. */
function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.split === "1") return Array.from(el.querySelectorAll<HTMLElement>(".sw-inner"))
  el.dataset.split = "1"
  const inners: HTMLElement[] = []
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/)
        const frag = document.createDocumentFragment()
        parts.forEach(part => {
          if (!part) return
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return }
          const mask = document.createElement("span"); mask.className = "sw-mask"
          const inner = document.createElement("span"); inner.className = "sw-inner"
          inner.textContent = part
          mask.appendChild(inner); frag.appendChild(mask); inners.push(inner)
        })
        child.replaceWith(frag)
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child)
      }
    })
  }
  walk(el)
  return inners
}

const LogoCircles = () => (
  <>
    <circle cx="100" cy="100" r="92"  fill="#3A1A08"/>
    <circle cx="100" cy="100" r="79"  fill="#8B3A1E"/>
    <circle cx="100" cy="100" r="64"  fill="#CC4A12"/>
    <circle cx="100" cy="100" r="50"  fill="#5C2510"/>
    <circle cx="100" cy="100" r="37"  fill="#3D2645"/>
    <circle cx="100" cy="100" r="23"  fill="#6ECECE"/>
    <circle cx="100" cy="100" r="9.5" fill="#050403"/>
  </>
)

export default function Home() {
  const [submitLabel, setSubmitLabel] = useState("SUBMIT ↗")
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [cyberpunk, setCyberpunk] = useState(false)
  /* "So, What is Compound?" letter: closed → opening (flap lifts) → open */
  const [letter, setLetter] = useState<"closed" | "opening" | "open">("closed")
  const openLetter = () => {
    if (letter !== "closed") return
    setLetter("opening")
    setTimeout(() => setLetter("open"), 750)
  }
  const foldLetter = () => {
    setLetter("closed")
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  // the section changes height when the letter opens/closes, so re-measure scroll animations below it
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => clearTimeout(t)
  }, [letter])

  useEffect(() => {
    const check = () => setCyberpunk(document.documentElement.classList.contains("cyberpunk-mode"))
    check()
    const obs = new MutationObserver(check)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => obs.disconnect()
  }, [])
  const heroBottomRef = useRef<HTMLDivElement>(null)
const plLogoRef = useRef<SVGSVGElement>(null)
  const preloaderRef = useRef<HTMLDivElement>(null)
  const logoMarkRef = useRef<SVGSVGElement>(null)

  /* ── Preloader + Hero Intro ──────────────────── */
  useEffect(() => {
    const plLogo = plLogoRef.current
    const preloader = preloaderRef.current
    const logoMark = logoMarkRef.current
    if (!plLogo || !preloader || !logoMark) return

    requestAnimationFrame(() => plLogo.classList.add("run"))
    setTimeout(() => plLogo.classList.add("colored"), 900)
    setTimeout(() => preloader.classList.add("gone"), 1800)

    setTimeout(() => {
      const tl = gsap.timeline()
      tl.to(logoMark, { opacity: 1, scale: 1, rotate: 0, duration: 1.8, ease: "power4.out" }, 0)
        .to(".hero-top-word", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 }, 0.3)
        .to([".hero-bl", ".hero-br"], { opacity: 0.7, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.7)
        .to("#hero-bc", { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power4.out" }, 0.85)
    }, 2850)

    setTimeout(() => {
      gsap.to(logoMark, { rotate: 360, duration: 100, repeat: -1, ease: "none", transformOrigin: "50% 50%" })
    }, 2500)
  }, [])

  /* ── Scroll Animations ───────────────────────── */
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!reduceMotion) {
      /* Scroll progress bar */
      gsap.to("#scroll-progress", {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      })

      /* Big headlines: words rise out of a mask, then drift with a gentle parallax */
      document.querySelectorAll<HTMLElement>(".hod-title, .wwd-headline, .fs-headline, .bdr-title, .fcta-headline, .wed-body").forEach(el => {
        const words = splitWords(el)
        gsap.from(words, {
          yPercent: 115, rotate: 4, duration: 1.1, ease: "power4.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 88%" },
        })
        // headings sitting right under a label skip the drift so they never overlap it
        if (el.matches(".hod-title, .bdr-title")) return
        gsap.fromTo(el, { y: 50 }, {
          y: -50, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        })
      })

      /* Service rows and sense columns drift at slightly different speeds */
      document.querySelectorAll<HTMLElement>(".wwd-row, .fs-item").forEach((el, i) => {
        gsap.fromTo(el, { y: 30 + (i % 3) * 12 }, {
          y: -(30 + (i % 3) * 12), ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.2 },
        })
      })
    }

    /* What We Do */
    gsap.from(".wwd-row", {
      scrollTrigger: { trigger: ".wwd-index", start: "top 85%" },
      opacity: 0, x: -40, duration: 0.9, ease: "power3.out", stagger: 0.12,
    })
    gsap.from(".wwd-signoff", {
      scrollTrigger: { trigger: ".wwd-signoff", start: "top 92%" },
      opacity: 0, clipPath: "inset(0 100% 0 0)", duration: 1.6, ease: "power2.inOut",
    })

    /* Weddings */
    gsap.from(".wed-eyebrow", {
      scrollTrigger: { trigger: "#weddings", start: "top 82%" },
      opacity: 0, y: 24, duration: 0.85, ease: "power3.out", stagger: 0.1,
    })
    gsap.from(".wed-list li", {
      scrollTrigger: { trigger: ".wed-list", start: "top 85%" },
      opacity: 0, y: 24, duration: 0.7, ease: "power3.out", stagger: 0.06, clearProps: "transform",
    })

    /* Five Senses */
    gsap.from(".fs-intro", {
      scrollTrigger: { trigger: "#five-senses", start: "top 82%" },
      opacity: 0, y: 24, duration: 0.85, ease: "power3.out", stagger: 0.1,
    })
    gsap.from(".fs-item", {
      scrollTrigger: { trigger: ".fs-grid", start: "top 85%" },
      opacity: 0, duration: 0.9, ease: "power2.out", stagger: 0.1,
    })

    /* House of Design + Bedrock */
    gsap.from(".hod-card", {
      scrollTrigger: { trigger: ".hod-grid", start: "top 85%" },
      opacity: 0, y: 40, duration: 0.9, ease: "power3.out", stagger: 0.12, clearProps: "transform",
    })
    gsap.from(".bdr-media img", {
      scrollTrigger: { trigger: "#bedrock", start: "top 80%" },
      scale: 1.12, opacity: 0, duration: 1.4, ease: "power3.out",
    })
    gsap.from(".bdr-eyebrow, .bdr-sub, .bdr-meta, .bdr-status", {
      scrollTrigger: { trigger: "#bedrock", start: "top 75%" },
      opacity: 0, y: 20, duration: 0.8, ease: "power3.out", stagger: 0.1,
    })

    /* Final CTA */
    gsap.from(".fcta-sub", {
      scrollTrigger: { trigger: "#final-cta", start: "top 85%" },
      opacity: 0, y: 24, duration: 0.85, ease: "power3.out", stagger: 0.1,
    })

    /* Big arrow-link CTAs — clip-path reveal, one instance per link */
    document.querySelectorAll<HTMLElement>(".cta-link").forEach(link => {
      const parts = link.querySelectorAll(".cta-word, .cta-arrow")
      ScrollTrigger.create({
        trigger: link, start: "top 88%", once: true,
        onEnter: () => gsap.to(parts, {
          clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power4.out", stagger: 0.1,
          // drop the clip once revealed so text glows aren't cut into boxes
          onComplete: () => parts.forEach(el => ((el as HTMLElement).style.clipPath = "none")),
        }),
      })
    })

    gsap.from(".about-top", {
      scrollTrigger: { trigger: "#about", start: "top 80%" },
      opacity: 0, x: -30, duration: 0.9, ease: "power3.out",
    })

    document.querySelectorAll<HTMLElement>(".img-block").forEach(el => {
      gsap.fromTo(el, { y: 25 }, {
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
        y: -25, ease: "none",
      })
    })
    gsap.from(".cb-block", {
      scrollTrigger: { trigger: "#swatches", start: "top 88%" },
      scaleY: 0, transformOrigin: "bottom", duration: 1.0, ease: "power3.out", stagger: 0.08,
    })
    ScrollTrigger.create({
      trigger: "#inquire", start: "top 85%",
      onEnter: () => gsap.to("#inquire", { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "power4.out" }),
    })
    gsap.from(".c-entry", {
      scrollTrigger: { trigger: ".c-body", start: "top 80%" },
      opacity: 0, y: 25, duration: 0.85, ease: "power3.out", stagger: 0.12,
    })
    gsap.from(".field", {
      scrollTrigger: { trigger: ".c-form", start: "top 82%" },
      opacity: 0, y: 20, duration: 0.7, ease: "power3.out", stagger: 0.09,
    })
    gsap.from("footer", {
      scrollTrigger: { trigger: "footer", start: "top 95%" },
      opacity: 0, y: 16, duration: 0.8, ease: "power3.out",
    })

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitState === "sending" || submitState === "sent") return

    const form = e.currentTarget
    const data = new FormData(form)

    setSubmitState("sending")
    setSubmitLabel("SENDING…")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          lastName:  data.get("lastName"),
          company:   data.get("company"),
          email:     data.get("email"),
          message:   data.get("message"),
          budget:    data.get("budget"),
          timeline:  data.get("timeline"),
        }),
      })

      if (res.ok) {
        setSubmitState("sent")
        setSubmitLabel("SENT ✓")
        gsap.to(".f-submit", { color: "#6ECECE", duration: 0.4 })
        form.reset()
      } else {
        const { error } = await res.json().catch(() => ({ error: "Something went wrong." }))
        setSubmitState("error")
        setSubmitLabel("RETRY ↗")
        console.error("[contact form]", error)
        gsap.to(".f-submit", { color: "#CC4A12", duration: 0.4 })
      }
    } catch {
      setSubmitState("error")
      setSubmitLabel("RETRY ↗")
      gsap.to(".f-submit", { color: "#CC4A12", duration: 0.4 })
    }
  }

  return (
    <>


      {/* PRELOADER */}
      <div id="preloader" ref={preloaderRef}>
        <svg id="pl-logo" ref={plLogoRef} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <LogoCircles />
        </svg>
      </div>

      <div id="scroll-progress" aria-hidden />

      {/* ══ HERO ══════════════════════════════════ */}
      <section id="hero">
        <div className="hero-top">
          <span className="hero-top-word">Archive</span>
          <span className="hero-top-word">Material</span>
          <span className="hero-top-word">Form</span>
          <span className="hero-top-word">Studio</span>
        </div>

        <div className="hero-center">
          <svg id="logo-mark" ref={logoMarkRef} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <InteractiveLogoCircles />
          </svg>
        </div>

        <div className="hero-bottom" ref={heroBottomRef}>
          <p className="hero-bl">House of Design<br />Toronto 2026</p>

          <div className="hero-bc" id="hero-bc">
            <div className="hero-bc-inner">
              <TextCursorProximity
                label="Earth, Remembered"
                containerRef={heroBottomRef}
                radius={120}
                falloff="gaussian"
                styles={cyberpunk ? {
                  color:      { from: "#00f0ff", to: "#FF003C" },
                  textShadow: { from: "0 0 0px rgba(255,0,60,0)", to: "0 0 24px rgba(255,0,60,0.95), 0 0 48px rgba(255,0,60,0.45)" },
                  transform:  { from: "scale(1)", to: "scale(1.07)" },
                } : {
                  color:      { from: "#3D2645", to: "#ffff02" },
                  textShadow: { from: "0 0 0px rgba(0,0,0,0)", to: "0 0 0px rgba(0,0,0,0)" },
                  transform:  { from: "scale(1)", to: "scale(1.08)" },
                }}
              />
              <TextCursorProximity
                label="Through Design."
                containerRef={heroBottomRef}
                radius={120}
                falloff="gaussian"
                styles={cyberpunk ? {
                  color:      { from: "#00f0ff", to: "#FF003C" },
                  textShadow: { from: "0 0 0px rgba(255,0,60,0)", to: "0 0 24px rgba(255,0,60,0.95), 0 0 48px rgba(255,0,60,0.45)" },
                  transform:  { from: "scale(1)", to: "scale(1.07)" },
                } : {
                  color:      { from: "#3D2645", to: "#ffff02" },
                  textShadow: { from: "0 0 0px rgba(0,0,0,0)", to: "0 0 0px rgba(0,0,0,0)" },
                  transform:  { from: "scale(1)", to: "scale(1.08)" },
                }}
              />
            </div>
          </div>

          <p className="hero-br">thecompoundlabs@gmail.com<br />@whoiscompound</p>
        </div>
      </section>

      {/* ══ MARQUEE ════════════════════════════════ */}
      <div className="marquee-strip">
        <div className="marquee-inner">
          <span>FOR THE CURIOUS</span><span className="dot">★</span>
          <span>FOR THE COLLECTORS</span><span className="dot">★</span>
          <span>FOR THE CULTIVATORS OF TASTE</span><span className="dot">★</span>
          <span>FOR THE KEEPERS OF OBJECTS</span><span className="dot">★</span>
          <span>FOR THE DESIGN OBSESSED</span><span className="dot">★</span>
          <span>FOR THOSE WHO NOTICE</span><span className="dot">★</span>
          <span>FOR THE CURIOUS</span><span className="dot">★</span>
          <span>FOR THE COLLECTORS</span><span className="dot">★</span>
          <span>FOR THE CULTIVATORS OF TASTE</span><span className="dot">★</span>
          <span>FOR THE KEEPERS OF OBJECTS</span><span className="dot">★</span>
          <span>FOR THE DESIGN OBSESSED</span><span className="dot">★</span>
          <span>FOR THOSE WHO NOTICE</span><span className="dot">★</span>
        </div>
      </div>

      {/* ══ HOUSE OF DESIGN: three divisions ═══════════ */}
      <section id="house" className="hod-section">
        <div className="hod-head">
          <p className="hod-eyebrow">C O M P O U N D</p>
          <h2 className="hod-title">House of <em>Design</em></h2>
          <p className="hod-intro">One house, three divisions. Each translates the same philosophy into a different form.</p>
        </div>
        <div className="hod-grid">
          {[
            { n: "01", name: "Studio",   href: "/studio",   body: "Spaces, brands, creative direction and experiences." },
            { n: "02", name: "Objects",  href: "/objects",  body: "Physical collections, textiles and material experimentation." },
            { n: "03", name: "Universe", href: "/universe", body: "Digital worlds, culture, research and imagination." },
          ].map(d => (
            <Link key={d.name} href={d.href} className="hod-card">
              <span className="hod-num">{d.n}</span>
              <span className="hod-name">{d.name}</span>
              <span className="hod-body">{d.body}</span>
              <span className="hod-go">Enter <span aria-hidden>↗</span></span>
            </Link>
          ))}
        </div>
      </section>

      {/* ══ ABOUT ══════════════════════════════════ */}
      <section id="about">

        <div className="about-top">
          <span className="about-label"><CyclingHello /></span>
          <span className="about-est">Est. 2026</span>
        </div>
        <AnimatePresence mode="wait">
          {letter !== "open" ? (
            <motion.div
              key="envelope"
              className="letter-wrap"
              exit={{ opacity: 0, y: 40, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className={`letter-env${letter === "opening" ? " is-opening" : ""}`}
                onClick={openLetter}
                aria-label="Open the letter: So, What is Compound?"
              >
                <span className="letter-paper" aria-hidden />
                <span className="letter-pocket" aria-hidden />
                <span className="letter-flap" aria-hidden />
                <span className="letter-seal" aria-hidden>
                  <svg viewBox="0 0 64 40" className="letter-seal-cloud">
                    <path d="M16 38h34a12 12 0 0 0 1.6-23.9A16 16 0 0 0 21 11.2 13.4 13.4 0 0 0 16 38z" fill="currentColor"/>
                  </svg>
                </span>
                <span className="letter-title">So, What is <em>Compound?</em></span>
                <span className="letter-hint">Click to open the letter</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              className="about-body-text letter-open"
              id="manifesto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >

          {/* Stanza 0 — welcome headline */}
          <h2 className="at-welcome">Welcome to Compound.</h2>

          {/* Stanza 1 — wide intro */}
          <div className="at-intro">
            <p className="at-lead">A living archive of objects, materials, and ideas.</p>
            <p className="at-intro-rest">
              A world composed by design, grounded in the memory of the Earth. Each piece that enters Compound takes its place within a larger narrative: a continuing record of form, texture, and material culture.
            </p>
          </div>

          {/* Stanza 2 — centred pull quote */}
          <div className="at-pullquote">
            <span className="at-rule" />
            <span className="at-pq-cloud">The name holds more than one truth.</span>
            <span className="at-rule" />
          </div>

          {/* Stanza 3 — large interactive definitions */}
          <div className="at-definitions">
            <div className="at-def-cloud">
              <div className="at-def-line"><HoverPopText text="Compound, as elemental composition." /></div>
              <div className="at-def-line"><HoverPopText text="Compound, as a place of gathering." /></div>
              <div className="at-def-line"><HoverPopText text="Compound, as value deepening across time." /></div>
            </div>
          </div>

          {/* Stanza 4 — uppercase spaced philosophy */}
          <div className="at-philosophy">
            <p className="at-ph-label">From these meanings, a philosophy:</p>
            <p className="at-ph-line">Beauty is layered.</p>
            <p className="at-ph-line at-ph-italic">Interconnected.</p>
            <p className="at-ph-line">Made to endure.</p>
          </div>

          {/* Stanza 5 — body */}
          <p className="at-body">
            Here, the familiar becomes strange. Nature appears as if imagined. Objects emerge as though excavated, from a past beyond memory, or a future not yet arrived.
          </p>

          {/* Stanza 6 — large closing lines */}
          <div className="at-closing">
            <p className="at-close-a">A landscape of material memory.</p>
            <p className="at-close-b">A future remembered through design.</p>
          </div>


              <button type="button" className="letter-fold" onClick={foldLetter}>
                Fold the letter <span aria-hidden>↑</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="colour-blocks" id="swatches">
          {[
            { name: "Molten",      hex: "#CC4A12", pantone: "7526 C" },
            { name: "Deep Jungle", hex: "#1B3A2D", pantone: "560 C"  },
            { name: "Smoked Plum", hex: "#3D2645", pantone: "2627 C" },
            { name: "Glacier",     hex: "#6ECECE", pantone: "3262 C" },
            { name: "Linen",       hex: "#EDE4D8", pantone: "9183 C" },
            { name: "Bedrock",     hex: "#8B3A1E", pantone: "1615 C" },
            { name: "Acid",        hex: "#B5CC45", pantone: "375 C"  },
          ].map((s, i) => (
            <div key={s.name} className="cb-block" style={{ background: s.hex }} />
          ))}
        </div>
      </section>

      {/* ══ WHAT WE DO ═══════════════════════════════ */}
      <section id="what-we-do" className="wwd-section">
        <h2 className="wwd-headline">The Compound Universe</h2>
        <p className="wwd-sub">Where we can help</p>

        <ol className="wwd-index">
          <li className="wwd-row">
            <span className="wwd-num">01</span>
            <h3 className="wwd-title">Creative Direction</h3>
            <p className="wwd-desc">Concept development, art direction, visual identity, mood and material direction, creative strategy.</p>
          </li>
          <li className="wwd-row">
            <span className="wwd-num">02</span>
            <h3 className="wwd-title">Events &amp; Experiences</h3>
            <p className="wwd-desc">Weddings, private dinners, pop-ups, brand activations, launches, installations.</p>
          </li>
          <li className="wwd-row">
            <span className="wwd-num">03</span>
            <h3 className="wwd-title">Spatial Design</h3>
            <p className="wwd-desc">Tablescapes, florals and materiality, signage, spatial styling, guest experience, environmental details.</p>
          </li>
          <li className="wwd-row">
            <span className="wwd-num">04</span>
            <h3 className="wwd-title">Brand Worlds</h3>
            <p className="wwd-desc">Small business launches, retail environments, product launches, campaign concepts, content direction.</p>
          </li>
        </ol>
        <p className="wwd-signoff">&mdash; Love, Compound.</p>

        <Link href="/studio" className="cta-link wwd-cta">
          <span className="cta-word">Explore</span>
          <span className="cta-word">the studio</span>
          <span className="cta-arrow">↗</span>
        </Link>
      </section>

      {/* ══ WEDDINGS ═════════════════════════════════ */}
      <section id="weddings" className="wed-section">
        <p className="wed-eyebrow">Wedding Creative Direction</p>
        <p className="wed-body">
          We design the world around the occasion, from the first visual idea to the smallest material detail.
        </p>
        <ul className="wed-list">
          <li>Concept</li>
          <li>Colour</li>
          <li>Materials</li>
          <li>Florals</li>
          <li>Tablescapes</li>
          <li>Spatial moments</li>
          <li>Lighting direction</li>
          <li>Guest experience</li>
        </ul>
        <Link href="/services/weddings" className="cta-link wed-cta">
          <span className="cta-word">Design your</span>
          <span className="cta-word">wedding</span>
          <span className="cta-arrow">↗</span>
        </Link>
      </section>

      {/* ══ FIVE SENSES ══════════════════════════════ */}
      <section id="five-senses" className="fs-section">
        <p className="fs-eyebrow">The Compound Method</p>
        <h2 className="fs-headline">Designing the <em>five senses.</em></h2>
        <p className="fs-intro">Compound doesn&apos;t only design how something looks, we focus on all the senses possible.</p>
        <div className="fs-grid">
          <div className="fs-item"><span className="fs-word">Sight</span><span className="fs-desc">Colour, lighting, composition.</span></div>
          <div className="fs-item"><span className="fs-word">Touch</span><span className="fs-desc">Textiles, furniture, surfaces.</span></div>
          <div className="fs-item"><span className="fs-word">Sound</span><span className="fs-desc">Music, acoustics, rhythm.</span></div>
          <div className="fs-item"><span className="fs-word">Scent</span><span className="fs-desc">Florals, fragrance, environment.</span></div>
          <div className="fs-item"><span className="fs-word">Taste</span><span className="fs-desc">Food, presentation, culinary direction.</span></div>
        </div>
        <p className="fs-method">Five senses. One composed atmosphere. Applied to every project we design.</p>
      </section>

      {/* ══ FEATURED OBJECT: BEDROCK ══════════════════ */}
      <section id="bedrock" className="bdr-section">
        <div className="bdr-media">
          <img src="/blankets/BB1AF208-8C25-4288-8121-BD95818FAEA7_p1.jpg" alt="Bedrock blanket in Molten with purple fringe" loading="lazy" />
        </div>
        <div className="bdr-text">
          <p className="bdr-eyebrow">Stratum I · Object 001</p>
          <h2 className="bdr-title">Bedrock.</h2>
          <p className="bdr-sub">The architecture of warmth, weight, and atmosphere.</p>
          <p className="bdr-meta">Designed by Compound<br />Toronto · 2026</p>
          <p className="bdr-status">Pre-launch · Waitlist open</p>
          <Link href="/objects" className="cta-link bdr-cta">
            <span className="cta-word">Discover</span>
            <span className="cta-word">the collection</span>
            <span className="cta-arrow">↗</span>
          </Link>
        </div>
      </section>

      {/* ══ FINAL CTA ════════════════════════════════ */}
      <section id="final-cta" className="fcta-section">
        <h2 className="fcta-headline">Have something worth designing?</h2>
        <p className="fcta-sub">Weddings. Gatherings. Spaces. Brands. Objects. Experiences.</p>
        <a href="#contact" className="cta-link fcta-cta">
          <span className="cta-word">Let&apos;s</span>
          <span className="cta-word">compound it</span>
          <span className="cta-arrow">↗</span>
        </a>
      </section>

      {/* ══ CONTACT ════════════════════════════════ */}
      <section id="contact">
        <div className="c-top">
          <p className="c-tag">Get in touch</p>
          <div className="inquire" id="inquire">INQUIRE <span className="inquire-arrow">↗</span></div>
        </div>
        <div className="c-body">
          <div className="c-info">
            <h3>Contact</h3>
            <div className="c-entry"><div className="etype">General</div><div className="edet"><a href="mailto:thecompoundlabs@gmail.com">thecompoundlabs@gmail.com</a></div></div>
            <div className="c-entry"><div className="etype">Instagram</div><div className="edet"><a href="https://instagram.com/whoiscompound" target="_blank" rel="noopener noreferrer">@whoiscompound</a></div></div>
          </div>
          <form className="c-form" onSubmit={handleSubmit}>
            {/* Honeypot — hidden from humans, bots fill this in */}
            <input type="text" name="_hp" aria-hidden="true" tabIndex={-1} style={{ display: "none" }} autoComplete="off" />
            <div className="field"><label>First Name *</label><input name="firstName" type="text" required autoComplete="given-name" /><div className="field-line" /></div>
            <div className="field"><label>Last Name *</label><input name="lastName" type="text" required autoComplete="family-name" /><div className="field-line" /></div>
            <div className="field"><label>Company</label><input name="company" type="text" autoComplete="organization" /><div className="field-line" /></div>
            <div className="field"><label>Email *</label><input name="email" type="email" required autoComplete="email" /><div className="field-line" /></div>
            <div className="field"><label>Project Budget</label>
              <select name="budget" defaultValue="">
                <option value="" disabled>Select a range</option>
                <option>Under $2,500</option>
                <option>$2,500 to $5,000</option>
                <option>$5,000 to $10,000</option>
                <option>$10,000 to $25,000</option>
                <option>$25,000+</option>
                <option>Not sure yet</option>
              </select><div className="field-line" /></div>
            <div className="field"><label>Timeline</label>
              <select name="timeline" defaultValue="">
                <option value="" disabled>When is it happening?</option>
                <option>Within 1 month</option>
                <option>1 to 3 months</option>
                <option>3 to 6 months</option>
                <option>6 to 12 months</option>
                <option>12+ months</option>
                <option>Flexible</option>
              </select><div className="field-line" /></div>
            <div className="field"><label>Message</label><textarea name="message" rows={1} autoComplete="off" /><div className="field-line" /></div>
            <button className="f-submit" type="submit" disabled={submitState === "sending" || submitState === "sent"}>{submitLabel}</button>
          </form>
        </div>
        <footer>
          <span className="f-brand">C O M P O U N D</span>
          <span className="f-tagline">Taste, redefined</span>
          <span className="f-brand">© 2026</span>
        </footer>
      </section>
    </>
  )
}
