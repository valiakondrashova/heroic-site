import { Link } from './nav.jsx'

const LABEL = 'Our services'

const services = [
  {
    slug: 'pre-production',
    title: 'Pre-production',
    image: '/assets/rect15049.jpg',
    tags: [
      'Scriptwriting',
      'Storyboarding',
      'Animatics',
      'Moodboarding',
      'Concept art',
      'Color scripts',
      'Beauty shot production',
    ],
  },
  {
    slug: 'in-game-cutscenes',
    title: 'In-game cutscenes',
    image: '/assets/rect15051.jpg',
    tags: ['Real-time cutscenes', 'In-engine integration', 'Motion capture and animation cleanup'],
  },
  {
    slug: 'gameplay-trailers',
    title: 'Gameplay trailers',
    image: '/assets/rect15056.jpg',
    tags: [
      'Capture team',
      'Sound design',
      'Visual effects animation',
      'Title card creation',
      'Motion design',
      'Editing',
    ],
  },
  {
    slug: 'trailers-cinematics',
    title: 'Trailers & cinematics',
    image: '/assets/rect15048.jpg',
    tags: [
      'Asset creation',
      'Environment setup',
      'Visual effects animation',
      'Motion capture',
      'Compositing',
      'Post-production editing',
      'Sound design',
      'Rigging and keyframe animation',
    ],
  },
  {
    slug: 'user-acquisition-videos',
    title: 'User acquisition videos',
    image: '/assets/rect15052.jpg',
    tags: [
      '2D motion graphics creation and animation',
      'Localization',
      'In-game asset adaptation for trailers (2D/3D/animation/VFX)',
      'Gameplay capture',
      'Fake gameplay creation',
      'Resizing',
    ],
  },
  {
    slug: 'ai-workflows',
    title: 'AI Workflows',
    image: '/assets/rect15053.jpg',
    tags: [
      'AI-assisted script development',
      'Storyboarding',
      'Animatics',
      'Creative exploration',
      'Rapid concept iteration',
      'Streamlined pre-production',
    ],
  },
]

function ArrowMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 12V13H13V12V11H3V12ZM22 12L12 6.2265V17.7735L22 12Z" fill="currentColor" />
    </svg>
  )
}

function ServiceFilmRow({ svc }) {
  return (
    <Link className="svo-row svo-row--film" href={`/services/${svc.slug}`}>
      <p className="svo-title">
        {svc.slug === 'user-acquisition-videos' ? (
          <>
            User acquisition
            <br />
            videos
          </>
        ) : (
          svc.title
        )}
      </p>
      <div className="svo-side">
        <p className="svo-flow">
          {svc.tags.map((tag, index) => (
            <span key={tag}>
              {index > 0 && <i aria-hidden="true" />}
              {tag}
            </span>
          ))}
        </p>
        <span className="svo-more">
          <img src="/assets/learn-more-figma.svg" alt="" />
          Learn more
        </span>
        <span className="touch-cta">
          Learn more
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

export function ServicesFilm() {
  return (
    <section className="section svv">
      <div className="svv-inner">
        <p className="section-label">Our services</p>
        <div className="svo-list">
          {services.map((svc) => (
            <ServiceFilmRow key={svc.slug} svc={svc} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServicesVariantOne({ excludeSlug, label = LABEL, titlesOnly = false }) {
  const items = excludeSlug ? services.filter((svc) => svc.slug !== excludeSlug) : services
  const index = Boolean(excludeSlug)

  if (index) {
    return (
      <section className="section svv svv--index">
        <div className="svv-inner">
          {label ? <p className="section-label">{label}</p> : null}

          {titlesOnly ? (
            <div className="svv-links">
              {items.map((svc) => (
                <Link key={svc.slug} className="svv-link" href={`/services/${svc.slug}`}>
                  {svc.title}
                  <ArrowMark />
                </Link>
              ))}
            </div>
          ) : (
          <div className="svv-index-list">
            {items.map((svc) => (
              <Link
                key={svc.slug}
                className="svv-index-row"
                href={`/services/${svc.slug}`}
              >
                <span className="svv-index-title">{svc.title}</span>
                <span className="svv-index-meta">{svc.tags.join(' · ')}</span>
                <ArrowMark />
              </Link>
            ))}
          </div>
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="section svv">
      <div className="svv-inner">
        <p className="section-label">{label}</p>

        <div className="svv1-list">
          {items.map((svc) => (
            <Link
              key={svc.slug}
              className="svv1-row"
              href={`/services/${svc.slug}`}
            >
              <div className="svv1-main">
                <p className="svv1-title">{svc.title}</p>
                <span className="svv1-cta">
                  View service
                  <ArrowMark />
                </span>
              </div>
              <ul className="svv1-tags">
                {svc.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
