export const details = [
  'For the announcement trailer of the new Godzilla vs. Kong mobile game, the HEROIC team crafted an action-packed CGI cinematic showcasing the ultimate showdown between the iconic titans.',
  'Starting with film and game 3D assets provided by the client, we fully adapted their rigs, grooms, and materials for optimal performance within Unreal Engine. Expanding upon the client’s initial script and storyboard, we illustrated key additional sequences, refined narrative continuity, and developed deliberate pacing to build high-stakes tension leading into a massive climax.',
  'From level assembly and real-time groom simulations to heavy destruction VFX and dynamic lighting, the entire pipeline was realized in Unreal Engine to deliver a high-impact, cinematic visual experience.',
]

export const scope = [
  'Storyboard expansion & Pre-viz',
  'Asset adaptation & Rigging',
  'Grooming',
  'Shader setup',
  'Level assembly & Layout',
  'Camera direction',
  'Cinematography',
  'Character & Facial animation',
  'VFX & Destruction physics',
  'Lighting & Shading',
  'Compositing',
  'SFX & Audio integration',
]

export function CaseInfoVariantOne({ project, inline = false, onStory }) {
  const story = project?.story
  const paragraphs = story?.details?.length ? story.details : details
  const items = story?.scope?.length ? story.scope : scope
  const [lead, ...rest] = paragraphs

  return (
    <div className={`csv csv1${inline ? ' csv--inline' : ''}`}>
      <div className="csv1-text">
        <p className="csv-label">details</p>
        <p className="csv1-lead">{lead}</p>
        {rest.map((text) => (
          <p key={text} className="csv1-body">
            {text}
          </p>
        ))}
        <a
          className="csv-story"
          href="#"
          onClick={(event) => {
            event.preventDefault()
            onStory?.(event)
          }}
        >
          Read the full story
          <svg width="11" height="10" viewBox="0 0 11 10" fill="none" aria-hidden="true">
            <path d="M1 5H10M10 5L6 1M10 5L6 9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </a>
      </div>

      <div className="csv1-scope">
        <p className="csv-label">Scope of work:</p>
        <ul className="csv1-pills">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
