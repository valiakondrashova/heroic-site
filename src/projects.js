export function embedSrc(video) {
  if (!video) return ''
  if (video.provider === 'youtube') {
    const params = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      controls: '0',
      modestbranding: '1',
      rel: '0',
      playsinline: '1',
      loop: '1',
      playlist: video.id,
      fs: '0',
      disablekb: '1',
    })
    return `https://www.youtube-nocookie.com/embed/${video.id}?${params}`
  }
  const params = new URLSearchParams({
    autoplay: '1',
    muted: '1',
    loop: '1',
    background: '1',
    autopause: '0',
    dnt: '1',
    title: '0',
    byline: '0',
    portrait: '0',
  })
  return `https://player.vimeo.com/video/${video.id}?${params}`
}

export const projects = [
  {
    id: 'hammer',
    size: 'large',
    image: '/assets/cover-hammer.png',
    title: "Hammer and Bolter Butcher's Nails",
    subtitle: 'Warhammer | Game trailer',
    video: { provider: 'youtube', id: 'IQwGg1hwtX0' },
  },
  {
    id: 'superior',
    size: 'small',
    image: '/assets/cover-superior.png',
    title: 'Superior',
    subtitle: 'GalaGames | Game trailer',
    video: { provider: 'vimeo', id: '801240616' },
    extras: [
      {
        id: 'superior-breakdown',
        image: '/assets/cover-superior-extra.jpg',
        title: 'Superior breakdown',
        video: { provider: 'vimeo', id: '802762380' },
      },
    ],
  },
  {
    id: 'drone',
    size: 'small',
    image: '/assets/cover-drone.png',
    title: 'Project Drone Galaxy',
    subtitle: 'Playground Labs | Game trailer',
    video: { provider: 'vimeo', id: '800876258' },
    story: {
      details: [
        'The playground was an unreached territory for us as we had never made a trailer for a racing game before. It was challenging to tell a compelling story for a racing game from a directing perspective. Luckily, we had a lot of creative freedom, which allowed us to experiment with camera movements to achieve the result we were looking for.',
        'We drew inspiration from other space race sequences, such as pod racing in Star Wars. That helped us define the feel of speed and adrenaline in a futuristic setup. We had an excellent script that helped us create a blockbuster feel to this trailer. In fact, some trailer elements ended up being used in the actual gameplay.',
      ],
      scope: ['AA Cinematic Trailers', 'Art Direction', 'Casual Level Design', 'Dev QA', 'UI/UX Design'],
    },
    extras: [
      {
        id: 'drone-breakdown',
        image: '/assets/cover-drone-extra.jpg',
        title: 'Project Drone Galaxy breakdown',
        video: { provider: 'vimeo', id: '802763861' },
      },
    ],
  },
  {
    id: 'robocop',
    size: 'large',
    image: '/assets/cover-robocop.png',
    title: 'RoboCop: Rogue City',
    subtitle: 'Nacon | Official Launch Trailer',
    video: { provider: 'vimeo', id: '880941151' },
    story: {
      details: [
        'In game dev, getting your hands on a legendary IP and having a chance to retell the story in a new light is always a treat. Heroic, Room 8 Group’s Trailers & Cinematics Service Line, was proud to have had a chance to work on Nacon’s latest hit, RoboCop: Rogue City.',
        'As we seamlessly integrated cinematic and gameplay elements, searched for aesthetic inspirations within the original movies, played around (very carefully) with the game engine, we couldn’t be happier working on this project. If anything, our work on the launch trailer is a great way to underscore the importance of client trust and pure nerd power as the key drivers in the industry—especially when working on a beloved intellectual property like RoboCop.',
        'Join the minds behind the game’s launch trailer—Sandy Heslop (Head of CG) & Serhiy Yehorov (Trailer Production Team Lead)—as they share Heroic’s creative journey.',
      ],
      scope: ['AA Cinematic Trailers'],
    },
  },
  {
    id: 'godzilla',
    size: 'large',
    image: '/assets/cover-godzilla.png',
    title: 'Godzilla x Kong: Titan Chasers',
    subtitle: 'Tilting Point | Game trailer',
    video: { provider: 'vimeo', id: '1065139398' },
  },
  {
    id: 'hellsinger',
    size: 'small',
    image: '/assets/cover-hellsinger.png',
    title: 'Metal: Hellsinger',
    subtitle: 'Outsiders | Game trailer',
    video: { provider: 'vimeo', id: '801227487' },
    story: {
      details: [
        'The Outsiders needed cutscenes that helped tell the story of the Unknown, a fallen creature who wanted her voice back and was willing to shake Heaven and Hell to get it.',
        'The game revolves around music and a story that transcends time and space. The riveting melodies, frantic drumming, and relentless guitar riffs accompany the player and cue them on when to unleash Hell (literally) upon hordes of enemies.',
        'As soon as our team read the script and listened to the soundtrack, they knew exactly what to do. It took them six months to deliver more than 40 minutes of stunning cutscenes that cohesively tell the full story of Metal: Hellsinger.',
      ],
      scope: ['Storyboarding', '2D animation', 'VFX animation', 'Rendering', 'Visual development'],
    },
  },
  {
    id: 'dragons',
    size: 'small',
    image: '/assets/cover-dragons.png',
    title: 'Merge Dragons',
    subtitle: 'Gram Games | Game trailer',
    video: { provider: 'vimeo', id: '800870863' },
  },
  {
    id: 'hotel',
    size: 'large',
    image: '/assets/cover-hotel.png',
    title: 'Hotel Galactic',
    subtitle: 'Ancient Forge | Game trailer',
    story: {
      details: [
        'Set in a dreamlike hotel and inspired by the serene aesthetics of Japanese animation, Hotel Galactic is a 2025 game by Ancient Forge for which we were fortunate to craft a reveal trailer.',
        'The reveal trailer conveys a sense of serenity and warmth akin to Studio Ghibli classics like Howl’s Moving Castle and My Neighbor Totoro. When working on the video, we kept in mind that the ever-challenging part of paying homage is to carefully tread the line between respectful referencing and mirroring too closely.',
        'Throughout the process, we worked closely with Marta Krzesińska, the Lead Artist, and Dushan Chaciej, the CEO and Creative Director at Ancient Forge Studio, who made significant contributions to shaping the storyboard and overall vision for the trailer, adding immense value to the creative process.',
      ],
      scope: ['AA Cinematic Trailers', 'Characters', 'Environment'],
    },
  },
]
