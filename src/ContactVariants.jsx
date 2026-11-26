import { useEffect, useRef, useState } from 'react'

export const team = [
  {
    name: 'Guillaume Carmona',
    role: 'VP of Game Production',
    image: '/assets/contact-team-1.jpg',
    pos: 'center 18%',
    bio: [
      'With over 20 years in the video game industry, including 18 years at Ubisoft, Guillaume brings a wealth of experience in game production, marketing, and studio leadership. His understanding of game development, player expectations, and market dynamics helps bridge the gap between creative ambition and commercial objectives, ensuring every project benefits from a clear strategic vision.',
    ],
  },
  {
    name: 'Sandy Heslop',
    role: 'Trailers & Cinematics Division Director',
    image: '/assets/contact-team-2.jpg',
    pos: 'center 12%',
    bio: [
      'Sandy brings over 24 years of CG production experience across games, film, television, and advertising. His work spans major Hollywood franchises, including Avengers, Fast & Furious, Godzilla, Harry Potter, Pirates of the Caribbean, and X-Men. He brings that cinematic expertise to Heroic, helping partners turn ambitious creative ideas into compelling visual experiences.',
    ],
  },
  {
    name: 'Sergey Egorov',
    role: 'Trailers & Cinematics Director',
    image: '/assets/contact-team-3.jpg',
    pos: 'center 10%',
    bio: [
      'With a background spanning concept art, photorealistic 3D, and sound engineering, Sergey brings a multidisciplinary perspective to every production. Having led teams at Heroic for the past three years, he oversees creative execution, production quality, and the collaboration between different artistic disciplines. His broad technical and creative understanding helps ensure each project delivers on its artistic vision while meeting partner expectations.',
    ],
  },
  {
    name: 'Sasha Polishchuk',
    role: 'Trailers & Cinematics Production Management Director',
    image: '/assets/contact-team-4.jpg',
    pos: 'center 22%',
    bio: [
      'With over a decade of project management experience across advertising, games, web design, and multiplatform productions, Sasha has helped deliver more than 500 videos across a wide range of styles and complexities. She brings the organizational expertise needed to coordinate creative teams, navigate production challenges, and keep projects moving smoothly from initial brief to final delivery.',
    ],
  },
]

const stills = [
  '/assets/rect15048.jpg',
  '/assets/rect15049.jpg',
  '/assets/rect15051.jpg',
  '/assets/rect15052.jpg',
  '/assets/rect15053.jpg',
  '/assets/rect15054.jpg',
  '/assets/rect15055.jpg',
  '/assets/rect15056.jpg',
]

const zones = [
  { label: 'Pacific', offset: -8 },
  { label: 'Americas', offset: -5 },
  { label: 'UK', offset: 0 },
  { label: 'Central Europe', offset: 1 },
  { label: 'Eastern Europe', offset: 2 },
  { label: 'Gulf', offset: 4 },
  { label: 'Singapore', offset: 8 },
  { label: 'Tokyo', offset: 9 },
  { label: 'Sydney', offset: 10 },
]

const studios = [
  { name: 'Czech Republic', x: '54%', y: '28%' },
  { name: 'Ukraine', x: '58.5%', y: '27%' },
  { name: 'Cyprus', x: '59%', y: '36%' },
]

function hourIn(offset, now) {
  return (now.getUTCHours() + offset + 24) % 24
}

export function TeamVariantThree() {
  return (
    <section className="team-board">
      <h2>The crew calling the shots</h2>
      <div className="team-board-grid">
        {team.map((person, index) => (
          <article key={person.name} className="team-board-card">
            <div className="team-board-head">
              <img src={person.image} alt="" style={{ objectPosition: person.pos }} />
              <div className="team-board-id">
                <p className="team-board-name">{person.name}</p>
                <p className="team-board-role">{person.role}</p>
              </div>
            </div>
            <div className="team-board-bio">
              {person.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="team-board-work">
              <p className="team-board-working">Working on</p>
              <div className="team-board-stills">
                {[0, 1, 2, 3].map((n) => (
                  <img key={n} src={stills[(index * 2 + n) % stills.length]} alt="" />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const geoPlaces = [
  { name: 'USA', x: 37.7, y: 51.6 },
  { name: 'Canada', x: 50.05, y: 47.8 },
  { name: 'Brazil', x: 58.85, y: 70.6 },
  { name: 'Spain', x: 68.9, y: 48.8 },
  { name: 'UK', x: 71.35, y: 40.1 },
  { name: 'Poland', x: 83.1, y: 37.3 },
  { name: 'Ukraine', x: 87.2, y: 41.8 },
  { name: 'Romania', x: 85.5, y: 45.2 },
  { name: 'Cyprus', x: 87.3, y: 52.7 },
]

const geoHours = [
  { time: '3:00', zone: '−9', x: 33.4 },
  { time: '4:00', zone: '−8', x: 38.1, on: true },
  { time: '5:00', zone: '−7', x: 42.8 },
  { time: '6:00', zone: '−6', x: 47.5 },
  { time: '7:00', zone: '−5', x: 52.2, on: true },
  { time: '8:00', zone: '−4', x: 56.9 },
  { time: '9:00', zone: '−3', x: 61.5, on: true },
  { time: '10:00', zone: '−2', x: 66.2 },
  { time: '11:00', zone: '−1', x: 70.9 },
  { time: '12:00', zone: '0', x: 75.6, on: true },
  { time: '13:00', zone: '+1', x: 80, on: true },
  { time: '14:00', zone: '+2', x: 84.8, on: true },
  { time: '15:00', zone: '+3', x: 89.7 },
  { time: '16:00', zone: '+4', x: 94.3 },
  { time: '17:00', zone: '+5', x: 99.1 },
]

export function TimeZones() {
  const scroller = useRef(null)

  useEffect(() => {
    const node = scroller.current
    if (!node) return
    node.scrollLeft = Math.max(0, (node.scrollWidth - node.clientWidth) / 2)
  }, [])

  return (
    <section className="geo" aria-label="Global Expertise">
      <h2 className="section-label">One studio. Global talent.</h2>
      <div className="geo-scroll" ref={scroller}>
      <div className="geo-map">
        <img src="/assets/room8-map.svg?v=2" alt="" />
        {geoPlaces.map((place) => (
          <span key={place.name} className="geo-place" style={{ left: `${place.x}%`, top: `${place.y}%` }}>
            {place.name}
          </span>
        ))}
        {geoHours.map((hour) => (
          <span key={hour.time} className={`geo-hour${hour.on ? ' is-on' : ''}`} style={{ left: `${hour.x}%` }}>
            <span>{hour.time}</span>
            <strong>{hour.zone}</strong>
          </span>
        ))}
        <ul className="geo-legend">
          <li><i className="geo-swatch geo-swatch--prod" /> Production</li>
          <li><i className="geo-swatch geo-swatch--lead" /> Leadership and key production roles</li>
        </ul>
      </div>
      </div>
    </section>
  )
}

export function GlobeBlock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const awake = zones.filter((zone) => {
    const hour = hourIn(zone.offset, now)
    return hour >= 9 && hour < 19
  })

  return (
    <section className="globe-block">
      <div className="globe-copy">
        <h2>Where we are, right now</h2>
        <p>
          The globe turns with the day. Purple is a Heroic desk. The line under it is whoever is in working hours at this minute.
        </p>
        <p className="globe-now">
          On the floor now
          <strong>{awake.map((zone) => zone.label).join(' · ') || 'The night shift is holding the clock'}</strong>
        </p>
        <ul className="globe-studios">
          {studios.map((studio) => (
            <li key={studio.name}>{studio.name}</li>
          ))}
        </ul>
      </div>
      <div className="globe" aria-hidden="true">
        <div className="globe-sphere">
          <div className="globe-rotor">
            <div className="globe-land" />
            <div className="globe-land" />
            {studios.map((studio) => (
              <span key={studio.name} className="globe-pin" style={{ left: `calc(${studio.x} / 2)`, top: `calc(${studio.y} + 8%)` }} />
            ))}
            {studios.map((studio) => (
              <span key={`${studio.name}-b`} className="globe-pin" style={{ left: `calc(${studio.x} / 2 + 50%)`, top: `calc(${studio.y} + 8%)` }} />
            ))}
          </div>
          <div className="globe-shade" />
        </div>
      </div>
    </section>
  )
}
