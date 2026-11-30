import { useCallback, useEffect, useRef, useState } from 'react'
import { reelSrc } from './Reel.jsx'
import Menu from './Menu.jsx'
import { useRoute } from './nav.jsx'
import { SiteHeader, SiteFooter } from './SiteChrome.jsx'
import { SynergyVariantOne } from './SynergyVariants.jsx'
import { ServicesFilm } from './ServicesVariants.jsx'
import CookiesPage from './CookiesPage.jsx'
import PrivacyPage from './PrivacyPage.jsx'
import CareersPage from './CareersPage.jsx'
import VacancyPage from './VacancyPage.jsx'
import CaseStudy from './CaseStudy.jsx'
import ContactPage from './ContactPage.jsx'
import ServicePage from './ServicePage.jsx'
import NotFound from './NotFound.jsx'
import { BootScreen, CookieBanner } from './Overlays.jsx'
import { servicePages } from './services.js'
import { projects } from './projects.js'
import { ProjectMedia } from './ProjectMedia.jsx'
import { CaseInfoVariantOne } from './CaseStudyVariants.jsx'

function ToggleIcon() {
  return (
    <span className="project-toggle" aria-hidden="true">
      <img src="/assets/project-toggle.svg" alt="" width="32" height="32" />
    </span>
  )
}

function LearnCursor() {
  const cursor = useRef(null)

  useEffect(() => {
    const node = cursor.current
    if (!node) return undefined
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const move = (event) => {
      const hit = event.target.closest?.('.project-row, .svo-row--film, .synv1-row')
      if (!hit || !fine.matches) {
        node.classList.remove('is-on')
        return
      }
      node.classList.add('is-on')
      node.style.left = `${event.clientX}px`
      node.style.top = `${event.clientY}px`
    }
    const hide = () => node.classList.remove('is-on')
    window.addEventListener('pointermove', move, { passive: true })
    fine.addEventListener('change', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      fine.removeEventListener('change', hide)
    }
  }, [])

  return (
    <span ref={cursor} className="project-cursor" aria-hidden="true">
      <img src="/assets/learn-more-figma.svg" alt="" />
      Learn more
    </span>
  )
}

function ProjectCard({ project, expanded, onToggle, onOpen }) {
  const story = project.story

  return (
    <article className={`project-row${expanded ? ' is-open' : ''}`}>
      <ProjectMedia
        className="project-thumb project-thumb--feature"
        image={project.image}
        video={project.video}
        title={project.title}
      >
        <div className="project-controls">
          <img src="/assets/mute-figma.svg" alt="" />
        </div>
      </ProjectMedia>
      <button type="button" className="project-row-copy" aria-expanded={expanded} onClick={onToggle}>
        <span className="project-row-meta">
          <span className="project-caption-title">{project.title}</span>
          <span className="project-caption-sub">{project.subtitle}</span>
        </span>
        {story ? <ToggleIcon /> : null}
      </button>
      {story && expanded ? (
        <div className="project-story">
          <CaseInfoVariantOne inline project={project} onStory={() => onOpen(project)} />
        </div>
      ) : null}
    </article>
  )
}

function ClientLogos() {
  const cells = [
    { bg: 'frame875.svg' },
    { logo: 'layer1.svg', cls: 'client-logo--gram' },
    { logo: 'layer2.svg', cls: 'client-logo--sony' },
    { logo: 'mediatonic.svg', cls: 'client-logo--mediatonic' },
    { logo: 'layer3.svg', cls: 'client-logo--foxnext' },
    { bg: 'frame880.svg' },
    { logo: 'logo-playground.png', cls: 'client-logo--playground' },
    { logo: 'zynga.svg', cls: 'client-logo--zynga' },
    { bg: 'frame883.svg' },
    { bg: 'frame884.svg' },
    { logo: 'g30.svg', cls: 'client-logo--nacon' },
    { bg: 'frame877.svg' },
    { logo: 'rovio.svg', cls: 'client-logo--rovio' },
    { logo: 'group.svg', cls: 'client-logo--scopely' },
    { bg: 'frame878.svg' },
    { bg: 'nway-cell.png' },
    { logo: 'image3442171.png', cls: 'client-logo--image' },
    { logo: 'layer4.svg', cls: 'client-logo--gala' },
  ]

  return (
    <div className="clients">
      {cells.map((cell, i) => (
        <div className="client-cell" key={i}>
          {cell.bg && <img className="cell-bg" src={`/assets/${cell.bg}`} alt="" />}
          {cell.logo && (
            <img className={`client-logo ${cell.cls}`} src={`/assets/${cell.logo}`} alt="" />
          )}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const path = useRoute()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [path])

  const serviceSlug = path.startsWith('/services/') ? path.slice('/services/'.length) : ''
  const knownService = servicePages.some((service) => service.slug === serviceSlug)

  let page = <HomePage />
  if (path === '/cookies') page = <CookiesPage onMenu={() => setMenuOpen(true)} />
  else if (path === '/privacy') page = <PrivacyPage onMenu={() => setMenuOpen(true)} />
  else if (path === '/contact') page = <ContactPage onMenu={() => setMenuOpen(true)} />
  else if (path === '/loading' || path === '/cookie-banner') page = <HomePage />
  else if (serviceSlug && knownService) {
    page = <ServicePage slug={serviceSlug} onMenu={() => setMenuOpen(true)} />
  } else if (path === '/careers/documentation-support-specialist') {
    page = <VacancyPage onMenu={() => setMenuOpen(true)} />
  } else if (path === '/careers') page = <CareersPage onMenu={() => setMenuOpen(true)} />
  else if (path !== '/') page = <NotFound />

  return (
    <>
      <BootScreen hold={path === '/loading'} />
      <SiteHeader menuOpen={menuOpen} onMenu={() => setMenuOpen((open) => !open)} />
      <Menu open={menuOpen} onClose={closeMenu} />
      {page}
      <CookieBanner force={path === '/cookie-banner'} />
    </>
  )
}

function HeroScreen() {
  return (
    <div className="hero-screen">
      <div className="hero-bg">
        <iframe
          src={reelSrc()}
          title="Heroic showreel"
          tabIndex={-1}
          allow="autoplay; fullscreen; picture-in-picture"
        />
      </div>
    </div>
  )
}

function HomePage() {
  const [caseProject, setCaseProject] = useState(null)
  const [openId, setOpenId] = useState('hellsinger')
  const moreImage = projects.find((project) => project.id !== caseProject?.id)?.image
  const featured = ['hellsinger', 'drone', 'robocop', 'hotel']

  return (
    <>
    <section className="hero">
      <HeroScreen />
    </section>
    <div className="page">
        <div className="hero-intro">
          <p>We bring stories to life on screen. Heroic is the global video production studio of Room 8 Group, creating standout trailers, cinematics, cutscenes, and marketing videos for games and beyond.</p>
        </div>

      <section className="section projects" id="projects">
        <div className="section-inner">
          <p className="section-label">our latest projects &amp; clients</p>
        </div>
        <div className="projects-list">
          {featured.map((id) => (
            <ProjectCard
              key={id}
              project={projects.find((item) => item.id === id)}
              expanded={openId === id}
              onToggle={() => setOpenId((current) => (current === id ? null : id))}
              onOpen={setCaseProject}
            />
          ))}
        </div>
        <ClientLogos />
      </section>

      <div id="services" className="services-board">
        <ServicesFilm />
      </div>

      <SynergyVariantOne />
      <CaseStudy
        open={Boolean(caseProject)}
        project={caseProject}
        moreImage={moreImage}
        onClose={() => setCaseProject(null)}
      />
    </div>
    <SiteFooter />
    <LearnCursor />
    </>
  )
}
