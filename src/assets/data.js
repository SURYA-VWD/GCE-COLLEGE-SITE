// ─── REAL IMAGES FROM GCEE.AC.IN ────────────────────────────────────────────
const BASE = 'https://www.gcee.ac.in'

export const IMG = {
  // Sliders / Hero
  birdView:      `${BASE}/assets/img/sliders/layer/CollegeBirdView.jpeg`,
  nammaGCEE:     `${BASE}/assets/img/sliders/layer/NammaGCEE2.jpeg`,
  heroBg:        `${BASE}/assets/img/sliders/layer/bg1.jpg`,
  auditorium:    `${BASE}/assets/img/sliders/layer/Auditorium1.jpeg`,
  foreignLab:    `${BASE}/assets/img/sliders/layer/ForeignLanLab.jpeg`,
  indoorStadium: `${BASE}/assets/img/sliders/layer/IndoorStadiumInnerView.jpeg`,
  hostelBg:      `${BASE}/assets/img/sliders/layer/bg8.jpg`,
  // About / Blog
  overview:      `${BASE}/assets/img/blog/img2.jpg`,
  gallery4:      `${BASE}/assets/img/blog/img4.jpg`,
  campusEvent:   `${BASE}/assets/img/blog/img7.jpg`,
  studentClub:   `${BASE}/assets/img/blog/img8.jpg`,
  nss:           `${BASE}/assets/img/blog/img21.jpg`,
  topPerformers: `${BASE}/assets/img/blog/img11.jpg`,
  hostels:       `${BASE}/assets/img/blog/img12.jpg`,
  icc:           `${BASE}/assets/img/blog/ICC.jpg`,
  tpCell:        `${BASE}/assets/img/blog/TPCell.jpg`,
  // Events
  creative1:     `${BASE}/Events/CreativeThinking4.jpeg`,
  creative2:     `${BASE}/Events/CreativeThinking3.jpeg`,
  hostelStone:   `${BASE}/Events/StoneLaying1.jpeg`,
  labStone:      `${BASE}/Events/StoneLaying2.jpeg`,
  inauguration1: `${BASE}/Events/BuildingInauguration1.jpeg`,
  inauguration2: `${BASE}/Events/InaugurationCeremony1.jpeg`,
  vidiyal1:      `${BASE}/Events/Vidiyal1.jpeg`,
  vidiyal2:      `${BASE}/Events/Vidiyal2.jpeg`,
  // Recruiter logos
  logo: {
    cts:          `${BASE}/assets/img/companylogo/cts.png`,
    zoho:         `${BASE}/assets/img/companylogo/zohocorp.png`,
    tcs:          `${BASE}/assets/img/companylogo/tcs.png`,
    techM:        `${BASE}/assets/img/companylogo/techmahindra.png`,
    tafe:         `${BASE}/assets/img/companylogo/tafe.png`,
    polaris:      `${BASE}/assets/img/companylogo/polaris.png`,
    nokia:        `${BASE}/assets/img/companylogo/nokia.png`,
    infosys:      `${BASE}/assets/img/companylogo/infosys.png`,
    ibm:          `${BASE}/assets/img/companylogo/ibm.png`,
    hcl:          `${BASE}/assets/img/companylogo/hcl.gif`,
    css:          `${BASE}/assets/img/companylogo/css.png`,
    capgemini:    `${BASE}/assets/img/companylogo/capgemini.png`,
    cadence:      `${BASE}/assets/img/companylogo/cadence.png`,
    hexaware:     `${BASE}/assets/img/companylogo/Hexa.png`,
  },
}

// ─── HERO SLIDES ─────────────────────────────────────────────────────────────
export const HERO_SLIDES = [
  {
    img: IMG.birdView,
    eyebrow: 'Est. 1984 · Erode, Tamil Nadu',
    headline: ['Forge Your Future', 'in Engineering'],
    sub: 'Government College of Engineering, Erode — a premier institution affiliated to Anna University, Chennai, shaping technical leaders since 1984 on a 200-acre campus.',
  },
  {
    img: IMG.auditorium,
    eyebrow: 'World-Class Infrastructure',
    headline: ['Spaces That', 'Inspire Excellence'],
    sub: 'Modern auditorium, state-of-the-art laboratories, foreign language lab, indoor stadium, and advanced research facilities — all within a lush green campus.',
  },
  {
    img: IMG.indoorStadium,
    eyebrow: 'Holistic Development',
    headline: ['Beyond Books,', 'Beyond Boundaries'],
    sub: 'Championship sports, 20+ student clubs, NSS community service, cultural festivals, and entrepreneurship development — cultivating well-rounded engineers.',
  },
]

// ─── STATS ───────────────────────────────────────────────────────────────────
export const STATS = [
  { num: '1984',   label: 'Established' },
  { num: '200+',   label: 'Acre Campus' },
  { num: '3,200+', label: 'Students' },
  { num: '8 UG',   label: '2 PG Programs' },
  { num: '92%',    label: 'Placement Rate' },
  { num: '₹38.5L', label: 'Highest Package' },
]

// ─── DEPARTMENTS ─────────────────────────────────────────────────────────────
export const DEPARTMENTS = [
  { code: 'CSE',   name: 'Computer Science & Engineering',       intake: 120, pg: true,  icon: '⟨/⟩', url: 'https://www.gcee.ac.in/cse.php' },
  { code: 'ECE',   name: 'Electronics & Communication Engg.',    intake: 60,  pg: false, icon: '⟴',   url: 'https://www.gcee.ac.in/ece.php' },
  { code: 'EEE',   name: 'Electrical & Electronics Engg.',       intake: 60,  pg: false, icon: '⚡',   url: 'https://www.gcee.ac.in/eee.php' },
  { code: 'MECH',  name: 'Mechanical Engineering',               intake: 60,  pg: false, icon: '⚙',   url: 'https://www.gcee.ac.in/mech.php' },
  { code: 'CIVIL', name: 'Civil Engineering',                    intake: 60,  pg: true,  icon: '⬡',   url: 'https://www.gcee.ac.in/civil.php' },
  { code: 'IT',    name: 'Information Technology',               intake: 60,  pg: false, icon: '◈',   url: 'https://www.gcee.ac.in/it.php' },
  { code: 'AUTO',  name: 'Automobile Engineering',               intake: 60,  pg: false, icon: '◎',   url: 'https://www.gcee.ac.in/automobile.php' },
  { code: 'CSD',   name: 'CSE (Data Science)',                   intake: 60,  pg: false, icon: '∑',   url: 'https://www.gcee.ac.in/cse-ds.php' },
]

// ─── FACILITIES ───────────────────────────────────────────────────────────────
export const FACILITIES = [
  { title: 'Central Library',       img: IMG.overview,      desc: '60,000+ books, digital journals, NPTEL access, reading halls open daily.',         tags: ['60K+ Books', 'e-Resources', 'DELNET'] },
  { title: 'Auditorium',            img: IMG.auditorium,    desc: 'Modern 1000-seat air-conditioned auditorium with advanced AV systems.',              tags: ['1000 Seats', 'AV Systems', 'AC'] },
  { title: 'Indoor Stadium',        img: IMG.indoorStadium, desc: 'Championship indoor sports facility with badminton, basketball and fitness zone.',   tags: ['Multi-Sport', 'Fitness', 'Tournaments'] },
  { title: 'Foreign Language Lab',  img: IMG.foreignLab,    desc: 'Digital language lab for German, French and Japanese proficiency training.',         tags: ['3 Languages', 'Digital', 'Proficiency'] },
  { title: 'Hostels',               img: IMG.hostelBg,      desc: 'Separate Boys, Girls and PG hostels with mess, Wi-Fi, 24/7 security.',               tags: ['3 Hostels', 'Wi-Fi', 'Mess'] },
  { title: 'Student Clubs',         img: IMG.studentClub,   desc: '20+ active technical and cultural clubs driving innovation and leadership.',         tags: ['20+ Clubs', 'NSS', 'Leadership'] },
]

// ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  { student: 'V. Krishnamoorthy', dept: 'CSE', company: 'Sierra Support Centre', pkg: '₹38.5 LPA', city: 'Coimbatore', year: 2025 },
  { student: 'R. Gowtham',        dept: 'ECE', company: 'Cadence Design Systems', pkg: '₹20.49 LPA', city: 'Bengaluru',  year: 2025 },
  { student: 'C. Sahana Priya',   dept: 'ECE', company: 'Cadence Design Systems', pkg: '₹20.49 LPA', city: 'Bengaluru',  year: 2025 },
]

// ─── GALLERY ──────────────────────────────────────────────────────────────────
export const GALLERY = [
  { src: IMG.birdView,      caption: 'Aerial Campus View',             span: 'col-span-2 row-span-2' },
  { src: IMG.auditorium,    caption: 'Modern Auditorium',              span: '' },
  { src: IMG.indoorStadium, caption: 'Indoor Stadium',                 span: '' },
  { src: IMG.nammaGCEE,     caption: 'Namma GCEE',                     span: '' },
  { src: IMG.foreignLab,    caption: 'Foreign Language Lab',           span: '' },
  { src: IMG.creative1,     caption: 'Creative Thinking Workshop',     span: '' },
  { src: IMG.vidiyal1,      caption: 'Kalaikkuyil Tamil Peravai',      span: '' },
  { src: IMG.hostelStone,   caption: 'New Hostel Foundation Ceremony', span: '' },
  { src: IMG.inauguration1, caption: 'Academic Building Inauguration', span: '' },
]

// ─── RECRUITERS ───────────────────────────────────────────────────────────────
export const RECRUITERS = [
  { name: 'TCS',          logo: IMG.logo.tcs      },
  { name: 'Infosys',      logo: IMG.logo.infosys  },
  { name: 'Zoho',         logo: IMG.logo.zoho     },
  { name: 'Cognizant',    logo: IMG.logo.cts      },
  { name: 'Capgemini',    logo: IMG.logo.capgemini},
  { name: 'IBM',          logo: IMG.logo.ibm      },
  { name: 'HCL',          logo: IMG.logo.hcl      },
  { name: 'Cadence',      logo: IMG.logo.cadence  },
  { name: 'Tech Mahindra',logo: IMG.logo.techM    },
  { name: 'Nokia',        logo: IMG.logo.nokia    },
  { name: 'Hexaware',     logo: IMG.logo.hexaware },
  { name: 'Polaris',      logo: IMG.logo.polaris  },
  { name: 'TAFE',         logo: IMG.logo.tafe     },
  { name: 'CSS Corp',     logo: IMG.logo.css      },
]

// ─── NEWS ────────────────────────────────────────────────────────────────────
export const NEWS = [
  { date: 'Mar 2025', cat: 'Placement',     title: 'V. Krishnamoorthy Placed at Sierra Support Centre — ₹38.5 LPA', body: 'Outstanding achievement by our CSE student, securing one of the highest-ever campus placement packages at GCEE.' },
  { date: 'Feb 2025', cat: 'Placement',     title: 'Two Students Land ₹20.49 LPA at Cadence Design Systems', body: 'R. Gowtham and C. Sahana Priya (ECE) secured prestigious positions at Cadence Design Systems, Bengaluru.' },
  { date: 'Jan 2025', cat: 'Announcement',  title: 'Startup TN Pre-Incubation Centre — Applications Open', body: 'GCEE invites applications for incubation positions at the Startup TN Pre-Incubation Centre to foster student entrepreneurship.' },
  { date: 'Jul 2025', cat: 'Event',         title: '2000 Batch Silver Jubilee Meet — July 12, 2025', body: 'Alumni of the 2000 graduating batch are invited to attend the Silver Jubilee Reunion on the GCEE campus.' },
]
