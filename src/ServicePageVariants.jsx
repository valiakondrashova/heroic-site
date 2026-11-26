import { whyChooseUs } from './services.js'
import { ProjectMedia } from './ProjectMedia.jsx'

function PlayReel({ clip, onOpen }) {
  return (
    <button
      type="button"
      className="svc-reel svc-reel--half"
      aria-label="Play video"
      onClick={() => onOpen(clip)}
    >
      {clip.story ? (
        <span className={`story-cover story-cover--${clip.story}`}>
          <img className="story-cover-bg" src="/assets/story-bg.png" alt="" />
          <span className="story-cover-board">
            <img src={clip.image} alt="" />
          </span>
        </span>
      ) : (
        <ProjectMedia
          className="svc-reel-media"
          image={clip.image}
          video={clip.video}
          title={clip.title}
        />
      )}
      <span className="svc-play" aria-hidden>
        <span className="glyph" style={{ '--glyph': "url('/assets/service-play.svg')" }} />
      </span>
    </button>
  )
}

const RISING_ARROW = new Set(['pre-production', 'in-game-cutscenes', 'gameplay-trailers'])

export function ServiceWorkSelected({ service, onOpen }) {
  const stills = service.clips.slice(0, 2)
  const rise = RISING_ARROW.has(service.slug)

  return (
    <section className={`svc-work svc-fig${rise ? ' svc-fig--rise' : ''}`}>
      <div className="svc-know">
        <div className="svc-know-col">
          <p className="svc-kicker">What we do</p>
          <h2 className="svc-fig-title">
            {service.workTitle ? (
              service.workTitle
            ) : (
              <>
                From first concept
                <img src="/assets/svc-idea-arrow.svg" alt="" />
                to final frame
              </>
            )}
          </h2>
          <p className="svc-flow">
            {service.process.map((item, index) => (
              <span key={item}>
                {index > 0 && <i aria-hidden="true" />}
                {item}
              </span>
            ))}
          </p>
        </div>
        <div className="svc-know-col">
          <p className="svc-kicker">Our expertise</p>
          <ul className="vcv1-list">
            {service.expertise.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="svc-stills">
        {stills.map((clip) => (
          <PlayReel key={clip.id} clip={clip} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}

function ToolBox({ w, h, dx = 0, dy = 0, children }) {
  return (
    <span
      className="tool-box"
      style={{
        width: w,
        height: h,
        left: (50 - w) / 2 + dx,
        top: (50 - h) / 2 + dy,
      }}
    >
      {children}
    </span>
  )
}

function Layer({ src, top = 0, right = 0, bottom = 0, left = 0 }) {
  return (
    <span style={{ top, right, bottom, left }}>
      <img src={src} alt="" />
    </span>
  )
}

export function ToolsWeUse() {
  return (
    <section className="svc-tools">
      <p className="section-label">Tools we use</p>
      <ul>
        <li aria-label="V-Ray">
          <ToolBox w={39.97} h={40} dx={0.35} dy={0.04}>
            <Layer src="/assets/tools/vray.svg" />
          </ToolBox>
        </li>
        <li aria-label="Arnold">
          <ToolBox w={39.661} h={41.678} dx={-0.23}>
            <Layer src="/assets/tools/arnold.svg" />
            <Layer src="/assets/tools/arnold-a.svg" top="15.49%" right="23.3%" bottom="7.75%" left="32.34%" />
          </ToolBox>
        </li>
        <li aria-label="Unreal Engine">
          <ToolBox w={43.055} h={43.055} dx={0.04} dy={0.04}>
            <Layer src="/assets/tools/unreal.svg" />
          </ToolBox>
        </li>
        <li aria-label="3ds Max">
          <ToolBox w={39.692} h={41.71} dx={-0.19} dy={0.04}>
            <Layer src="/assets/tools/max.svg" />
            <Layer src="/assets/tools/max-1.svg" top="14.86%" right="30.28%" bottom="44.42%" left="37.75%" />
            <Layer src="/assets/tools/max-2.svg" top="77.2%" right="52.65%" bottom="8.03%" left="31.19%" />
            <Layer src="/assets/tools/max-3.svg" top="77.22%" right="36.23%" bottom="8.04%" left="49.36%" />
            <Layer src="/assets/tools/max-4.svg" top="77.22%" right="20.36%" bottom="8.03%" left="64.86%" />
            <Layer src="/assets/tools/max-5.svg" top="0" right="7.37%" bottom="29.69%" left="16.13%" />
            <Layer src="/assets/tools/max-6.svg" top="0.07%" right="83.86%" bottom="20.49%" left="-0.02%" />
            <Layer src="/assets/tools/max-7.svg" top="15.6%" right="0" bottom="0.04%" left="8.78%" />
            <Layer src="/assets/tools/max-8.svg" top="79.67%" right="41.94%" bottom="13.96%" left="54.85%" />
          </ToolBox>
        </li>
        <li aria-label="Redshift">
          <ToolBox w={45.785} h={45.785} dx={0.05} dy={0.05}>
            <Layer src="/assets/tools/redshift.png" />
          </ToolBox>
        </li>
        <li aria-label="Octane">
          <ToolBox w={32.05} h={36.628} dx={-0.05} dy={0.14}>
            <Layer src="/assets/tools/octane.svg" />
          </ToolBox>
        </li>
        <li aria-label="Maya">
          <ToolBox w={39.692} h={41.71} dx={-0.19} dy={0.04}>
            <Layer src="/assets/tools/maya.svg" />
            <Layer src="/assets/tools/maya-m.svg" top="77.24%" right="25.7%" bottom="8%" left="34.48%" />
            <Layer src="/assets/tools/maya-a.svg" top="15.73%" right="24.27%" bottom="45.31%" left="33.08%" />
          </ToolBox>
        </li>
        <li aria-label="Motion">
          <ToolBox w={50} h={50}>
            <Layer src="/assets/tools/motion.svg" />
          </ToolBox>
        </li>
        <li aria-label="Houdini">
          <ToolBox w={50} h={40.28} dx={-0.36} dy={0.18}>
            <Layer src="/assets/tools/houdini.svg" />
          </ToolBox>
        </li>
        <li aria-label="DaVinci Resolve">
          <ToolBox w={47.092} h={47.092} dx={0.04} dy={0.04}>
            <Layer src="/assets/tools/resolve.svg" top="6.42%" right="5.88%" bottom="4.63%" left="5.17%" />
            <Layer src="/assets/tools/resolve-a.svg" top="20.72%" right="39.69%" bottom="50.69%" left="38.07%" />
            <Layer src="/assets/tools/resolve-b.svg" top="50.9%" right="22.22%" bottom="26.86%" left="52.36%" />
            <Layer src="/assets/tools/resolve-c.svg" top="50.9%" right="53.99%" bottom="26.86%" left="20.6%" />
          </ToolBox>
        </li>
        <li aria-label="Nuke">
          <ToolBox w={36.817} h={36.817} dy={-0.2}>
            <Layer src="/assets/tools/nuke.png" />
          </ToolBox>
        </li>
        <li aria-label="World Creator">
          <ToolBox w={40.364} h={40.364} dx={0.04} dy={0.04}>
            <Layer src="/assets/tools/world.png" />
          </ToolBox>
        </li>
      </ul>
    </section>
  )
}

export function WhyChooseUs() {
  const cards = whyChooseUs.slice(0, 4)
  const room = whyChooseUs[4]

  return (
    <section className="svc-why svc-why--fig">
      <p className="svc-kicker">Why choose us</p>
      <div className="why-fig">
        <div className="why-fig-grid">
          {cards.map((item) => (
            <article key={item.title} className="svc-why-card">
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <article className="why-fig-room">
          <h2>{room.title}</h2>
          <p>{room.body}</p>
          <ul className="why-room-list">
            {['Game development', 'Technology', 'Art', 'QA'].map((item) => (
              <li key={item}>
                <a className="why-room-row" href="https://room8group.com/" target="_blank" rel="noreferrer">
                  <span className="why-room-head">
                    <span className="why-room-mark">
                      <span className="why-room-plus">+</span>
                      <svg className="why-room-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M3 12V13H13V12V11H3V12ZM22 12L12 6.2265V17.7735L22 12Z" fill="currentColor" />
                      </svg>
                    </span>
                    <span className="why-room-title">{item}</span>
                  </span>
                  <span className="why-room-line" />
                </a>
              </li>
            ))}
          </ul>
          <img src="/assets/r8g-logo.svg" alt="Room 8 Group" />
        </article>
      </div>
    </section>
  )
}
