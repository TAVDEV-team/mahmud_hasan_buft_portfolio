// Replace the email and phone: they were unreadable in the screenshot.
export const contact = { email: "you@example.com", phone: "+8801XXXXXXXXX" };
export const links = ["About", "Fieldwork", "Leadership", "Capabilities", "Contact"];
type Factory = [tag: string, name: string, description: string, focus: string];
type Award = [image: string, role: string, title: string, detail: string];
type Role = [role: string, title: string, detail: string];

export const factories: Factory[] = [
  ["Denim & washing", "Tusuka Denim & Washing LTD.", "Observed enzyme, stone, bleach and acid wash processes and their effects on fabric texture and finishing.", "Wet processing"],
  ["Production & QC", "Graphics Textile LTD.", "Followed garment manufacturing stages across cutting, sewing, finishing and quality checking lines.", "Floor operations"],
  ["Sustainability", "Aman Graphics & Designs LTD.", "Studied apparel production with a focus on sustainable, eco-friendly factory operations.", "Eco-friendly factory"],
  ["Materials & specs", "FNF Trend Fashion LTD.", "Gained practical insight into how raw materials, accessories and buyer requirements are coordinated.", "Sourcing & trims"],
];
export const awards: Award[] = [
  ["quiz", "Director of Media", "National Quiz Competition 2.0", "BUFT Brand Ambassador Team"],
  ["award", "Media Coordinator Award", "Event & Media Recognition", "Honored for cross-team media coordination"],
  ["seminar", "Head of Volunteer & IT", "MR Merchandiser 2025 & Seminars", "BUFT Merchandising Club & Textile Institute"],
];
export const roles: Role[] = [
  ["Office Secretary", "Frames of Freedom 2025", "BUFT Photography Club"],
  ["Volunteer of IT", "Tools & Techniques for a Merchandiser", "The Textile Institute"],
  ["Technical & IT Team", "Zero Olympiad", "Kotha Jyoti Academy & TBSCS, Bangladesh"],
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
  // Not visible in the screenshot: add the real content.
  "Tools & Education": [["Education", "Apparel Merchandising & Management, BUFT."], ["Tools", "Add your tools here."]],
};
