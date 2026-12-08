import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
import Nav from '../components/Nav'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const headlineContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
}
const headlineWord = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}
const Words = ({ text }) => text.split(' ').map((w, i) => (
  <motion.span key={i} variants={headlineWord} className="inline-block mr-[0.26em]">{w}</motion.span>
))

const features = [
  'Keyword research, built in',
  'A co-writer that knows your company',
  'On-page SEO checks as you write',
  'Import and manage your whole site',
  'Search & visitor stats beside your copy',
]

/* Abstract content-editor visual: a draft with keywords and live checks */
function EditorVisual() {
  const reduceMotion = useReducedMotion()
  const float = (delay, d = 5, dur = 6) =>
    reduceMotion ? {} : { animate: { y: [0, -d, 0] }, transition: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' } }

  const checks = ['Title tag', 'Headings', 'Readability', 'Internal links']

  return (
    <div className="relative w-full max-w-[420px] mx-auto" aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div {...float(0)}
          className="rounded-xl overflow-hidden border border-[rgba(0,193,255,0.18)] shadow-[0_12px_44px_rgba(0,14,33,0.6)]"
          style={{ background: 'linear-gradient(135deg, rgba(0,32,64,0.96) 0%, rgba(0,24,56,0.96) 100%)' }}
        >
          {/* Editor chrome */}
          <div className="flex items-center gap-2.5 px-4 py-2.5 border-b border-white/[0.07]">
            <span className="w-6 h-6 rounded-md bg-cyan/15 border border-cyan/25 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                <path d="M12 19l7-7 3 3-7 7-3-3z" stroke="#00C1FF" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" stroke="#00C1FF" strokeWidth="2" strokeLinejoin="round" opacity="0.6"/>
              </svg>
            </span>
            <div className="h-1.5 w-28 rounded bg-white/[0.14]" />
            <span className="ml-auto text-[8.5px] font-semibold uppercase tracking-[0.5px] px-1.5 py-0.5 rounded
              text-turmeric-bright bg-turmeric/10 border border-turmeric/25">Draft</span>
          </div>

          <div className="px-4 py-4">
            {/* Keyword chips */}
            <motion.div {...fade(0.7)} className="flex flex-wrap gap-1.5 mb-4">
              {['content editor', 'on-page SEO', 'keyword research'].map((k, i) => (
                <span key={k} className={`text-[9px] font-medium px-2 py-0.5 rounded border
                  ${i === 1 ? 'text-turmeric-bright bg-turmeric/10 border-turmeric/25' : 'text-cyan bg-cyan/10 border-cyan/25'}`}>
                  {k}
                </span>
              ))}
            </motion.div>

            {/* Draft lines */}
            <div className="flex flex-col gap-2 mb-4">
              <div className="h-2.5 w-3/4 rounded bg-white/[0.2]" />
              {[0.9, 1.0, 1.1].map((d, i) => (
                <motion.div key={i} {...fade(d)}
                  className={`h-1.5 rounded bg-white/[0.09] ${['w-full','w-11/12','w-4/5'][i]}`} />
              ))}
              <span className="inline-block w-0.5 h-3 bg-cyan/70 animate-pulse mt-0.5" />
            </div>

            {/* Checks panel */}
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <span className="text-[8.5px] font-semibold uppercase tracking-[0.5px] text-white/40 block mb-2">Page checks</span>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                {checks.map((c, i) => (
                  <motion.div key={c}
                    initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 rounded-full bg-cyan/15 border border-cyan/30 flex items-center justify-center flex-shrink-0">
                      <svg viewBox="0 0 16 16" fill="none" className="w-2 h-2">
                        <path d="M3.5 8.5l3 3L12.5 5" stroke="#00C1FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="text-[9.5px] text-white/60">{c}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating chips */}
      <motion.div {...fade(1.8)} className="absolute -left-3 top-[14%] z-20">
        <motion.div {...float(0.5, 4, 5)} className="px-2.5 py-1.5 rounded-lg bg-cyan/10 border border-cyan/25">
          <span className="text-[9px] font-semibold text-cyan">Keywords</span>
        </motion.div>
      </motion.div>
      <motion.div {...fade(1.95)} className="absolute -right-2 top-[52%] z-20">
        <motion.div {...float(1.5, 4, 5.5)} className="px-2.5 py-1.5 rounded-lg bg-turmeric/10 border border-turmeric/25">
          <span className="text-[9px] font-semibold text-turmeric-bright">Co-writer</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(0,193,255,0.07) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 20%, rgba(184,134,11,0.05) 0%, transparent 40%),
              radial-gradient(ellipse at 50% 0%, #002B5C 0%, #001838 55%, #000E21 100%)
            `,
          }}
        >
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(0,193,255,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,193,255,0.3) 1px, transparent 1px)`,
              backgroundSize: '64px 64px',
            }}
          />
          <div className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-8 pt-36 pb-24 w-full">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-16 items-center">
              <div>
                <motion.span {...fade(0.05)}
                  className="text-[11px] font-semibold uppercase tracking-[2px] text-cyan mb-6 block">
                  Products
                </motion.span>

                <motion.h1 variants={headlineContainer} initial="hidden" animate="visible"
                  className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.02em] mb-7">
                  <span className="block text-turmeric"><Words text="We build products," /></span>
                  <span className="block text-cyan"><Words text="not just recommendations." /></span>
                </motion.h1>

                <motion.p {...fade(0.5)} className="text-[17px] leading-relaxed text-white/65 max-w-[520px] mb-4">
                  The same team that helps clients create demand and grow revenue builds
                  its own software. Viewrite is the first product from Viavize.
                </motion.p>
                <motion.p {...fade(0.58)} className="text-[17px] leading-relaxed text-white/85 font-medium max-w-[520px] mb-9">
                  Tools built for the work we do every day.
                </motion.p>

                <motion.div {...fade(0.66)} className="flex flex-wrap gap-3">
                  <a href="#viewrite"
                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                      bg-cyan text-navy text-[15px] font-semibold
                      hover:bg-cyan-90 hover:-translate-y-0.5 active:translate-y-0
                      transition-all duration-200 shadow-[0_4px_24px_rgba(0,193,255,0.25)]">
                    See Viewrite
                    <svg className="w-4 h-4 transition-transform group-hover:translate-y-0.5" viewBox="0 0 16 16" fill="none">
                      <path d="M8 3v10m0 0l4-4m-4 4L4 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                  <a href="#contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                      bg-white/[0.06] border border-white/[0.15] text-white text-[15px] font-medium
                      hover:bg-white/[0.1] hover:border-white/[0.25] transition-all duration-200">
                    Talk to Viavize
                  </a>
                </motion.div>
              </div>

              <motion.div {...fade(0.4)} className="lg:pl-4">
                <EditorVisual />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Viewrite product */}
        <section id="viewrite" className="py-24 md:py-32 bg-cloud">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8">
            <motion.div {...fadeUp()} className="mb-12">
              <span className="text-[11px] font-semibold uppercase tracking-[2px] text-cyan-dark mb-3 block">
                Our Products
              </span>
              <h2 className="text-[clamp(28px,3.5vw,40px)] font-semibold text-navy leading-tight">
                One product, so far.
              </h2>
            </motion.div>

            {/* Viewrite card */}
            <motion.div {...fadeUp(0.05)}
              className="rounded-2xl overflow-hidden border border-[rgba(0,193,255,0.15)]
                shadow-[0_4px_24px_rgba(0,24,56,0.2)]"
              style={{ background: 'linear-gradient(135deg, #002040 0%, #001838 100%)' }}
            >
              <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center p-8 md:p-12">
                {/* Left: copy */}
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold
                      uppercase tracking-[1px] border text-cyan bg-cyan/[0.1] border-cyan/25">
                      SEO Content Editor
                    </span>
                    <span className="text-[11px] font-medium text-white/40">viewrite.ai</span>
                  </div>

                  <h3 className="text-[32px] md:text-[36px] font-semibold text-white leading-none mb-4">Viewrite</h3>

                  <p className="text-[17px] text-turmeric-bright font-medium leading-snug mb-4">
                    Research, writing, and checks on the same page.
                  </p>
                  <p className="text-[15px] text-white/60 leading-relaxed mb-6 max-w-[480px]">
                    SEO website content writing with keyword research, a co-writer that
                    knows your company, and page checks &mdash; all in one place, page by page.
                  </p>

                  <ul className="flex flex-col gap-2.5 mb-7">
                    {features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-[14px] text-white/80">
                        <span className="w-5 h-5 rounded-full bg-cyan/[0.12] border border-cyan/25 flex items-center justify-center flex-shrink-0">
                          <svg viewBox="0 0 16 16" fill="none" className="w-2.5 h-2.5">
                            <path d="M3.5 8.5l3 3L12.5 5" stroke="#00C1FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4">
                    <a href="https://viewrite.ai" target="_blank" rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                        bg-cyan text-navy text-[15px] font-semibold
                        hover:bg-cyan-90 hover:-translate-y-0.5 active:translate-y-0
                        transition-all duration-200 shadow-[0_4px_24px_rgba(0,193,255,0.25)]">
                      Visit Viewrite
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 16 16" fill="none">
                        <path d="M4 12L12 4m0 0H6m6 0v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                    <span className="text-[13px] text-white/45">Free 14-day trial &middot; no card</span>
                  </div>
                </div>

                {/* Right: visual */}
                <div className="lg:pl-2">
                  <EditorVisual />
                </div>
              </div>
            </motion.div>

            <motion.p {...fadeUp(0.1)} className="text-[14px] text-muted mt-8">
              More products are in the works. If you have a marketing problem worth
              building software for, <a href="#contact" className="text-cyan-dark font-medium hover:text-navy transition-colors">let&rsquo;s talk</a>.
            </motion.p>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
