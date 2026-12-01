import { useEffect, useState } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react"
import { portfolio } from "@/data/portfolio"

const projectTones = [
  "from-red-400/90 via-red-700/75 to-slate-950",
  "from-amber-300/90 via-orange-500/70 to-slate-950",
  "from-fuchsia-400/80 via-violet-600/70 to-slate-950",
]

function Portfolio2026() {
  const [activeProject, setActiveProject] = useState(0)
  const [introVisible, setIntroVisible] = useState(true)
  const project = portfolio.projects[activeProject]

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const root = document.documentElement
    const revealTargets = document.querySelectorAll<HTMLElement>(".portfolio-reveal")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )

    revealTargets.forEach((target) => observer.observe(target))

    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`)
      root.style.setProperty("--pointer-y", `${event.clientY}px`)
    }
    const onScroll = () => root.style.setProperty("--portfolio-scroll", `${window.scrollY}px`)
    const introTimer = window.setTimeout(() => setIntroVisible(false), reducedMotion ? 50 : 1250)

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    return () => {
      observer.disconnect()
      window.clearTimeout(introTimer)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <div className="portfolio-shell min-h-screen overflow-hidden bg-[#090505] text-white selection:bg-red-500 selection:text-white">
      <div className={`portfolio-intro ${introVisible ? "is-active" : ""}`} aria-hidden="true">
        <div className="portfolio-intro-mark">KF</div>
        <div className="portfolio-intro-line" />
        <span>Portfolio / 2026</span>
      </div>
      <div className="fixed inset-0 pointer-events-none portfolio-grid opacity-45" />
      <div className="portfolio-pointer-glow fixed h-[55vw] w-[55vw] rounded-full bg-red-600/25 blur-[140px] pointer-events-none" />

      <aside className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col border border-white/12 bg-black/30 backdrop-blur-xl xl:flex">
        <a aria-label="GitHub" href="https://github.com/ecstazane" target="_blank" rel="noreferrer" className="grid h-12 w-12 place-items-center border-b border-white/12 text-white/55 transition hover:bg-red-500 hover:text-white"><Github className="h-4 w-4" /></a>
        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kirk-zanefernando-6613b6387/" target="_blank" rel="noreferrer" className="grid h-12 w-12 place-items-center border-b border-white/12 text-white/55 transition hover:bg-red-500 hover:text-white"><Linkedin className="h-4 w-4" /></a>
        <a aria-label="Email" href={`mailto:${portfolio.email}`} className="grid h-12 w-12 place-items-center text-white/55 transition hover:bg-red-500 hover:text-white"><Mail className="h-4 w-4" /></a>
      </aside>

      <header className="portfolio-nav fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between border border-white/12 bg-black/35 px-4 py-3 backdrop-blur-xl sm:px-6">
          <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid h-9 w-9 place-items-center bg-red-500 font-black text-white transition-transform group-hover:rotate-45">K</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.24em] sm:block">Kirk Fernando</span>
          </a>
          <nav className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.18em] sm:gap-8">
            <a className="transition hover:text-red-400" href="#work">Work</a>
            <a className="transition hover:text-red-400" href="#experience">Experience</a>
            <a className="transition hover:text-red-400" href="#about">About</a>
          </nav>
          <a href={`mailto:${portfolio.email}`} className="hidden items-center gap-2 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-red-500 hover:text-white md:flex">
            Contact <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section className="portfolio-hero mx-auto flex min-h-screen max-w-[1500px] flex-col justify-end px-5 pb-10 pt-32 sm:px-10 sm:pb-14">
          <div className="mb-auto flex items-start justify-between pt-12 text-xs uppercase tracking-[0.2em] text-white/55">
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {portfolio.location}</span>
            <span className="hidden sm:block">Portfolio / 2026</span>
          </div>

          <div className="max-w-6xl">
            <p className="mb-6 flex items-center gap-3 text-sm font-medium text-red-400">
              <span className="h-px w-12 bg-red-500" /> Web developer & database administrator
            </p>
            <h1 className="portfolio-display portfolio-hero-title text-[clamp(4.4rem,13vw,12rem)] font-semibold leading-[0.75] tracking-[-0.075em]">
              KIRK ZANE
              <span className="block font-light italic text-white/45">FERNANDO.</span>
            </h1>
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/15 pt-7 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-white/65 sm:text-xl">{portfolio.tagline}</p>
            <div className="text-sm leading-relaxed text-white/50">
              <p className="text-white">Currently at Accenture</p>
              <p>Database Administrator / Sep 2026 - Present</p>
            </div>
            <a href="#work" className="group grid h-16 w-16 place-items-center rounded-full border border-white/30 transition hover:border-red-500 hover:bg-red-500 hover:text-white">
              <ArrowDownRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
          </div>
        </section>

        <div className="border-y border-white/10 bg-red-500 py-3 text-white">
          <div className="portfolio-marquee flex min-w-max gap-10 text-sm font-black uppercase tracking-[0.22em]">
            {["JavaScript", "MongoDB", "REST APIs", "JWT Authentication", "Database Administration", "Responsive Design", "Git", "JavaScript", "MongoDB", "REST APIs"].map((item, index) => (
              <span key={`${item}-${index}`}>{item} <span className="ml-10">✦</span></span>
            ))}
          </div>
        </div>

        <section id="work" className="portfolio-reveal mx-auto max-w-[1500px] px-5 py-28 sm:px-10 sm:py-36">
          <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/15 pb-7 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-400">01 / Selected work</p>
              <h2 className="portfolio-display text-5xl font-medium tracking-[-0.05em] sm:text-7xl">Projects that ship.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/50">Web applications shaped by real requirements, secure data flows, and responsive interfaces.</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="divide-y divide-white/12 border-y border-white/12">
              {portfolio.projects.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setActiveProject(index)}
                  className={`group flex w-full items-center justify-between gap-5 py-7 text-left transition ${index === activeProject ? "text-white" : "text-white/35 hover:text-white/70"}`}
                >
                  <span className="flex items-center gap-5">
                    <span className="text-xs font-mono">0{index + 1}</span>
                    <span className="text-xl font-medium sm:text-2xl">{item.title}</span>
                  </span>
                  <ArrowUpRight className={`h-5 w-5 transition ${index === activeProject ? "text-red-400" : "opacity-0 group-hover:opacity-100"}`} />
                </button>
              ))}
            </div>

            <article key={project.id} className="portfolio-project-card group relative min-h-[560px] overflow-hidden border border-white/12 bg-[#0a0f14] p-5 sm:p-8">
              <div className={`absolute inset-0 bg-gradient-to-br ${projectTones[activeProject % projectTones.length]} opacity-80 transition-all duration-700`} />
              <div className="absolute inset-0 portfolio-grid opacity-30" />
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/20" />
              <div className="absolute -right-4 top-16 h-44 w-44 rounded-full border border-white/20" />
              <div className="relative flex h-full min-h-[500px] flex-col justify-between">
                <div className="flex items-start justify-between text-xs font-bold uppercase tracking-[0.2em]">
                  <span>{project.category}</span>
                  <span>0{activeProject + 1} / 0{portfolio.projects.length}</span>
                </div>
                <div>
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tags.slice(0, 5).map((tag) => <span key={tag} className="border border-white/30 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.14em] backdrop-blur">{tag}</span>)}
                  </div>
                  <h3 className="portfolio-display max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-6xl">{project.title}</h3>
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75">{project.summary}</p>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-black uppercase tracking-[0.15em] text-black transition hover:bg-red-500 hover:text-white">
                      View project <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="experience" className="portfolio-reveal border-y border-white/10 bg-white text-black">
          <div className="mx-auto max-w-[1500px] px-5 py-28 sm:px-10 sm:py-36">
            <div className="mb-16 grid gap-8 md:grid-cols-2">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-600">02 / Experience</p>
                <h2 className="portfolio-display text-5xl font-medium tracking-[-0.05em] sm:text-7xl">Built in the real world.</h2>
              </div>
              <p className="self-end text-lg leading-relaxed text-black/55">From responsive clinic interfaces to secure MongoDB applications and production database operations.</p>
            </div>

            <div className="border-t border-black/20">
              {portfolio.experience.map((item, index) => (
                <article key={item.company} className="grid gap-5 border-b border-black/20 py-9 transition hover:bg-black/[0.035] md:grid-cols-[90px_1fr_0.8fr_1.5fr] md:gap-8">
                  <span className="font-mono text-xs text-black/45">0{index + 1}</span>
                  <div><h3 className="text-2xl font-semibold">{item.role}</h3><p className="mt-1 text-sm text-black/55">{item.company}</p></div>
                  <div className="text-sm"><p>{item.period}</p><p className="text-black/45">{item.location}</p></div>
                  <ul className="space-y-2 text-sm leading-relaxed text-black/60">{item.highlights.map((highlight) => <li key={highlight}>— {highlight}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="portfolio-reveal mx-auto max-w-[1500px] px-5 py-28 sm:px-10 sm:py-36">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-red-400">03 / Profile</p>
              <h2 className="portfolio-display text-5xl font-medium tracking-[-0.05em] sm:text-7xl">Code.<br /><span className="italic text-white/35">Data.</span><br />People.</h2>
            </div>
            <div>
              <p className="max-w-3xl text-2xl leading-snug text-white/80 sm:text-4xl">{portfolio.about}</p>
              <div className="mt-14 grid gap-4 sm:grid-cols-2">
                <div className="border border-white/12 bg-white/[0.035] p-6">
                  <Code2 className="mb-8 h-7 w-7 text-red-400" />
                  <h3 className="text-lg font-semibold">Web development</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">JavaScript, HTML5, CSS3, responsive design, REST APIs and frontend delivery.</p>
                </div>
                <div className="border border-white/12 bg-white/[0.035] p-6">
                  <Database className="mb-8 h-7 w-7 text-red-400" />
                  <h3 className="text-lg font-semibold">Data systems</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">MongoDB, data modeling, query optimization, administration, backup and recovery.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/12 bg-red-500 text-white">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-10 sm:py-32">
            <p className="mb-6 text-xs font-black uppercase tracking-[0.25em]">04 / Let’s connect</p>
            <a href={`mailto:${portfolio.email}`} className="group flex items-end justify-between gap-8 border-b-2 border-white pb-5">
              <span className="portfolio-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-none tracking-[-0.06em]">Have an idea?</span>
              <ArrowUpRight className="h-12 w-12 shrink-0 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2 sm:h-20 sm:w-20" />
            </a>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 text-sm font-semibold">
              <a href={`mailto:${portfolio.email}`} className="flex items-center gap-2"><Mail className="h-4 w-4" /> {portfolio.email}</a>
              <div className="flex items-center gap-5">
                <a aria-label="GitHub" href="https://github.com/ecstazane" target="_blank" rel="noreferrer"><Github /></a>
                <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kirk-zanefernando-6613b6387/" target="_blank" rel="noreferrer"><Linkedin /></a>
                <a href={`${import.meta.env.BASE_URL}kirk-zane-fernando-resume.pdf`} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white px-4 py-2 uppercase tracking-[0.12em]"><Download className="h-4 w-4" /> Resume</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Portfolio2026
