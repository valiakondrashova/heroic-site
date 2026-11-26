import { useCallback, useEffect, useState } from 'react'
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

function ProjectCard({ project, onOpen }) {
  const [spot, setSpot] = useState(null)

  return (
    <a
      className="project-row"
      href="#projects"
      onMouseMove={(e) => setSpot({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setSpot(null)}
      onClick={(e) => {
        e.preventDefault()
        onOpen(project)
      }}
    >
      <div className="project-row-copy">
        <p className="project-caption-title">{project.title}</p>
        <div className="project-row-foot">
          <p className="project-caption-sub">{project.subtitle}</p>
          <span className="touch-cta">
            Learn more
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
        </div>
      </div>
      <ProjectMedia
        className="project-thumb project-thumb--feature"
        image={project.image}
        video={project.video}
        title={project.title}
      >
        <div className="project-controls">
          <img src="/assets/control-volume.svg" alt="" />
        </div>
      </ProjectMedia>
      {spot && (
        <span className="project-cursor" style={{ left: spot.x, top: spot.y }}>
          <img src="/assets/learn-more-figma.svg" alt="" />
          Learn more
        </span>
      )}
    </a>
  )
}

const nwayParts = [
  ['46.92%', '27.2%', '42.13%', '45.94%'],
  ['41.24%', '57.29%', '41.44%', '27.47%'],
  ['41.27%', '56.11%', '41.44%', '38.64%'],
  ['41.28%', '56.11%', '41.44%', '38.64%'],
  ['42.11%', '56.75%', '42.07%', '39.12%'],
  ['42.21%', '56.8%', '42.1%', '38.36%'],
  ['42.21%', '56.8%', '42.1%', '38.36%'],
  ['41.26%', '68.35%', '53.34%', '27.13%'],
  ['45.87%', '68.21%', '41.48%', '26.55%'],
  ['41.94%', '68%', '42.42%', '27.17%'],
  ['41.28%', '60.52%', '49.43%', '30.79%'],
  ['41.94%', '60.83%', '49.48%', '31.14%'],
  ['41.94%', '60.83%', '49.48%', '31.14%'],
  ['49.28%', '60.52%', '41.44%', '30.79%'],
  ['49.32%', '60.87%', '42.11%', '31.1%'],
  ['49.32%', '60.87%', '42.11%', '31.1%'],
  ['40.95%', '60.56%', '49.44%', '39.44%'],
  ['40.95%', '55.86%', '41.16%', '39.47%'],
  ['49.28%', '69.2%', '41.11%', '30.79%'],
  ['49.28%', '60.46%', '41.16%', '30.79%'],
  ['41%', '60.53%', '49.44%', '30.73%'],
  ['46.72%', '69.23%', '42.36%', '27.04%'],
  ['41.9%', '68.83%', '53.13%', '27.48%'],
  ['41.06%', '69.21%', '41.09%', '26.09%'],
  ['41.27%', '68.89%', '41.53%', '26.41%'],
  ['38.98%', '55.24%', '39.14%', '25.51%'],
  ['39.11%', '59.14%', '49.66%', '29.21%'],
  ['41.28%', '56.11%', '41.44%', '39.17%'],
  ['55.23%', '25.79%', '44.42%', '73.64%'],
]

function NwayMark() {
  return (
    <span className="nway-mark" aria-hidden="true">
      {nwayParts.map(([top, right, bottom, left], index) => (
        <span key={index} style={{ top, right, bottom, left }}>
          <img src={`/assets/nway/p${index + 1}.svg`} alt="" />
        </span>
      ))}
    </span>
  )
}

function ClientLogos() {
  const [open, setOpen] = useState(false)

  return (
    <div className={`clients${open ? ' is-open' : ''}`}>
      <ClientRow1 />
      <ClientRow2 />
      <button type="button" className="clients-more" onClick={() => setOpen((value) => !value)}>
        {open ? 'Show less' : 'See more'}
      </button>
    </div>
  )
}

function ClientRow1() {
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
  ]
  return (
    <div className="clients-row">
      {cells.map((cell, i) => (
        <div className="client-cell" key={i}>
          {cell.bg && <img className="cell-bg" src={`/assets/${cell.bg}`} alt="" />}
          {cell.nway && <NwayMark />}
          {cell.logo && (
            <img className={`client-logo ${cell.cls}`} src={`/assets/${cell.logo}`} alt="" />
          )}
        </div>
      ))}
    </div>
  )
}

function ClientRow2() {
  const cells = [
    { bg: 'frame884.svg' },
    { logo: 'g30.svg', cls: 'client-logo--nacon' },
    { bg: 'frame877.svg' },
    { logo: 'rovio.svg', cls: 'client-logo--rovio' },
    { logo: 'group.svg', cls: 'client-logo--scopely' },
    { bg: 'frame878.svg' },
    { nway: true },
    { logo: 'image3442171.png', cls: 'client-logo--image' },
    { logo: 'layer4.svg', cls: 'client-logo--gala' },
  ]
  return (
    <div className="clients-row">
      {cells.map((cell, i) => (
        <div className="client-cell" key={i}>
          {cell.bg && <img className="cell-bg" src={`/assets/${cell.bg}`} alt="" />}
          {cell.nway && <NwayMark />}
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
  const moreImage = projects.find((project) => project.id !== caseProject?.id)?.image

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
          {['hellsinger', 'drone', 'robocop', 'hotel'].map((id) => (
            <ProjectCard key={id} project={projects.find((item) => item.id === id)} onOpen={setCaseProject} />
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
    <SiteFooter variant="brand" cta />
    </>
  )
}
