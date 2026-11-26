import { projects } from './projects.js'

const clip = (id) => projects.find((project) => project.id === id)

const storyboards = [
  { id: 'story-a', story: 'a', image: '/assets/story-board-1.png', title: 'Storyboard' },
  { id: 'story-b', story: 'b', image: '/assets/story-board-2.png', title: 'Storyboard' },
]

export const whyChooseUs = [
  {
    n: '01',
    title: 'We love stories!',
    body: 'Crafting artistically stunning and narratively compelling trailers for games.',
  },
  {
    n: '02',
    title: 'Solution-oriented approach',
    body: 'Utilizing the right pipelines and the right supporting tools to match our clients needs and budget.',
  },
  {
    n: '03',
    title: 'Seamless integration with client pipeline',
    body: 'Our strong Room 8 Group heritage allows us to fully understand the making of a game and the associated needs of flexibility and adaptability.',
  },
  {
    n: '04',
    title: 'Best of the entertainment worlds',
    body: 'We combine the expertise of Film and TV talents with gaming veterans to bring the best of the 2 worlds.',
  },
  {
    n: '05',
    title: 'Backed by a decade+ of gamedev',
    body: 'With 15 years in the game and over 1,100 specialists, our parent company Room 8 Group brings invaluable expertise to every Heroic production.',
  },
]

export const servicePages = [
  {
    slug: 'pre-production',
    title: 'Pre-production',
    lead: 'Build a strong creative foundation for your project, from initial concepts and creative development to storyboards and previs.',
    expertise: [
      'Creative concept development',
      'Visual storytelling',
      'Strategic creative direction',
      'Art direction and visual development',
      'Story-driven approach',
      'Turning initial ideas into production-ready concepts',
      'Adaptability across visual styles and IPs',
    ],
    process: [
      'Creative ideation',
      'Concept development',
      'Scriptwriting',
      'Storyboarding',
      '2D/3D previs',
      'Storymatics',
      'Draft voiceover integration',
    ],
    clips: storyboards,
  },
  {
    slug: 'in-game-cutscenes',
    title: 'In-game cutscenes',
    lead: 'Bring your game\'s story to life with cinematic in-game cutscenes, combining Unreal Engine expertise with filmmaking experience.',
    expertise: [
      'Advanced Unreal Engine capabilities',
      'Actor casting',
      'Motion capture, performance capture, and 3D scanning',
      'Scriptwriting and storyboarding',
      'Fully integrated production team',
      '2D/3D cutscene production',
    ],
    process: [
      'Scriptwriting',
      'Storyboarding',
      'Concept development',
      'Previsualization',
      'Asset creation',
      'Animation',
      'Lighting',
      'VFX',
      '2D/3D rendering',
      'Compositing',
      'Sound',
    ],
    clips: [clip('hammer'), clip('superior')],
  },
  {
    slug: 'gameplay-trailers',
    title: 'Gameplay trailers',
    lead: 'Showcase your game\'s standout features with expertly crafted gameplay trailers in any engine.',
    expertise: [
      'Unity, Unreal Engine, and proprietary game engines',
      'Technical support from the wider Room 8 Group team',
      'Strong creative direction informed by filmmaking experience',
      'Complete in-engine scene creation',
    ],
    process: [
      'Scriptwriting',
      'Storyboarding',
      'In-game capture',
      'Previsualization',
      'Lighting',
      'VFX',
      '2D/3D rendering',
      'Compositing',
      'Sound',
    ],
    clips: [clip('drone'), clip('robocop')],
  },
  {
    slug: 'trailers-cinematics',
    title: 'Trailers & cinematics',
    lead: 'Bring your vision to the screen with stunning cinematic trailers, crafted in Maya, Unreal Engine, Cinema 4D, and more.',
    expertise: [
      'Flexible production across different pipelines',
      'Motion capture, performance capture, and 3D scanning',
      'Rendering styles from hyperrealistic to stylized',
      'Expert creative direction',
      'Short-form and long-form productions',
      'Keyframe, stop-motion, and 2D animation',
    ],
    process: [
      'Scriptwriting',
      'Storyboarding',
      'Concept development',
      'Previsualization',
      'Asset creation',
      'Animation',
      'Lighting',
      'VFX',
      '2D/3D rendering',
      'Compositing',
      'Sound',
    ],
    clips: [clip('godzilla'), clip('hellsinger')],
  },
  {
    slug: 'user-acquisition-videos',
    title: 'User acquisition videos',
    lead: 'Keep your game growing after launch with compelling user acquisition videos that attract new players and sustain interest.',
    expertise: [
      'High-quality 2D/3D rendering',
      'In-game asset adaptation',
      'Fake gameplay creation',
      'Diverse art styles, from cartoon and stylized to cel-shaded',
      'Specialized experience in live-ops, mobile, and free-to-play markets',
      'Reliable production pipelines designed to deliver quality work on time and within budget',
    ],
    process: [
      'Scriptwriting',
      'Storyboarding',
      'Concept development',
      'Previsualization',
      'Asset creation',
      'Animation',
      'Lighting',
      'VFX',
      '2D/3D rendering',
      'Compositing',
      'Sound',
    ],
    clips: [clip('dragons'), clip('robocop')],
  },
  {
    slug: 'ai-workflows',
    title: 'AI Workflows',
    lead: 'Accelerate production, explore more creative possibilities, and refine ideas faster with AI-assisted workflows tailored to your project. Entirely optional. Used at your direction.',
    workTitle: 'More time for creativity',
    expertise: [
      'Seamless integration with existing production pipelines',
      'Efficient creative development and iteration',
      'Flexible workflows tailored to project requirements',
      'AI adoption only with express client approval',
      'Secure handling of client data within internal networks',
      'Human-led creativity supported by AI technology',
    ],
    process: [
      'AI-assisted script development',
      'Faster storyboarding',
      'Accelerated animatics production',
      'Rapid creative exploration',
      'Faster concept iteration',
      'Streamlined pre-production',
    ],
    clips: storyboards,
  },
]

export function getService(slug) {
  return servicePages.find((s) => s.slug === slug) || servicePages[4]
}
