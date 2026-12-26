export const brand = {
  name: 'ZYRO',
  tagline: 'Silent power. Open road.',
  founded: '2016',
  city: 'Rotterdam, Netherlands',
  email: 'ride@zyro.bike',
  phone: '+31 10 555 0170',
  address: 'Piekstraat 42, 3071 EL Rotterdam',
  hours: 'Mon – Sat, 10:00 – 18:00',
}

export const heroModels = [
  { id: 'z1', name: 'ZYRO Z1', series: 'City', year: '2024', frameColor: '#ffd400' },
  { id: 'v2', name: 'ZYRO V2', series: 'Road', year: '2025', frameColor: '#efe9d2' },
  { id: 'x3', name: 'ZYRO X3', series: 'Gravel', year: '2026', frameColor: '#6f6f66' },
]

export const bikes = [
  {
    id: 'z1',
    name: 'ZYRO Z1',
    series: 'City',
    year: '2024',
    price: '$3,200',
    frameColor: '#ffd400',
    angle: 0.5,
    tag: 'Best seller',
    tagline: 'The city bike that takes the sting out of traffic.',
    copy:
      'The Z1 is built for stop-start streets. The motor adds power only when you ask for it, and the battery sits low in the frame, so the bike feels steady in tight turns. Step on, ride out, skip the queue.',
    highlights: [
      'Power that reads your pedals, not the clock.',
      'Low battery weight for quick, steady turns.',
      'Rack, lights and mudguards fitted as standard.',
    ],
    specs: [
      ['Range', '120 km'],
      ['Weight', '14.8 kg'],
      ['Motor', '250 W rear hub'],
      ['Battery', '720 Wh'],
      ['Frame', 'Alloy 6061'],
      ['Charge time', '4 h'],
    ],
    colors: [
      { name: 'Signal Yellow', value: '#ffd400' },
      { name: 'Bone', value: '#efe9d2' },
      { name: 'Night', value: '#2b2b26' },
    ],
  },
  {
    id: 'v2',
    name: 'ZYRO V2',
    series: 'Road',
    year: '2025',
    price: '$5,400',
    frameColor: '#efe9d2',
    angle: -0.35,
    tag: 'New',
    tagline: 'A race bike that happens to have a motor.',
    copy:
      'The V2 keeps the shape and the feel of a race bike. The motor hides in the bottom bracket and the battery hides in the down tube. From the side you see a bike, not a machine. On the climbs you feel the difference.',
    highlights: [
      'Carbon frame at 12.1 kg, battery inside the tube.',
      'Motor housed in the crank for a natural pedal stroke.',
      'One button on the top tube, nothing on the bars.',
    ],
    specs: [
      ['Range', '150 km'],
      ['Weight', '12.1 kg'],
      ['Motor', '250 W mid-drive'],
      ['Battery', '540 Wh'],
      ['Frame', 'Carbon'],
      ['Charge time', '3 h'],
    ],
    colors: [
      { name: 'Bone', value: '#efe9d2' },
      { name: 'Signal Yellow', value: '#ffd400' },
      { name: 'Graphite', value: '#3d3d34' },
    ],
  },
  {
    id: 'x3',
    name: 'ZYRO X3',
    series: 'Gravel',
    year: '2026',
    price: '$4,800',
    frameColor: '#6f6f66',
    angle: 0.2,
    tag: 'New',
    tagline: 'For the road that stops being a road.',
    copy:
      'The X3 is the bike for the turn you did not plan. Wide tyres, a stiff frame and power that cuts in early on steep, loose climbs. It stays calm when the surface does not.',
    highlights: [
      'Clearance for 50 mm tyres, front and rear.',
      'Power that steps in early on loose climbs.',
      'Mounts for a frame bag and a rear rack.',
    ],
    specs: [
      ['Range', '140 km'],
      ['Weight', '16.4 kg'],
      ['Motor', '250 W mid-drive'],
      ['Battery', '630 Wh'],
      ['Frame', 'Alloy 6061'],
      ['Charge time', '4 h'],
    ],
    colors: [
      { name: 'Graphite', value: '#6f6f66' },
      { name: 'Dark Pine', value: '#2f3a30' },
      { name: 'Signal Yellow', value: '#ffd400' },
    ],
  },
  {
    id: 'calyx',
    name: 'ZYRO Calyx City',
    series: 'City',
    year: '2024',
    price: '$2,900',
    frameColor: '#2b2b26',
    angle: 0.15,
    tag: 'Easy step',
    tagline: 'A low frame for crowded streets and tall loads.',
    copy:
      'The Calyx has a open, step-through frame. It is easy to mount with a bag on your back and easy to ride in a skirt or a suit. The rear rack carries 27 kg without a wobble.',
    highlights: [
      'Step-through frame, 27 kg rear rack.',
      'Belt drive — no oil, no chain marks.',
      'Front basket mount on the head tube.',
    ],
    specs: [
      ['Range', '105 km'],
      ['Weight', '18.2 kg'],
      ['Motor', '250 W rear hub'],
      ['Battery', '500 Wh'],
      ['Frame', 'Alloy 6061'],
      ['Charge time', '3.5 h'],
    ],
    colors: [
      { name: 'Night', value: '#2b2b26' },
      { name: 'Signal Yellow', value: '#ffd400' },
      { name: 'Stone', value: '#c9c3b2' },
    ],
  },
  {
    id: 'anemos',
    name: 'ZYRO Anemos 10',
    series: 'Road',
    year: '2025',
    price: '$3,600',
    frameColor: '#e7e2cf',
    angle: -0.4,
    tag: 'Endurance',
    tagline: 'All-day comfort with power on demand.',
    copy:
      'The Anemos is a long-distance road bike. The riding position is relaxed, the tyres are wider and the motor is quiet. It is the bike for a full day out, not an hour of effort.',
    highlights: [
      'Relaxed road geometry for long days.',
      '32 mm tyres on tubeless-ready rims.',
      'Motor and battery fit inside the frame.',
    ],
    specs: [
      ['Range', '135 km'],
      ['Weight', '13.6 kg'],
      ['Motor', '250 W mid-drive'],
      ['Battery', '580 Wh'],
      ['Frame', 'Alloy 6061'],
      ['Charge time', '3.5 h'],
    ],
    colors: [
      { name: 'Chalk', value: '#e7e2cf' },
      { name: 'Signal Yellow', value: '#ffd400' },
      { name: 'Night', value: '#2b2b26' },
    ],
  },
  {
    id: 'redox',
    name: 'ZYRO Redox 10',
    series: 'Road',
    year: '2025',
    price: '$5,900',
    frameColor: '#3d3d34',
    angle: 0.25,
    tag: 'Aero',
    tagline: 'Cut the wind, keep the silence.',
    copy:
      'The Redox is the fastest bike we make. Tube shapes are tuned for a head wind, the battery sits behind the seat tube and the cockpit is a single carbon piece. It is quiet at 45 km/h.',
    highlights: [
      'Aero tube set, hidden battery.',
      'One-piece carbon cockpit.',
      'Deep-section wheels as standard.',
    ],
    specs: [
      ['Range', '145 km'],
      ['Weight', '11.8 kg'],
      ['Motor', '250 W mid-drive'],
      ['Battery', '520 Wh'],
      ['Frame', 'Carbon'],
      ['Charge time', '3 h'],
    ],
    colors: [
      { name: 'Graphite', value: '#3d3d34' },
      { name: 'Signal Yellow', value: '#ffd400' },
      { name: 'Bone', value: '#efe9d2' },
    ],
  },
  {
    id: 'xenos',
    name: 'ZYRO Xenos 12',
    series: 'Gravel',
    year: '2026',
    price: '$4,300',
    frameColor: '#6f6f66',
    angle: -0.15,
    tag: 'Gravel',
    tagline: 'A weekend bag and a full battery.',
    copy:
      'The Xenos is the touring side of the range. Longer rear stays, three sets of mounts and a frame that stays calm when the road turns to track. Pack it and leave on Friday.',
    highlights: [
      'Three bottle mounts and rack points.',
      'Calm handling with a loaded rear rack.',
      'Wide, fast-rolling gravel tyres.',
    ],
    specs: [
      ['Range', '160 km'],
      ['Weight', '17.1 kg'],
      ['Motor', '250 W mid-drive'],
      ['Battery', '720 Wh'],
      ['Frame', 'Alloy 6061'],
      ['Charge time', '4 h'],
    ],
    colors: [
      { name: 'Graphite', value: '#6f6f66' },
      { name: 'Sand', value: '#c9c3b2' },
      { name: 'Signal Yellow', value: '#ffd400' },
    ],
  },
]

export const series = ['All', 'City', 'Road', 'Gravel']

export const showcaseModels = bikes.slice(0, 3)

export const stories = [
  {
    id: 'quiet-city',
    title: 'Nine city routes that skip the traffic',
    category: 'Ride guides',
    readTime: '6 min',
    date: 'March 2026',
    excerpt:
      'Nine short loops through Rotterdam and Amsterdam that stay off the main roads. Each one ends at a coffee counter.',
    body: 'We rode every street in this guide twice, once at rush hour and once at noon. The rule was simple: no road where a bus overtakes you below one metre.',
  },
  {
    id: 'climb',
    title: 'How to climb on an electric bike',
    category: 'Technique',
    readTime: '4 min',
    date: 'February 2026',
    excerpt:
      'Power does not replace gearing. A short guide to cadence, support levels and when to drop a chainring.',
    body: 'Most riders climb in gear that is one step too hard. The motor covers the mistake for a week, then the knee tells the story.',
  },
  {
    id: 'design',
    title: 'The quiet bike: a note on design',
    category: 'Design',
    readTime: '5 min',
    date: 'January 2026',
    excerpt:
      'Why we hide the battery, round the welds and remove every screen from the handlebar.',
    body: 'A bike should tell you how fast you go by the wind, not by a number. We removed the display in 2022 and sales did not move.',
  },
  {
    id: 'gravel-weekend',
    title: 'A gravel weekend in the Veluwe',
    category: 'Ride guides',
    readTime: '8 min',
    date: 'December 2025',
    excerpt:
      'Two days, 180 kilometres and one battery. Where to sleep, what to carry and where the coffee is good.',
    body: 'The route leaves Apeldoorn on Friday evening and returns before lunch on Sunday. Take the larger battery and a spare tube.',
  },
]

export const values = [
  ['Quiet', 'No screens, no beeps. A bike should not shout.'],
  ['Repairable', 'Standard parts. Any good workshop can service a ZYRO.'],
  ['Built to last', 'Ten-year frame warranty on every model.'],
]

export const milestones = [
  ['2016', 'Two frames, one workshop, Rotterdam.'],
  ['2019', 'The first Z1 leaves the line. 400 bikes in a year.'],
  ['2022', 'The display goes. The battery hides in the tube.'],
  ['2026', 'Seven models, twelve countries, one workshop.'],
]

export const faqs = [
  [
    'How far can I ride on one charge?',
    'Between 105 and 160 km, depending on the model, the support level and the hills. The Z1 does 120 km in normal use.',
  ],
  [
    'Can I service the bike myself?',
    'Yes. Every ZYRO uses standard bearings, cables and brake parts. The motor and battery need a dealer for the first five years.',
  ],
  [
    'Do you ship outside Europe?',
    'We ship to the EU, the UK, Norway and Switzerland. Other countries are possible — ask us first.',
  ],
  [
    'What is the warranty?',
    'Ten years on the frame, four years on the motor and battery, two years on all other parts.',
  ],
]
