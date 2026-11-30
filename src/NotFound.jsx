import { Link } from './nav.jsx'
import { projects } from './projects.js'
import { ProjectMedia } from './ProjectMedia.jsx'

function ArrowRight() {
  return (
    <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
      <path d="M0 6h12M9 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export default function NotFound() {
  return (
    <div className="page page--inner page--404">
      <section className="nf">
        <p className="section-label">404. Plot twist!</p>
        <h1>We&apos;ve searched the cutting room floor. No sign of this page.</h1>
        <Link className="footer-touch nf-home" href="/">
          Roll back to home
          <ArrowRight />
        </Link>
      </section>
      <div className="nf-strip" aria-hidden="true">
        {projects.slice(0, 4).map((project, i) => (
          <ProjectMedia
            key={project.id}
            className={`nf-tile ${['is-short', 'is-tall', 'is-short', 'is-mid'][i]}`}
            image={project.image}
            video={project.video}
            title={project.title}
          />
        ))}
      </div>
    </div>
  )
}
