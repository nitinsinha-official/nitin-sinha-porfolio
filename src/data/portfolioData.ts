export type PortfolioMode = "recruiter" | "friend";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const withBase = (path: string) => `${BASE_PATH}${path}`;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PolaroidPhoto {
  id: string;
  src: string;
  captionPro: string;
  captionFun: string;
  date: string;
  rotation: number;
}

export interface LifeChapter {
  id: "school" | "home" | "friends" | "college";
  label: string;
  tag: string;
  proTitle: string;
  funTitle: string;
  proStory: string;
  funStory: string;
  lessonPro: string;
  lessonFun: string;
  photos: PolaroidPhoto[];
}

export type SkillCategory =
  | "All"
  | "Tech & Web"
  | "3D Modeling"
  | "Game Dev"
  | "Academic & Learning"
  | "Sports"
  | "Cultural";

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, "All">;
  proNote: string;
  funNote: string;
  proofBadge: string;
}

export interface LabModel {
  id: string;
  name: string;
  subtitle: string;
  type: "sports-car" | "mech-core" | "cyber-cube";
  /**
   * Drop your exported Blender .glb file into /public/models/
   * and set glbPath (e.g., "/models/gt-concept.glb").
   * When glbPath is null, the viewer renders the procedural Three.js mesh.
   */
  glbPath: string | null;
  polyCount: string;
  renderEngine: string;
  notes: string;
}

export interface LabProject {
  id: string;
  title: string;
  tag: string;
  year: string;
  proSummary: string;
  funSummary: string;
  stack: string[];
}

export type WebProjectCategory = "All" | "Websites" | "Mobile Apps";

export interface WebProjectCaseStudy {
  role: string;
  timeline: string;
  location: string;
  architecture: string[];
  problem: string;
  solution: string;
  metrics: { label: string; value: string }[];
  deepDives: { number: string; title: string; challenge: string; solution: string; impact: string }[];
  deliverables: string[];
  extraLinks?: { label: string; url: string }[];
}

export interface WebProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<WebProjectCategory, "All">;
  client: string;
  year: string;
  status: string;
  /**
   * Drop your website or app screenshot into /public/images/projects/
   * and set image (e.g. "/images/projects/my-app.jpg").
   * Leave as null to show the clean editorial frame placeholder.
   */
  image: string | null;
  previewBg?: string;
  imageFit?: "contain" | "cover";
  proSummary: string;
  funSummary: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  caseStudy?: WebProjectCaseStudy;
}

export const SITE_META = {
  name: "Nitin Sinha",
  wordmark: "Nitin.",
  role: "Co-Founder, LeoVantage Web Studio",
  location: "Durg / Bhilai, Chhattisgarh",
  coordinates: "21.1904° N, 81.2849° E",
  college: "B.Tech CSE · 1st Sem · CSIT Durg (CSVTU Bhilai)",
  portraitPath: withBase("/nitin-cutout.png"),
  email: "nitinsinhacsit@gmail.com",
  phones: ["6265946072", "6264972400"],
  instagramHandle: "@nitinsinha.official",
  instagramUrl: "https://instagram.com/nitinsinha.official",
  agencyDomain: "leovantagewebstudio.com",
  agencyUrl: "https://leovantagewebstudio.com",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "lab", label: "3D Lab", href: "#lab" },
  { id: "leovantage", label: "LeoVantage", href: "#leovantage" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_DATA = {
  proHeadline: "Crafting tactile web experiences, 3D worlds & interactive games.",
  funHeadline: "Building cool websites by day, crashing Blender viewports by night.",
  proSub: "Co-Founder at LeoVantage Web Studio & B.Tech CSE Freshman at CSIT Durg.",
  funSub: "1st-sem CSE student who somehow runs a web studio, models cars in Blender, and refuses to sleep before 2 AM.",
  currently: {
    learning: "Game Dev & Unity / Godot",
    building: "LeoVantage client web projects",
    watching: "Documentary essays & tech commentary",
  },
  currentlyFun: {
    learning: "How to center a div & rig a 3D car suspension",
    building: "LeoVantage sites + questionable 3D prototypes",
    watching: "45-min video essays instead of studying Maths",
  },
  tickerRoles: [
    "Co-Founder · LeoVantage",
    "3D Artist (Blender)",
    "Aspiring Game Dev",
    "B.Tech CSE Student",
    "CSIT Durg · CSVTU",
    "Interactive Web Builder",
  ],
};

export const ABOUT_ME_DATA = {
  eyebrow: "About Me · The Person Behind the Work",
  proHeadline: "Engineer, Co-Founder & 3D Creator building things people actually use.",
  funHeadline: "1st-Sem CSE student by morning, Co-Founder & 3D tinkerer by night.",
  proParagraphs: [
    "I’m Nitin Sinha — a 1st-semester B.Tech Computer Science & Engineering student at CSIT Durg (CSVTU Bhilai) and Co-Founder & Product Head at LeoVantage Web Studio.",
    "I don’t wait for semesters to finish before building real things. Alongside my core CS fundamentals in C, Python, and Engineering Mathematics, I architect and ship production websites, cross-platform mobile apps, custom CMS/ERP dashboards, and interactive 3D web experiences.",
    "Outside client work, I spend my time in Blender modeling hard-surface automotive builds and experimenting with 3D game physics in Unity and Godot — combining technical engineering with visual craft.",
  ],
  funParagraphs: [
    "I’m Nitin Sinha — currently surviving 1st-semester Engineering Maths at CSIT Durg while co-running LeoVantage Web Studio and modeling widebody cars in Blender.",
    "My daily routine is basically switching between C lab assignments, shipping real websites & Android apps for clients, and tweaking 3D lighting at 2 AM with a cup of chai.",
    "Whether it’s a React web app, an ESP32 RFID hardware sync, or a 3D Hoonicorn render, I just love turning wild ideas into something real you can click, rotate, and use.",
  ],
  quickFacts: [
    { label: "Role", value: "Co-Founder & Product Head · LeoVantage" },
    { label: "Education", value: "B.Tech CSE (1st Sem) · CSIT Durg (CSVTU)" },
    { label: "Interests", value: "Web & App Dev · Blender 3D · Game Dev" },
    { label: "Based In", value: "Durg / Bhilai, Chhattisgarh, India" },
  ],
  pillars: [
    {
      number: "01",
      title: "Build Real Things Early",
      descPro: "Learning fundamentals in college while shipping production software for real users and businesses.",
      descFun: "Why wait for final year when you can ship real apps in 1st semester?",
    },
    {
      number: "02",
      title: "Design Meets Engineering",
      descPro: "Bridging editorial UI craft, tactile motion, and clean TypeScript/React architecture.",
      descFun: "Making code look as good as it runs — zero boring templates allowed.",
    },
    {
      number: "03",
      title: "3D & Interactive Worlds",
      descPro: "Bringing Blender hard-surface modeling and WebGL directly into modern web experiences.",
      descFun: "If a website lets you spin a 3D car on the page, it’s already a good day.",
    },
  ],
  quotePro: "Consistency and curiosity compound faster than any shortcut.",
  quoteFun: "Good chai, clean topology, and shipping before the deadline.",
};

export const LIFE_CHAPTERS: LifeChapter[] = [
  {
    id: "school",
    label: "School Life",
    tag: "CH. 01 · FOUNDATION",
    proTitle: "Where curiosity met the keyboard.",
    funTitle: "Backbench sketches & computer lab raids.",
    proStory:
      "School was where I first realized I loved making things from scratch — from science fair models and stage presentations to tinkering with basic HTML and graphic layouts after class.",
    funStory:
      "Half my school notebooks were filled with car silhouettes and random game UI ideas. Whenever the computer lab period started, we’d finish the assignment in 5 minutes just to experiment with animations.",
    lessonPro: "Curiosity compounds when you build small things consistently.",
    lessonFun: "Always save your project before the school bell rings (learned the hard way).",
    photos: [
      {
        id: "sch-1",
        src: "/images/polaroid-school-1.svg",
        captionPro: "Early design & science exhibition days",
        captionFun: "Pretending our cardboard model was NASA-grade",
        date: "2021",
        rotation: -3,
      },
      {
        id: "sch-2",
        src: "/images/polaroid-school-2.svg",
        captionPro: "First HTML & graphics experiments",
        captionFun: "Discovered CSS marquee and felt like a hacker",
        date: "2023",
        rotation: 2.5,
      },
    ],
  },
  {
    id: "home",
    label: "Home Life",
    tag: "CH. 02 · ROOTS & ROUTINE",
    proTitle: "Grounded discipline, late-night deep work.",
    funTitle: "Chai, loud mechanical keys & Blender renders.",
    proStory:
      "Home in Durg-Bhilai keeps me anchored. Between morning family routines and late-night studio sprints, I’ve built a quiet workspace where ideas turn into shipped client sites and 3D assets.",
    funStory:
      "My family thinks I’m either coding a rocket or playing games — usually it’s just Blender rendering a single car bumper at 100% CPU fan speed while I sip evening chai.",
    lessonPro: "A calm environment and consistent daily habits beat bursts of motivation.",
    lessonFun: "Never run Cycles render on CPU when dinner is ready — the fan sounds like an airport.",
    photos: [
      {
        id: "home-1",
        src: "/images/polaroid-home-1.svg",
        captionPro: "Late-night desk setup & sketchbook",
        captionFun: "2 AM studio fuel: chai + lo-fi + 47 browser tabs",
        date: "2025",
        rotation: 2,
      },
      {
        id: "home-2",
        src: "/images/polaroid-home-2.svg",
        captionPro: "Weekend concept & wireframe sessions",
        captionFun: "Drawing wireframes on random receipts",
        date: "2026",
        rotation: -2.5,
      },
    ],
  },
  {
    id: "friends",
    label: "Friend Circle",
    tag: "CH. 03 · THE CREW",
    proTitle: "Collaborators, critics, and day-one supporters.",
    funTitle: "Zero filter, maximum chaos, unconditional hype.",
    proStory:
      "My close circle keeps me sharp — whether we’re brainstorming LeoVantage client pitches, testing early game builds, or unwinding on the sports ground after exams.",
    funStory:
      "The group chat is 40% memes, 30% 'bhai chai peene chale?', and 30% honest brutal feedback on my latest 3D render. If a design survives the boys' group chat, it's ready for clients.",
    lessonPro: "Surround yourself with people who celebrate your wins and challenge your craft.",
    lessonFun: "Never share an unfinished UI in the group chat unless you want 12 roast stickers in 4 seconds.",
    photos: [
      {
        id: "fr-1",
        src: "/images/polaroid-friends-1.svg",
        captionPro: "Post-match evening hangouts",
        captionFun: "Debating who actually carried the cricket match",
        date: "2025",
        rotation: -3.5,
      },
      {
        id: "fr-2",
        src: "/images/polaroid-friends-2.svg",
        captionPro: "Brainstorming LeoVantage & side projects",
        captionFun: "Two laptops, one power strip, infinite ideas",
        date: "2026",
        rotation: 3,
      },
    ],
  },
  {
    id: "college",
    label: "College Life",
    tag: "CH. 04 · CSIT DURG",
    proTitle: "B.Tech CSE 1st Sem — building fundamentals while shipping.",
    funTitle: "C programming labs, Engineering Maths & campus sprints.",
    proStory:
      "Currently in my 1st Semester of B.Tech Computer Science & Engineering at CSIT Durg (CSVTU Bhilai). Balancing foundational C/Python coursework and Engineering Maths alongside real-world agency work at LeoVantage.",
    funStory:
      "Running a web studio while trying to figure out matrices in Engineering Maths I and debugging missing semicolons in C lab. Still haven't missed a deadline (yet).",
    lessonPro: "Strong CS fundamentals make creative engineering dramatically faster.",
    lessonFun: "A missing semicolon in C hurts way more than a failed CSS grid.",
    photos: [
      {
        id: "col-1",
        src: "/images/polaroid-college-1.svg",
        captionPro: "CSIT Durg · B.Tech CSE 1st Sem",
        captionFun: "Survived the first 9 AM lab with caffeine",
        date: "2026",
        rotation: 2.5,
      },
      {
        id: "col-2",
        src: "/images/polaroid-college-2.svg",
        captionPro: "Coding labs, Python & C fundamentals",
        captionFun: "Writing 'Hello World' like it's a startup pitch",
        date: "2026",
        rotation: -2,
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  "All",
  "Tech & Web",
  "3D Modeling",
  "Game Dev",
  "Academic & Learning",
  "Sports",
  "Cultural",
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: "nextjs-react",
    name: "React & Next.js",
    category: "Tech & Web",
    proNote: "Architecting fast, responsive editorial websites and client web apps with clean component systems.",
    funNote: "Turning Figma fever dreams into smooth interactive sites without breaking prod.",
    proofBadge: "LeoVantage Client Sites",
  },
  {
    id: "motion-gsap",
    name: "Framer Motion & GSAP",
    category: "Tech & Web",
    proNote: "Choreographing tactile spring physics, scroll-triggered reveals, and micro-interactions.",
    funNote: "Making buttons feel so bouncy you actually want to click them twice.",
    proofBadge: "Interactive Motion Systems",
  },
  {
    id: "tailwind-ui",
    name: "Tailwind CSS & UI Craft",
    category: "Tech & Web",
    proNote: "Editorial typography, grid discipline, and custom design tokens that avoid generic templates.",
    funNote: "Zero neon purple gradients allowed in this house.",
    proofBadge: "Editorial Design Systems",
  },
  {
    id: "blender-modeling",
    name: "Blender 3D Modeling",
    category: "3D Modeling",
    proNote: "Hard-surface modeling, clean topology, studio lighting, and Cycles/Eevee look-dev.",
    funNote: "Extrude, bevel, Ctrl+Z 40 times, repeat until the car silhouette looks mean.",
    proofBadge: "Hard-Surface & Car Renders",
  },
  {
    id: "glb-web3d",
    name: "Three.js & .glb Pipelines",
    category: "3D Modeling",
    proNote: "Optimizing Blender exports for real-time WebGL viewports with interactive camera controls.",
    funNote: "Squeezing high-poly meshes into browser-friendly .glb files.",
    proofBadge: "Live Web 3D Viewer",
  },
  {
    id: "gamedev-engines",
    name: "Unity & Godot Prototyping",
    category: "Game Dev",
    proNote: "Exploring 3D vehicle physics, camera rigs, and core gameplay loops in Unity and Godot.",
    funNote: "Making 3D cars drift and occasionally launch into orbit.",
    proofBadge: "3D Car Game Prototypes",
  },
  {
    id: "c-python",
    name: "C & Python Fundamentals",
    category: "Academic & Learning",
    proNote: "1st-semester CSE coursework: memory logic in C, problem-solving and scripting in Python.",
    funNote: "Pointer arithmetic and late-night lab file submissions.",
    proofBadge: "CSIT Durg Lab Coursework",
  },
  {
    id: "eng-maths",
    name: "Engineering Maths & Logic",
    category: "Academic & Learning",
    proNote: "Linear algebra, calculus, and spatial math that directly power 3D transforms and shaders.",
    funNote: "Turns out matrices in Maths class are actually useful in 3D rotation.",
    proofBadge: "CSVTU Semester I",
  },
  {
    id: "sports-team",
    name: "Cricket & Athletics",
    category: "Sports",
    proNote: "Competitive team spirit, stamina, and staying sharp outside the screen.",
    funNote: "Evening turf sessions where every delivery is treated like a World Cup final.",
    proofBadge: "Campus & Local Matches",
  },
  {
    id: "cultural-stage",
    name: "Stage & Cultural Events",
    category: "Cultural",
    proNote: "Public speaking, event coordination, and visual storytelling for college fests.",
    funNote: "Hype-man energy and last-minute stage poster designs.",
    proofBadge: "College Fest Participation",
  },
];

export const LAB_MODELS: LabModel[] = [
  {
    id: "hoonicorn-rtr",
    name: "Hoonicorn · Ken Block RTR",
    subtitle: "Widebody Mustang · 35 PBR Materials & 19 Embedded Textures",
    type: "sports-car",
    glbPath: withBase("/models/hoonicorn/Hoonicorn_Ken_Block.glb"),
    polyCount: "35 Materials · 19 Textures",
    renderEngine: "Blender glTF 2.0 / PBR",
    notes: "Full Hoonicorn Mustang RTR widebody build exported from Blender with 35 PBR materials and 19 embedded texture maps.",
  },
  {
    id: "mech-core",
    name: "Gyro-Core Assembly",
    subtitle: "Hard-Surface Mechanical Study",
    type: "mech-core",
    glbPath: null, // Drop "/models/mech-core.glb" here once exported from Blender
    polyCount: "8.6k tris (WebGL)",
    renderEngine: "Three.js PBR",
    notes: "Nested gimbal rings testing metallic roughness contrast and real-time wireframe overlay.",
  },
  {
    id: "cyber-cube",
    name: "Voxel Rig Node",
    subtitle: "Modular Game Asset",
    type: "cyber-cube",
    glbPath: null, // Drop "/models/voxel-rig.glb" here once exported from Blender
    polyCount: "4.1k tris (WebGL)",
    renderEngine: "Godot / WebGL Ready",
    notes: "Lightweight beveled prop designed for fast level-blocking in Godot and Unity.",
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "hoonicorn-build",
    title: "Hoonicorn: Widebody 3D Build",
    tag: "BLENDER 3D · AUTOMOTIVE",
    year: "2026",
    proSummary:
      "Custom Ken Block Hoonicorn Mustang RTR widebody 3D model prepared in Blender with 35 PBR materials, 19 embedded texture maps, twin-turbo intake detailing, and real-time glTF 2.0 WebGL export.",
    funSummary:
      "Built the iconic Hoonicorn widebody beast in Blender — 35 materials, 19 embedded textures, and way too much late-night rendering.",
    stack: ["Blender 4.x", "glTF 2.0 (.glb)", "35 PBR Materials"],
  },
  {
    id: "hard-surface",
    title: "Hard-Surface Automotive Studies",
    tag: "BLENDER 3D",
    year: "2025–26",
    proSummary:
      "Subdivision-surface modeling workflow focusing on clean edge flow, studio rim lighting, and crisp reflections.",
    funSummary:
      "Endless loop-cuts and studio HDRIs until the fender reflection hits just right.",
    stack: ["Blender 4.x", "Cycles", "Sub-D Topology"],
  },
  {
    id: "web-3d-embeds",
    title: "Interactive Product Viewports",
    tag: "WEBGL / R3F",
    year: "2026",
    proSummary:
      "Bringing lightweight .glb models into client websites for LeoVantage without sacrificing page speed.",
    funSummary:
      "Making 3D models run smoothly even on college hostel Wi-Fi.",
    stack: ["Three.js", "React Three Fiber", "glTF"],
  },
];

export const LEOVANTAGE_DATA = {
  name: "LeoVantage Web Studio",
  domain: "leovantagewebstudio.com",
  logo: withBase("/images/leovantage/logo.jpg"),
  roleBadge: "Co-Founder & Product Head",
  tagline: "Digital Product & Web Studio — Co-Founded by Nitin Sinha & Gulesh Patel.",
  shortBioPro:
    "I am a Co-Founder & Product Head at LeoVantage Web Studio. We design and engineer custom websites, UI/UX systems, and mobile apps for growing businesses — turning ideas into fast, reliable digital products.",
  shortBioFun:
    "Co-Founder & Product Head at LeoVantage! Built our own agency flagship site, interactive UI systems, and client web apps from scratch alongside Gulesh.",
  highlights: [
    { label: "My Role", value: "Co-Founder & Product Head" },
    { label: "Focus", value: "Frontend, Interactive UI & Product Craft" },
    { label: "Website", value: "leovantagewebstudio.com" },
  ],
  builtProjects: [
    {
      id: "leo-flagship",
      number: "01",
      title: "LeoVantage Flagship Web Platform",
      tag: "HERO & SHOWREEL UI",
      image: "/images/leovantage/leo-hero.jpg",
      description:
        "Designed and built the main LeoVantage landing experience, floating pill navigation, showreel preview frame, and responsive typography.",
      stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    },
    {
      id: "leo-services",
      number: "02",
      title: "Service Architecture & Cards",
      tag: "PRODUCT & UI SYSTEM",
      image: "/images/leovantage/leo-services.jpg",
      description:
        "Crafted the structured service showcase covering Custom Web Development, UI/UX Design, and Mobile Apps with clear timeline indicators.",
      stack: ["React", "Design Systems", "UI Craft"],
    },
    {
      id: "leo-workflow",
      number: "03",
      title: "Interactive 4-Step Client Workflow",
      tag: "PROCESS & TIMELINE",
      image: "/images/leovantage/leo-workflow.jpg",
      description:
        "Built the step-by-step 'How We Work' timeline (Discovery → Design → Build → Launch) with interactive step tracking and deliverable tags.",
      stack: ["Interactive UI", "GSAP / Motion", "UX Flow"],
    },
    {
      id: "leo-team",
      number: "04",
      title: "Founders & Studio Identity Page",
      tag: "BRAND & LEADERSHIP",
      image: "/images/leovantage/leo-team.jpg",
      description:
        "Developed the Founders & Team showcase highlighting leadership profiles, visual identity, and studio credibility.",
      stack: ["Brand UI", "Responsive Grid", "Next.js"],
    },
  ],
};

export const WEB_PROJECT_CATEGORIES: WebProjectCategory[] = [
  "All",
  "Websites",
  "Mobile Apps",
];

export const WEB_PROJECTS_DATA: WebProjectItem[] = [
  {
    id: "leovantage-agency-site",
    number: "01",
    title: "LeoVantage Web Studio",
    category: "Websites",
    client: "LeoVantage Web Studio · Technology & Digital Solutions",
    year: "2026",
    status: "Live in Production",
    image: withBase("/images/projects/leovantage-hero.jpg"),
    previewBg: "#2E155A",
    imageFit: "cover",
    proSummary:
      "Professional business website for an AI-first digital agency showcasing web development, custom applications, mobile solutions, UI/UX design, and digital transformation services through a unified online platform.",
    funSummary:
      "Our own AI-first agency platform — built from scratch to showcase our services, founders, 4-stage workflow, client reviews, and lead-generation system.",
    highlights: [
      "Complete agency website with landing page, founder profiles & business identity",
      "Six core service showcases covering AI websites, web & mobile apps, UI/UX, redesign & SEO",
      "Integrated consultation booking, WhatsApp communication & client review submission",
      "Structured four-stage development workflow, portfolio showcase & social integration",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "TypeScript", "Firebase", "Tailwind CSS"],
    liveUrl: "https://www.leovantagewebstudio.com/",
    caseStudy: {
      role: "Full-Stack Website Development, UI/UX Design, AI-First Digital Strategy & Business Operations",
      timeline: "Agency Platform",
      location: "Dongargaon, Chhattisgarh, India",
      architecture: [
        "01 Agency Landing Page",
        "02 Founder & Company Profiles",
        "03 Services Showcase",
        "04 Portfolio & Projects",
        "05 Client Reviews System",
        "06 Consultation & Lead Generation",
      ],
      problem:
        "Establishing trust and attracting potential clients requires more than simply having a website. Without a centralized platform, presenting multiple technical services, showcasing expertise, collecting client inquiries, and building credibility across channels becomes fragmented.",
      solution:
        "Developed a centralized agency website uniting the complete LeoVantage Web Studio identity — featuring a conversion-focused landing page, dedicated service sections, co-founder introductions, a four-stage development process, interactive client review submission, and a consultation booking form with direct WhatsApp & email integration.",
      metrics: [
        { label: "Core Digital Services", value: "06" },
        { label: "Process Stages", value: "04" },
        { label: "Unified Business Platform", value: "01" },
      ],
      deepDives: [
        {
          number: "01",
          title: "Professional Agency Identity & Positioning",
          challenge: "Building a credible digital identity that communicates capabilities and differentiates in a competitive market.",
          solution: "Created a structured landing experience highlighting the agency's AI-first approach, founders, and business-focused positioning.",
          impact: "A centralized professional identity for presenting the agency to potential clients.",
        },
        {
          number: "02",
          title: "Complete Digital Service & Workflow Showcase",
          challenge: "Communicating six technical services and the development journey without overwhelming visitors.",
          solution: "Organized six core services alongside a clear four-stage methodology: Discovery & Strategy, Design & Prototyping, AI-Enhanced Development, and Launch & Support.",
          impact: "Clear service discovery and a transparent project development journey.",
        },
        {
          number: "03",
          title: "Client Acquisition & Interactive Feedback",
          challenge: "Moving visitors smoothly from exploring services to booking consultations and trusting the studio.",
          solution: "Integrated a consultation booking form (service, budget, brief), direct WhatsApp links, and a client review submission interface with star ratings and photo upload.",
          impact: "Structured inquiry capture and dedicated social proof collection.",
        },
      ],
      deliverables: [
        "Complete LeoVantage Web Studio Business Website",
        "Professional Agency Landing Page & Brand Presentation",
        "Founder Profiles & Six Digital Service Showcases",
        "Portfolio, Recent Projects & Tech Stack Showcase",
        "Interactive Client Review Submission System",
        "Free Consultation Form, WhatsApp & Email Integration",
        "Privacy Policy & Terms of Service Pages",
      ],
    },
  },
  {
    id: "patel-institute-dongargaon",
    number: "02",
    title: "Patel Institute Dongargaon (PID)",
    category: "Websites",
    client: "Patel Institute Dongargaon · Education",
    year: "2026",
    status: "Live in Production",
    image: withBase("/images/projects/pid-hero.jpg"),
    previewBg: "#0F42A3",
    proSummary:
      "Complete 5-part digital ecosystem uniting the Next.js 16 institute website, centralized admin portal, Student & Parent Android apps, Gemini AI workflows, and ESP32 RFID smart attendance hardware.",
    funSummary:
      "Built an entire 5-part ed-tech ecosystem — website, admin panel, 2 live Play Store Android apps, Gemini AI routes, and ESP32 RFID hardware that syncs student card taps straight to Firebase.",
    highlights: [
      "Next.js 16 + React 19 public website, PWA & centralized Admin Portal",
      "2 live Android apps on Google Play (Student & Parent) sharing Firebase backend",
      "Custom ESP32 RFID firmware (PID_RFID_v7_3_LightningSync) + Gemini AI APIs",
    ],
    stack: ["Next.js 16", "React 19", "Firebase", "Gemini AI", "React Native", "ESP32 RFID"],
    liveUrl: "https://www.patelinstitutedgn.in/",
    caseStudy: {
      role: "Full-Stack Architecture, UI/UX, Mobile Apps & IoT Integration",
      timeline: "10–12 Weeks",
      location: "Dongargaon, Chhattisgarh",
      architecture: [
        "01 Public Website",
        "02 Admin Portal",
        "03 Student App",
        "04 Parent App",
        "05 ESP32 RFID Hardware",
      ],
      problem:
        "Managing classes from Class 2nd to 12th, B.Sc., Navodaya, Prayas, JEE, and NEET batches across paper attendance registers, disconnected phone messages, and manual parent updates created daily bottlenecks for faculty and left parents without real-time visibility.",
      solution:
        "Engineered a 5-part connected platform: a fast Next.js 16 public website, a centralized Admin Portal, dedicated Student & Parent Android apps (offline-capable with push alerts), Gemini AI-assisted test/attendance APIs, and custom ESP32 RFID firmware (PID_RFID_v7_3_LightningSync) syncing student taps directly to Firebase.",
      metrics: [
        { label: "Connected Platforms", value: "5" },
        { label: "Android Apps Shipped", value: "2" },
        { label: "Hardware Sync", value: "ESP32 RFID" },
      ],
      deepDives: [
        {
          number: "01",
          title: "Real-Time Physical-to-Cloud Attendance",
          challenge: "Attendance registers were slow and prone to missed parent notifications during busy batch shifts.",
          solution: "Engineered custom ESP32 RFID firmware with device heartbeat, OTA endpoints, and cached sync (/api/attendance/sync-rfid) connected straight to Firebase.",
          impact: "Tap-to-cloud attendance records with automated parent alert triggers.",
        },
        {
          number: "02",
          title: "Two Distinct Mobile User Journeys",
          challenge: "Students need study materials, PDFs, lectures, and tests; parents need clean attendance, notices, and performance views.",
          solution: "Built dedicated Student and Parent Android apps (in.patelinstitutedgn.studentapp & parentapp) sharing one cloud backend with custom notification sounds.",
          impact: "Focused, clutter-free experience for both audiences.",
        },
        {
          number: "03",
          title: "AI-Assisted Content & Test Workflows",
          challenge: "Manually drafting repetitive test checks and parent summaries consumed significant staff hours.",
          solution: "Integrated server-side Gemini AI routes (/api/gemini, /api/attendance/gemini) with scheduled absent-alert automation.",
          impact: "Faster academic workflows managed straight from the web portal.",
        },
      ],
      deliverables: [
        "SEO-Optimized Next.js 16 Institute Website & PWA",
        "Centralized Admin Panel (Courses, Toppers, Events, Notifications)",
        "Dedicated Android Student App (Lectures, PDFs, Tests, AI Helper)",
        "Dedicated Android Parent App (Attendance, Notices, Performance)",
        "ESP32 RFID Firmware & Device Management APIs (Heartbeat & OTA)",
        "Privacy Policy & Play Store Compliance Legal Pages",
      ],
      extraLinks: [
        {
          label: "PID Student App",
          url: "https://play.google.com/store/apps/details?id=in.patelinstitutedgn.studentapp",
        },
        {
          label: "PID Parent App",
          url: "https://play.google.com/store/apps/details?id=in.patelinstitutedgn.parentapp",
        },
      ],
    },
  },
  {
    id: "vastu-purush-erp",
    number: "03",
    title: "Vastu Purush / Vastutej Infratech",
    category: "Websites",
    client: "Vastutej Infratech · Construction & ERP",
    year: "2026",
    status: "Live in Production",
    image: null,
    proSummary:
      "Brand showcase website paired with a custom React 19 construction site management ERP for multi-site material ledgers, labour payouts, Recharts analytics, and one-click jsPDF billing.",
    funSummary:
      "Built a construction showcase website + full React 19 site management ERP so contractors can ditch messy paper registers for live Firebase ledgers and 1-click PDF bills.",
    highlights: [
      "Construction brand website + React 19 internal site management ERP",
      "Multi-site material & labour ledgers with Paid / Partial / Advance tracking",
      "Recharts financial analytics & one-click jsPDF AutoTable bill exports",
    ],
    stack: ["React 19", "Vite 8", "Firebase", "Recharts", "jsPDF + AutoTable"],
    liveUrl: "https://www.leovantagewebstudio.com/contact?project=vastu-purush&service=Custom%20Web%20Development",
    caseStudy: {
      role: "Web Showcase Design & Custom Construction ERP Development",
      timeline: "6–8 Weeks",
      location: "Maharashtra / India",
      architecture: [
        "01 Construction Brand Website",
        "02 Internal Site Management ERP",
        "03 PDF Billing Engine",
        "04 Visual Analytics",
      ],
      problem:
        "Construction contractors and site owners often lose track of cement/steel vendor advances, daily labour worker payouts, partial vs. paid bills, and true site-level costs when juggling paper notebooks and spreadsheets.",
      solution:
        "Built a premium public-facing brand website (Vastutej Infratech) alongside a dedicated React 19 Construction Management ERP connected to Firebase — tracking ongoing and completed sites, material ledgers, labour entries, payment modes (Cash, UPI, NEFT, Cheque), Recharts financial analytics, and instant jsPDF bill exports.",
      metrics: [
        { label: "Core ERP Modules", value: "5+" },
        { label: "Expense Categories", value: "Material & Labour" },
        { label: "Export Engine", value: "PDF Bills" },
      ],
      deepDives: [
        {
          number: "01",
          title: "Multi-Site Material & Labour Accounting",
          challenge: "Each site mixes vendor materials, contractor labour advances, partial settlements, and overheads.",
          solution: "Structured separate real-time Firebase collections for sites, material entries, labour entries, and direct bills with live advance/remaining balance computation.",
          impact: "Clear financial snapshot per site without manual Excel formulas.",
        },
        {
          number: "02",
          title: "Instant Printable Billing & Financial Visuals",
          challenge: "Owners needed ready-to-share PDF summaries and quick cost-breakdown charts on desktop and tablet.",
          solution: "Integrated jsPDF + jspdf-autotable for downloadable tabular bills and Recharts for live Material vs. Labour vs. Revenue comparison.",
          impact: "Professional client/contractor statements generated in one click.",
        },
      ],
      deliverables: [
        "Premium Construction Showcase Website (Residential, Commercial, Interior, Infra)",
        "Custom React 19 Site Management & ERP Dashboard",
        "Ongoing & Completed Sites Tracker with Progress & Contractors",
        "Material & Labour Expense Ledgers (Paid / Partial / Advance / Unpaid)",
        "Interactive Cost & Revenue Charts (Recharts)",
        "One-Click PDF Bill & Report Generator (jsPDF AutoTable)",
      ],
    },
  },
  {
    id: "architect-sohan-mali",
    number: "04",
    title: "Architect Sohan Mali",
    category: "Websites",
    client: "Architect Sohan Mali Studio · Architecture & Interior Design",
    year: "2026",
    status: "Live in Production",
    image: withBase("/images/projects/sohan-mali-hero.jpg"),
    imageFit: "cover",
    proSummary:
      "Luxury editorial architecture website powered by real-time Firebase sync and a custom Electron + Express + Cloudinary CMS panel supporting bilingual (Hindi & English) categories.",
    funSummary:
      "Rebuilt a luxury architecture studio website in React 18 + TypeScript with live Firebase sync and a custom .EXE desktop CMS so updates go live in real time without touching HTML.",
    highlights: [
      "Luxury editorial React 18 + TypeScript website with live Firebase onValue sync",
      "Custom Electron (.EXE) + Express + Cloudinary CMS panel with bilingual categories",
      "Unified assetUrl() resolver supporting 87+ legacy & cloud media assets",
    ],
    stack: ["React 18", "TypeScript", "Vite", "Firebase Realtime DB", "Electron", "Express.js", "Cloudinary"],
    liveUrl: "https://www.leovantagewebstudio.com/contact?project=sohan-mali-architect&service=Custom%20Web%20Development",
    caseStudy: {
      role: "Frontend Re-Architecture, Real-Time CMS Integration & Admin Tooling",
      timeline: "5–6 Weeks",
      location: "India",
      architecture: [
        "01 Editorial Public Website",
        "02 Custom Desktop CMS (.EXE)",
        "03 Serverless API (Vercel)",
        "04 Cloudinary Media Pipeline",
      ],
      problem:
        "The previous single-file ~99 KB static HTML site broke whenever new projects, categories, or testimonials were added — and its admin panel wrote to three separate places (local JSON, Firebase, and an old HTML publisher) causing live content drift.",
      solution:
        "Re-architected the public showcase into a strictly typed React 18 + TypeScript app that subscribes directly to Firebase Realtime Database (onValue), making every add, edit, or delete in the custom Electron/Express CMS appear instantaneously with zero manual HTML rebuilds.",
      metrics: [
        { label: "Media Assets Managed", value: "87+" },
        { label: "Initial Catalogue", value: "12+ Projects" },
        { label: "Publish Sync", value: "Real-Time" },
      ],
      deepDives: [
        {
          number: "01",
          title: "Eliminating CMS & Live Site Drift",
          challenge: "Previously, adding new featured cards or categories failed silently because the old DOM mutated fixed HTML nodes by index.",
          solution: "Replaced static DOM mutation with a single typed data contract (src/types/content.ts) and live Firebase onValue subscription rendering dynamic arrays.",
          impact: "Admin updates appear immediately on the live website with zero publish step.",
        },
        {
          number: "02",
          title: "Bilingual & Dynamic Category Engine",
          challenge: "The studio needed custom project categories including Hindi (रेखाटने — Sketches & Drawings) without hard-coded filters.",
          solution: "Built data-driven filter pills and modal galleries derived directly from live database records.",
          impact: "Unlimited new categories & galleries manageable directly by the studio.",
        },
        {
          number: "03",
          title: "Hybrid Legacy + Cloud Media Resolution",
          challenge: "Over 80 legacy project images lived on relative paths while new uploads went to Cloudinary.",
          solution: "Created a unified assetUrl() resolver seamlessly supporting both legacy /media/* paths and HTTPS Cloudinary URLs.",
          impact: "Zero broken images across historical and newly uploaded projects.",
        },
      ],
      deliverables: [
        "Luxury Editorial React 18 + TypeScript Website",
        "Live Firebase Realtime Database Integration (onValue)",
        "Dynamic Filterable Portfolio & Lightbox Modal Galleries",
        "Custom Electron Desktop & Express Admin CMS Panel",
        "Vercel Serverless API & Cloudinary Media Pipeline",
        "SEO-Ready Privacy & Responsive Mobile/Desktop Layouts",
      ],
    },
  },
];
