type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  description: string;
  accomplishments: string[];
  technologies: string[];
  featured?: boolean;
  logo: string;
};
export const experience: Experience[] = [
  {
    featured: true,
    company: "Arthur J. Gallagher & Co.",
    role: "Software Engineering Intern",
    location: "Rolling Meadows, IL",
    start: "Jun 2026",
    end: "Aug 2026",
    description:
      "I helped build a Python application that 19 team members used to submit and extract data.",
    accomplishments: [
      "I cut runtime in half for six Databricks workflows that processed over 100,000 claims and policy records across 11 source tables.",
      "I wrote end-to-end tests, refactored backend code, and investigated production bugs.",
      "I built an eight-page Power BI dashboard so stakeholders could track project performance and ROI without running queries by hand.",
    ],
    technologies: ["Python", "PySpark", "Databricks", "Power BI"],
    logo: "/logos/gallagher.jpg",
  },
  {
    company: "Illinois Business Consulting",
    role: "Technology & AI Consultant",
    location: "Champaign, IL",
    start: "Aug 2026",
    end: "Jan 2027 (expected)",
    description:
      "I evaluated AI agents, editing software, and project management tools for a film production team.",
    accomplishments: [
      "I looked for ways to automate client feedback and reduce delays between production stages.",
      "The client reported a 20% increase in productivity after adopting selected recommendations.",
    ],
    technologies: [],
    logo: "/logos/ibc.jpg",
  },
  {
    company: "University of Illinois Urbana-Champaign",
    role: "CS 124 Course Assistant",
    location: "Champaign, IL",
    start: "Aug 2026",
    end: "Jan 2027 (expected)",
    description:
      "I tutor 10–20 students each week in Java, object-oriented programming, and debugging.",
    accomplishments: [
      "I help students trace their code to find where its behavior diverges from what they expected.",
      "I also contribute to the course backend and the tests used for automated grading.",
    ],
    technologies: ["Java"],
    logo: "/logos/illinois.svg",
  },
];
