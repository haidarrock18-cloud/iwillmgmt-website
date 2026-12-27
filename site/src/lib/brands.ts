export type BrandId = 'graffitiart' | 'gloweventslb' | 'iwillhandpan'

export interface Brand {
  id: BrandId
  wordmark: string
  domain: string
  tag: string
  line: string
  hero: { video: string; videoMobile: string; preview: string; poster: string; posterMobile: string }
  logo: string
  reel: { kind: 'video' | 'image'; src: string; poster?: string }[]
}

// Bump ?v= when a media file under public/assets changes (files are cached for 7 days).
// Reel clips and their posters were re-encoded at full resolution (v=3); hero loops are now
// native portrait 9:16 (v=4), and the iwillhandpan hero uses a sharper 720p stage original
// (v=5); stills stay at v=2.
const v = (brand: string, n: string) =>
  `/assets/${brand}/${n}?v=${/^clip\d+\.(mp4|jpg)$/.test(n) ? 3 : 2}`
const ver = (name: string) => `/assets/heroes/${name}?v=5`

export const BRANDS: Brand[] = [
  {
    id: 'graffitiart',
    wordmark: 'graffitiart.lb',
    domain: 'graffitiart.lb',
    tag: 'Urban kinetic street art.',
    line: 'Murals and live installations, painted on site, in front of the city that gets to keep them.',
    hero: {
      video: ver('graffitiart-hero.mp4'),
      videoMobile: ver('graffitiart-hero-mobile.mp4'),
      preview: ver('graffitiart-preview.mp4'),
      poster: ver('graffitiart-poster.jpg'),
      posterMobile: ver('graffitiart-poster-mobile.jpg'),
    },
    logo: '/assets/logos/graffitiart-160.jpg',
    reel: [
      { kind: 'video', src: v('graffitiart', 'clip01.mp4'), poster: v('graffitiart', 'clip01.jpg') },
      { kind: 'image', src: v('graffitiart', 'img01.jpg') },
      { kind: 'video', src: v('graffitiart', 'clip02.mp4'), poster: v('graffitiart', 'clip02.jpg') },
      { kind: 'image', src: v('graffitiart', 'img02.jpg') },
      { kind: 'video', src: v('graffitiart', 'clip03.mp4'), poster: v('graffitiart', 'clip03.jpg') },
      { kind: 'image', src: v('graffitiart', 'img03.jpg') },
      { kind: 'video', src: v('graffitiart', 'clip04.mp4'), poster: v('graffitiart', 'clip04.jpg') },
      { kind: 'image', src: v('graffitiart', 'img04.jpg') },
      { kind: 'video', src: v('graffitiart', 'clip05.mp4'), poster: v('graffitiart', 'clip05.jpg') },
      { kind: 'image', src: v('graffitiart', 'img05.jpg') },
    ],
  },
  {
    id: 'gloweventslb',
    wordmark: 'gloweventslb',
    domain: 'gloweventslb',
    tag: 'Atmospheric lighting.',
    line: 'Dark-mode luminescence and high-energy event production. Rooms tuned down to the light that matters.',
    hero: {
      video: ver('gloweventslb-hero.mp4'),
      videoMobile: ver('gloweventslb-hero-mobile.mp4'),
      preview: ver('gloweventslb-preview.mp4'),
      poster: ver('gloweventslb-poster.jpg'),
      posterMobile: ver('gloweventslb-poster-mobile.jpg'),
    },
    logo: '/assets/logos/gloweventslb-160.jpg',
    reel: [
      { kind: 'video', src: v('gloweventslb', 'clip01.mp4'), poster: v('gloweventslb', 'clip01.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img01.jpg') },
      { kind: 'video', src: v('gloweventslb', 'clip02.mp4'), poster: v('gloweventslb', 'clip02.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img02.jpg') },
      { kind: 'video', src: v('gloweventslb', 'clip03.mp4'), poster: v('gloweventslb', 'clip03.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img03.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img04.jpg') },
      { kind: 'video', src: v('gloweventslb', 'clip04.mp4'), poster: v('gloweventslb', 'clip04.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img05.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img06.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img07.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img08.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img09.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img10.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img11.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img12.jpg') },
      { kind: 'image', src: v('gloweventslb', 'img13.jpg') },
    ],
  },
  {
    id: 'iwillhandpan',
    wordmark: 'iwillhandpan',
    domain: 'iwillhandpan',
    tag: 'Acoustic resonance.',
    line: 'Organic warmth and meditative handpan performance. Two steel shells, air moving between them, long decay.',
    hero: {
      video: ver('iwillhandpan-hero.mp4'),
      videoMobile: ver('iwillhandpan-hero-mobile.mp4'),
      preview: ver('iwillhandpan-preview.mp4'),
      poster: ver('iwillhandpan-poster.jpg'),
      posterMobile: ver('iwillhandpan-poster-mobile.jpg'),
    },
    logo: '/assets/logos/iwillhandpan-160.jpg',
    reel: [
      { kind: 'video', src: v('iwillhandpan', 'clip01.mp4'), poster: v('iwillhandpan', 'clip01.jpg') },
      { kind: 'image', src: v('iwillhandpan', 'img01.jpg') },
      { kind: 'video', src: v('iwillhandpan', 'clip02.mp4'), poster: v('iwillhandpan', 'clip02.jpg') },
      { kind: 'image', src: v('iwillhandpan', 'img02.jpg') },
      { kind: 'video', src: v('iwillhandpan', 'clip03.mp4'), poster: v('iwillhandpan', 'clip03.jpg') },
      { kind: 'image', src: v('iwillhandpan', 'img03.jpg') },
      { kind: 'video', src: v('iwillhandpan', 'clip04.mp4'), poster: v('iwillhandpan', 'clip04.jpg') },
      { kind: 'video', src: v('iwillhandpan', 'clip05.mp4'), poster: v('iwillhandpan', 'clip05.jpg') },
      { kind: 'video', src: v('iwillhandpan', 'clip06.mp4'), poster: v('iwillhandpan', 'clip06.jpg') },
      { kind: 'video', src: v('iwillhandpan', 'clip07.mp4'), poster: v('iwillhandpan', 'clip07.jpg') },
    ],
  },
]

export const brandById = (id: BrandId) => BRANDS.find((b) => b.id === id)!

// ---------------------------------------------------------------------------
// Site content: pages built from the client's copy (William, 23/12/2026).
// ---------------------------------------------------------------------------

export const CONTACTS = {
  management: 'Iwillmanagement@gmail.com',
  graffitiart: 'Graffitiart.lb@gmail.com',
  gloweventslb: 'Glowevents.lb@gmail.com',
  iwillhandpan: 'Iwillhandpan@gmail.com',
}

export interface SubBrand {
  id: 'wares'
  page: string
  wordmark: string
  tagline: string
  theme: BrandId // which ambient theme this page borrows
  logo: string
  media: { image: string }[]
  about: string[]
  products: { title: string; items: string[] }[]
  goals: string[]
  vision: string
}

export const WARES: SubBrand = {
  id: 'wares',
  page: '#/wares',
  wordmark: 'Graffiti Wares',
  tagline: 'Wearable art & custom graffiti designs.',
  theme: 'graffitiart',
  logo: '/assets/logos/graffitiart-160.jpg',
  media: [
    { image: v('graffitiart', 'img01.jpg') },
    { image: v('graffitiart', 'img02.jpg') },
    { image: v('graffitiart', 'img03.jpg') },
  ],
  about: [
    'Graffiti Wares is a creative fashion and merchandise concept that brings graffiti culture into everyday wear.',
    'We turn clothing and accessories into artistic pieces through original graffiti designs, custom lettering, illustrations, and street-art-inspired artwork.',
    'Each design reflects creativity, individuality, and urban culture — a different way to express yourself through wearable art.',
    'Our concept combines fashion and graffiti, creating unique pieces for people who appreciate artistic expression and original designs.',
  ],
  products: [
    {
      title: 'Custom Graffiti Clothing',
      items: [
        'Graffiti-designed T-shirts and hoodies',
        'Custom-painted jackets and clothing',
        'Unique lettering and personalized designs',
        'Limited-edition artistic collections',
      ],
    },
    {
      title: 'Custom Accessories',
      items: [
        'Graffiti-designed caps and hats',
        'Customized bags and accessories',
        'Personalized artwork on selected fashion items',
        'Custom designs for brands and special occasions',
      ],
    },
    {
      title: 'Brand Collaborations',
      items: [
        'Customized merchandise for brands',
        'Graffiti-inspired fashion collections',
        'Special event merchandise',
        'Collaborative designs with artists and businesses',
      ],
    },
    {
      title: 'Personalized Designs',
      items: [
        'Custom names and lettering',
        'Individual artwork based on customer requests',
        'Personalized gifts and artistic fashion pieces',
      ],
    },
  ],
  goals: [
    'Bring graffiti art beyond walls and into fashion',
    'Create a recognizable wearable-art identity',
    'Offer unique alternatives to mass-produced designs',
    'Give customers the opportunity to express their personality through art',
    'Collaborate with fashion brands, artists, and businesses',
    'Develop original collections and expand into international markets',
  ],
  vision:
    'Make graffiti more than an art form on walls — part of everyday culture, fashion, and personal expression.',
}

export interface BrandContent {
  page: string
  headline: string // display line under the hero media
  subtitle?: string
  aboutTitle: string
  about: string[]
  servicesTitle: string
  services: { title: string; items: string[] }[]
  goalsTitle: string
  goals: string[]
  email: string
  cta: string // inquiry CTA label
  ctaBrand?: BrandId | 'wares'
}

export const BRAND_CONTENT: Record<BrandId, BrandContent> = {
  graffitiart: {
    page: '#/graffitiart',
    headline: 'Professional graffiti & mural art.',
    aboutTitle: 'About the studio',
    about: [
      'Graffiti Art LB is a creative graffiti and mural art studio specializing in custom-designed artwork, large-scale murals, and artistic projects for indoor and outdoor spaces.',
      'We transform ordinary walls and surfaces into unique visual experiences through creativity, colors, and professional graffiti techniques.',
      'We work with individuals, brands, businesses, and event organizers to develop customized artistic concepts that reflect their identity, message, and vision.',
      'Our projects combine artistic expression with creative design, bringing spaces to life through original artwork.',
    ],
    servicesTitle: 'Our services',
    services: [
      {
        title: 'Indoor Murals',
        items: [
          'Custom wall paintings for homes, offices, restaurants, hotels, gyms, cafés, and commercial spaces',
          'Decorative graffiti and artistic interior designs',
          'Customized concepts based on the client’s brand, space, and preferences',
          'Feature walls and large-scale indoor artwork',
        ],
      },
      {
        title: 'Outdoor Murals',
        items: [
          'Large-scale murals on building walls and exterior surfaces',
          'Street art and urban art projects',
          'Commercial and advertising murals',
          'Public art and community projects',
          'Custom artwork for outdoor spaces and architectural environments',
        ],
      },
      {
        title: 'Live Graffiti & Events',
        items: [
          'Live graffiti performances at corporate events, exhibitions, festivals, and product launches',
          'Customized live painting experiences',
          'Brand activations and interactive artistic experiences',
          'Live customization of products and promotional items',
        ],
      },
      {
        title: 'Workshops & Experiences',
        items: [
          'Graffiti workshops for individuals and groups',
          'Corporate team-building activities',
          'Educational and creative workshops',
          'Interactive graffiti experiences for events and special occasions',
        ],
      },
    ],
    goalsTitle: 'Our goals',
    goals: [
      'Transform ordinary spaces into creative and memorable environments',
      'Help brands communicate their identity through customized artwork',
      'Bring graffiti and urban art into commercial, residential, and public spaces',
      'Create unique artistic experiences for events and activations',
      'Promote graffiti as a professional art form',
      'Expand our artistic projects across Lebanon and the Middle East',
    ],
    email: CONTACTS.graffitiart,
    cta: 'Start a mural project',
    ctaBrand: 'graffitiart',
  },
  gloweventslb: {
    page: '#/gloweventslb',
    headline: 'Atmospheric lighting & event production.',
    aboutTitle: 'About the studio',
    about: [
      'Glow Events LB designs the light an event is remembered by. We produce high-energy nights, atmospheric installations, and full lighting productions for venues, brands, and private clients.',
      'From dark-mode luminescence and UV experiences to stage lighting and architectural wash, we build the visual world around your event — then tune it until the room feels exactly right.',
      'We work with organizers, hotels, clubs, and brands to turn ordinary spaces into environments: lit, layered, and alive.',
    ],
    servicesTitle: 'Our services',
    services: [
      {
        title: 'Event Lighting Design',
        items: [
          'Full lighting design and operation for weddings, launches, and private events',
          'Stage, architectural, and ambient lighting',
          'Lighting programming synced to music and show moments',
        ],
      },
      {
        title: 'Glow & UV Experiences',
        items: [
          'Blacklight and UV themes with reactive, glowing decor',
          'Glow parties, neon experiences, and immersive rooms',
          'UV face paint and interactive luminescent installations',
        ],
      },
      {
        title: 'High-Energy Production',
        items: [
          'Concept and technical production for club nights and festivals',
          'Laser, strobe, and effect lighting for peak moments',
          'On-site crew, setup, and show calling',
        ],
      },
      {
        title: 'Brand & Venue Installations',
        items: [
          'Light installations for openings, window displays, and photo moments',
          'Sponsor and brand activations lit to identity',
          'Rentable lighting decor for venues and organizers',
        ],
      },
    ],
    goalsTitle: 'Our goals',
    goals: [
      'Make every room feel designed, not decorated',
      'Turn light into the signature of the event',
      'Raise the production standard for nightlife and live events in Lebanon',
      'Give brands an atmosphere people photograph and remember',
      'Build repeatable, scalable lighting systems for venues',
      'Expand productions across Lebanon and the region',
    ],
    email: CONTACTS.gloweventslb,
    cta: 'Plan your event lighting',
    ctaBrand: 'gloweventslb',
  },
  iwillhandpan: {
    page: '#/iwillhandpan',
    headline: 'Live handpan music for moments you never forget.',
    subtitle: 'Book your show.',
    aboutTitle: 'About me',
    about: [
      'I’m a handpan musician. I play live, and I create music that makes people slow down, breathe, and feel.',
      'The handpan is a beautiful steel instrument that you play with your hands. Its sound is warm, deep, and hypnotic, a little like a mix of water, bells, and a heartbeat. No two shows are the same, because I let the music flow with the room and the people in it.',
      'I don’t just play songs. I create an atmosphere.',
    ],
    servicesTitle: 'What I do',
    services: [
      {
        title: 'Weddings',
        items: [
          'Gentle, emotional music for your ceremony, your entrance, or your cocktail hour',
          'A sound your guests will remember long after the day is over',
        ],
      },
      {
        title: 'Live Shows',
        items: [
          'A full handpan performance for venues, festivals, openings, and private evenings',
          'Solo sets or layered with percussion, built around the room',
        ],
      },
      {
        title: 'Corporate & Private Events',
        items: [
          'Background resonance for launches, receptions, and brand moments',
          'A warm acoustic bed that elevates the space without filling it',
        ],
      },
      {
        title: 'Retreats & Meditation',
        items: [
          'Meditative sound sessions for retreats, yoga, and wellness events',
          'Guided breathing and sound-bath style experiences',
        ],
      },
    ],
    goalsTitle: 'What I aim for',
    goals: [
      'Make people slow down, breathe, and feel',
      'Bring live handpan music to weddings, venues, and ceremonies across Lebanon',
      'Let the music flow with the room and the people in it',
      'Create atmospheres, not just soundtracks',
      'Share the handpan’s warmth with as many people as possible',
    ],
    email: CONTACTS.iwillhandpan,
    cta: 'Book your show',
    ctaBrand: 'iwillhandpan',
  },
}

export const MANAGEMENT = {
  name: 'I Will Management',
  line: 'A Beirut management office for three working arts practices: murals and live graffiti, light and event production, and live handpan performance. One roster, one standard — work that changes the room it lands in.',
  email: CONTACTS.management,
}

