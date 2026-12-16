import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import { useStore } from './store'

function Backdrop() {
  // Clicking the background closes the detail panel.
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

type Lang = 'nl' | 'en'

const COPY: Record<
  Lang,
  {
    title: string
    headline: string
    contactLabel: string
    contacts: { label: string; value: string; href?: string }[]
    scroll: string
    footer: string
  }
> = {
  nl: {
    title: 'Ilyas Goeminne',
    headline: 'Oprichter en hoofdontwikkelaar van NextMealAI & Bobbel | Gepassioneerd door machine learning',
    contactLabel: 'Contact',
    contacts: [
      { label: 'E-mail', value: 'ilyasgoeminne@gmail.com', href: 'mailto:ilyasgoeminne@gmail.com' },
      { label: 'LinkedIn', value: 'linkedin.com/in/ilyas-goeminne', href: 'https://www.linkedin.com/in/ilyas-goeminne' },
      { label: 'NextMealAI', value: 'nextmealai.com', href: 'https://nextmealai.com' },
      { label: 'Bobbel', value: 'bobbol.nextmealai.com', href: 'https://bobbol.nextmealai.com' },
      { label: 'GitHub', value: 'github.com/ilyasgo', href: 'https://github.com/ilyasgo' },
      { label: 'Sociale media', value: '@ilyasgoeminne' },
    ],
    scroll: 'SCROLLEN',
    footer: 'Originele 3D-portfoliocode door',
  },
  en: {
    title: 'Ilyas Goeminne',
    headline: 'Founder & Lead Developer at NextMealAI & Bobbel | Passionate about Machine Learning',
    contactLabel: 'Contact',
    contacts: [
      { label: 'Email', value: 'ilyasgoeminne@gmail.com', href: 'mailto:ilyasgoeminne@gmail.com' },
      { label: 'LinkedIn', value: 'linkedin.com/in/ilyas-goeminne', href: 'https://www.linkedin.com/in/ilyas-goeminne' },
      { label: 'NextMealAI', value: 'nextmealai.com', href: 'https://nextmealai.com' },
      { label: 'Bobbel', value: 'bobbol.nextmealai.com', href: 'https://bobbol.nextmealai.com' },
      { label: 'GitHub', value: 'github.com/ilyasgo', href: 'https://github.com/ilyasgo' },
      { label: 'Social media', value: '@ilyasgoeminne' },
    ],
    scroll: 'SCROLL',
    footer: 'Original 3D portfolio code by',
  },
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const copy = COPY[lang]
  const { scrollY } = useScroll()
  // Keep the opening text sharp at scroll position zero; fade and blur it only as the page moves.
  const blur = useTransform(scrollY, [0, 240], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollY, [0, 240], [1, 0])
  // The title moves slightly while scrolling.
  const titleY = useTransform(scrollY, [0, 300], [0, -96])
  const titleSpacing = useTransform(scrollY, [0, 300], ['0.01em', '0.42em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        style={{ filter: blur, opacity }}
      >
        {/* Keep the entrance animation inside the scroll controlled layer. */}
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {copy.title}
          </motion.h1>
          <p className="about-headline">{copy.headline}</p>
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{COPY[lang].scroll}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

function ContactSection({ lang }: { lang: Lang }) {
  const copy = COPY[lang]
  return (
    <section className="contact-section" lang={lang} aria-label={copy.contactLabel}>
      <h2 className="contact-title">{copy.contactLabel}</h2>
      <div className="contact-list">
        {copy.contacts.map((contact) =>
          contact.href ? (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <span>{contact.label}:</span> {contact.value}
            </a>
          ) : (
            <span key={contact.label}>
              {contact.label}: {contact.value}
            </span>
          ),
        )}
      </div>
    </section>
  )
}

function LangToggle({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={onToggle}
      aria-label={lang === 'nl' ? 'Schakel naar Engels' : 'Switch to Dutch'}
    >
      {lang === 'nl' ? 'English' : 'Dutch'}
    </button>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('nl')
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `Ilyas Goeminne | ${lang === 'nl' ? '3D-portfolio' : '3D Portfolio'}`
  }, [lang])
  const { scrollY } = useScroll()
  // Fade the 3D scene as the works section enters the viewport.
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.41)']
  )
  const fogBlur = useTransform(worksProgress, [0, 1], ['blur(0px)', 'blur(10px)'])
  // Dim the 3D scene after the opening section for readable resume text.
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  // Fade the scroll cue as the page moves.
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // Fade the hero gradient after scrolling begins.
  const heroGradientOpacity = useTransform(scrollY, [0, 240], [1, 0])
  // Fade in the glass rail near the resume section.
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // Fade the hero frame after scrolling.
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      {/* Cover the page until the model has loaded. */}
      <LoadingScreen />

      {/* Fixed 3D background. */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0e16']} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Scroll dimming layer. */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

      {/* Dimming layer for the works section. */}
      <motion.div
        className="stage-fog"
        style={{ background: fogBg /* , backdropFilter: fogBlur, WebkitBackdropFilter: fogBlur */ }}
        aria-hidden="true"
      />

      {/* Glass rail that fades in near the resume section. */}
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      {/* Hero gradient remains disabled for this layout. */}
      {/* <motion.div
        className="hero-gradient"
        style={{ opacity: heroGradientOpacity }}
        aria-hidden="true"
      /> */}

      {/* Nederlands is standaard; Engels blijft beschikbaar via de taalwisselaar. */}
      <LangToggle lang={lang} onToggle={() => setLang((l) => (l === 'nl' ? 'en' : 'nl'))} />

      {/* 首屏装饰：发丝内框 + 四角定位标 + 角标元数据（随滚动淡出） */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
      </motion.div>

      {/* Full screen film grain overlay. */}
      <NoiseOverlay />

      {/* Scrollable content. */}
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
        <ContactSection lang={lang} />
        <footer className="site-footer" lang={lang}>
          {COPY[lang].footer}{' '}
          <a href="https://about.senbuzy.com" target="_blank" rel="noopener noreferrer">
            Sen Zheng
          </a>
        </footer>
      </main>
    </>
  )
}
