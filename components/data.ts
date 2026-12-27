export const contact = {
  email: "mahmud35999@gmail.com",
  phone: "+8801619080590",
  whatsapp: "https://wa.me/8801619080590",
  linkedin: "https://www.linkedin.com/in/mahmud-hasan-746901454/",
};
export const links = ["About", "Fieldwork", "Leadership", "Entrepreneurship", "Works", "Capabilities", "Contact"];
type Factory = [tag: string, name: string, description: string, focus: string];
type Award = [imageSrc: string, role: string, title: string, detail: string];
type Role = [role: string, title: string, detail: string, imageSrc?: string | string[]];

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
    [
      "/img/leadership/tools-techniques-volunteer-1.jpeg",
      "/img/leadership/tools-techniques-volunteer-2.jpeg",
    ],
  ],
  ["Technical & IT Team", "Zero Olympiad", "Fatiha Ayat Academy & TESOL Bangladesh"],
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
