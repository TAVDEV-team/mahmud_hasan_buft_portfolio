export const contact = {
  email: "mahmud35999@gmail.com",
  phone: "+8801619080590",
  whatsapp: "https://wa.me/8801619080590",
  linkedin: "https://www.linkedin.com/in/mahmud-hasan-746901454/",
};
export const links = ["About", "Leadership", "Works", "Fieldwork", "Skills", "Entrepreneurship", "Contact"];
type Factory = [tag: string, name: string, description: string, focus: string];
type Award = [imageSrc: string, role: string, title: string, detail: string];
type Role = [role: string, title: string, detail: string, imageSrc?: string];

export const factories: Factory[] = [
  ["Denim & washing", "Tusuka Denim & Washing LTD.", "Observed enzyme, stone, bleach and acid wash processes and their effects on fabric texture and finishing.", "Wet processing"],
  ["Production & QC", "Graphics Textile LTD.", "Followed garment manufacturing stages across cutting, sewing, finishing and quality checking lines.", "Floor operations"],
  ["Sustainability", "Aman Graphics & Designs LTD.", "Studied apparel production with a focus on sustainable, eco-friendly factory operations.", "Eco-friendly factory"],
  ["Materials & specs", "FNF Trend Fashion LTD.", "Gained practical insight into how raw materials, accessories and buyer requirements are coordinated.", "Sourcing & trims"],
];
export const awards: Award[] = [
  ["/img/national_quiz.jpg", "Director of Media", "National Quiz Competition 2.0", "BUFT Brand Ambassador Team · 2026"],
  ["/img/quiz.jpg", "Media Coordinator Award", "National Quiz Competition 2025", "Honored for cross-team media coordination . 2025"],
  ["/img/seminar.jpg", "Head of Volunteer & IT", "MR Merchandiser 2025 & Seminars", "BUFT Merchandising Club & Textile Institute · 2025"],
];
export const roles: Role[] = [
  ["Office Secretary", "Frames of Freedom 2025", "BUFT Photography Club · 2025", "/img/Frames_of_Freedom.jpg"],
  [
    "Volunteer of IT",
    "Tools & Techniques for a Merchandiser 2024",
    "The Textile Institute",
    "/img/leadership/tools-techniques-volunteer-1.jpeg",
  ],
  [
    "Technical & IT Team",
    "Zero Olympiad",
    "Fatiha Ayat Academy & TESOL Bangladesh",
    "/img/leadership/zero-olympiad.jpeg",
  ],
];

export type WorkProjectPhoto = {
  src: string;
  alt: string;
};

export type WorkProject = {
  slug: string;
  title: string;
  story: string;
  cardSize: "large" | "medium" | "small";
  label?: string;
  tags?: string[];
  cover: WorkProjectPhoto;
  photos: WorkProjectPhoto[];
  details?: { label: string; value: string }[];
  photoSections?: { title: string; photos: WorkProjectPhoto[] }[];
};

const tshirtPhotos: WorkProjectPhoto[] = [
  {
    src: "/projects/tshirt/01-marking-fabric-01.jpeg",
    alt: "Fabric marking for the T-shirt project, view one",
  },
  {
    src: "/projects/tshirt/01-marking-fabric-02.jpeg",
    alt: "Fabric marking for the T-shirt project, view two",
  },
  {
    src: "/projects/tshirt/01-marking-fabric-03.jpeg",
    alt: "Fabric marking for the T-shirt project, view three",
  },
  {
    src: "/projects/tshirt/02-cutting-fabric-01.jpeg",
    alt: "Fabric cutting for the T-shirt project, view one",
  },
  {
    src: "/projects/tshirt/02-cutting-fabric-02.jpeg",
    alt: "Fabric cutting for the T-shirt project, view two",
  },
  {
    src: "/projects/tshirt/03-sewing-01.jpeg",
    alt: "Sewing work on the T-shirt project, view one",
  },
  {
    src: "/projects/tshirt/03-sewing-02.jpeg",
    alt: "Sewing work on the T-shirt project, view two",
  },
  {
    src: "/projects/tshirt/03-sewing-03.jpeg",
    alt: "Sewing work on the T-shirt project, view three",
  },
  {
    src: "/projects/tshirt/04-garment-work-01.jpeg",
    alt: "Garment work during the T-shirt project, view one",
  },
  {
    src: "/projects/tshirt/04-garment-work-02.jpeg",
    alt: "Garment work during the T-shirt project, view two",
  },
  {
    src: "/projects/tshirt/04-garment-work-03.jpeg",
    alt: "Garment work during the T-shirt project, view three",
  },
  {
    src: "/projects/tshirt/05-finished-tshirt-hanging.jpeg",
    alt: "Finished T-shirt hanging after the garment project",
  },
  {
    src: "/projects/tshirt/05-finished-tshirt-worn.jpeg",
    alt: "Finished T-shirt shown being worn",
  },
  {
    src: "/projects/tshirt/06-team-poster-presentation.jpeg",
    alt: "Team presenting the T-shirt project poster",
  },
];

export const workProjects: Record<string, WorkProject> = {
  tshirt: {
    slug: "tshirt",
    title: "T-Shirt Making: From Fabric to Finished Piece",
    story:
      "A hands-on garment project covering design, material selection, fabric marking, cutting and sewing. Mahmud led a five-member team, and the work concluded with a poster presentation.",
    cardSize: "large",
    tags: ["Garment Construction", "Team Project", "Poster Presentation"],
    cover: tshirtPhotos[tshirtPhotos.length - 1],
    photos: tshirtPhotos,
    details: [
      { label: "Team", value: "Five-member team" },
      { label: "Role", value: "Team lead" },
      { label: "Outcome", value: "Poster presentation" },
    ],
    photoSections: [
      { title: "Fabric Marking", photos: tshirtPhotos.slice(0, 3) },
      { title: "Fabric Cutting", photos: tshirtPhotos.slice(3, 5) },
      { title: "Sewing", photos: tshirtPhotos.slice(5, 8) },
      { title: "Garment Work", photos: tshirtPhotos.slice(8, 11) },
      { title: "Finished T-Shirt", photos: tshirtPhotos.slice(11, 13) },
      { title: "Team Poster Presentation", photos: tshirtPhotos.slice(13) },
    ],
  },
  "shawl-production": {
    slug: "shawl-production",
    title: "Shawl Production on an Automatic Machine",
    story:
      "Practical work producing a shawl, a warm winter garment, on an automatic machine, including monitoring the machine and inspecting the fabric.",
    cardSize: "medium",
    cover: {
      src: "/projects/shawl-production/monitoring-shawl-machine.jpeg",
      alt: "Monitoring an automatic machine during shawl production",
    },
    photos: [
      {
        src: "/projects/shawl-production/monitoring-shawl-machine.jpeg",
        alt: "Monitoring an automatic machine during shawl production",
      },
      {
        src: "/projects/shawl-production/inspecting-shawl-01.jpeg",
        alt: "Inspecting the shawl fabric, view one",
      },
      {
        src: "/projects/shawl-production/inspecting-shawl-02.jpeg",
        alt: "Inspecting the shawl fabric, view two",
      },
      {
        src: "/projects/shawl-production/inspecting-shawl-03.jpeg",
        alt: "Inspecting the shawl fabric, view three",
      },
    ],
  },
  "chemical-lab": {
    slug: "chemical-lab",
    title: "Chemical Lab Practical",
    story:
      "Lab work with classmates, handling chemicals in a team experiment.",
    cardSize: "small",
    label: "Lab Work",
    cover: {
      src: "/projects/chemical-lab/team-chemical-experiment.jpeg",
      alt: "Classmates working together on a chemical lab experiment",
    },
    photos: [
      {
        src: "/projects/chemical-lab/team-chemical-experiment.jpeg",
        alt: "Classmates working together on a chemical lab experiment",
      },
      {
        src: "/projects/chemical-lab/handling-chemicals-front.jpeg",
        alt: "Handling chemicals during the lab practical, front view",
      },
      {
        src: "/projects/chemical-lab/handling-chemicals-back-01.jpeg",
        alt: "Handling chemicals during the lab practical, back view one",
      },
      {
        src: "/projects/chemical-lab/handling-chemicals-back-02.jpeg",
        alt: "Handling chemicals during the lab practical, back view two",
      },
    ],
  },
};

export const experienceProjects = [
  workProjects["shawl-production"],
  workProjects["chemical-lab"],
];

export const leadershipExperiences = [
  {
    title: "Club Recruitment",
    story: "Interviewed candidates for club recruitment.",
    photo: {
      src: "/projects/club-recruitment/interviewing-candidate.jpeg",
      alt: "Interviewing a candidate during club recruitment",
    },
  },
  {
    title: "Junior Student Briefing",
    story: "Briefed junior students.",
    photo: {
      src: "/projects/student-briefing/briefing-junior-students.jpeg",
      alt: "Addressing a group of junior students during a briefing",
    },
  },
];

export const skills: Record<string, [title: string, description: string][]> = {
  "Merchandising & Soft Skills": [
    ["Communication", "Clear buyer, vendor and cross-functional team correspondence."],
    ["Teamwork", "Collaborative coordination across merchandising, QC and production teams."],
    ["Leadership", "Proven ownership guiding volunteer teams and media operations."],
    ["Event Coordination", "Structured scheduling and task tracking under tight deadlines."],
    ["Time Management", "Prioritising critical-path tasks and meeting delivery timelines."],
    ["Creative Thinking", "Practical problem solving across product development and visuals."],
    ["Adaptability & Continuous Learning", "Quick to adapt to new factory workflows, buyer standards and responsibilities."],
  ],
  "Tools & Education": [
    ["Bachelor", "Apparel Merchandising & Management, BGMEA University of Fashion & Technology (BUFT). CGPA 3.62 · 2023–Present."],
    ["HSC", "Cumilla · Business Studies · GPA 5.00 · 2022."],
    ["SSC", "Cumilla · Science · GPA 5.00 · 2020."],
    ["Computer Skills", "Microsoft Word, Microsoft Excel, Microsoft PowerPoint and Canva."],
  ],
};
