export const personal = {
  name: "Aarav Shukla",
  initials: "AS",
  first: "Aarav",
  location: "Chicago / Champaign, IL",
  degree: "Computer Science & Economics",
  school: "University of Illinois Urbana-Champaign",
  intro:
    "I’m interested in scalable software, intelligent systems, and the products people build with them.",
  studying: "Computer Science & Economics at UIUC",
  building: "Planning a simulated crypto exchange",
  exploring: "AI, distributed systems, and fintech",
  github: "https://github.com/Aarav-Shukla",
  linkedin: "https://linkedin.com/in/aarav-shukla5307",
  email: "aaravshukla0507@gmail.com",
  resume: "/documents/resume.pdf",
  education: "Business minor · Class of 2028",
  portrait: "",
  interests: [
    "Fantasy Football",
    "Tennis",
    "Music",
    "Cooking",
    "Fortnite",
    "Vibecoding",
  ],
  photos: [
    {
      alt: "Aarav in sunglasses under a stone arch overlooking green hills",
      src: "/images/arches.webp",
    },
    {
      alt: "Illini fans celebrating beneath a campus tower at night",
      src: "/images/illini.webp",
    },
    {
      alt: "Three people around a fire pit beneath an orange sunset",
      src: "/images/sunset.webp",
    },
  ],
};
export const contacts = [
  { label: "GitHub", href: personal.github },
  { label: "LinkedIn", href: personal.linkedin },
  { label: "Email", href: personal.email && "mailto:" + personal.email },
  { label: "Resume", href: personal.resume },
];
export const sections = ["Home", "Experience", "Projects", "About"];
