// All the content of the journey lives here — edit this file to update the site.

export const profile = {
  name: "Vansh Bajaj",
  katakana: "ヴァンシュ・バジャジ",
  role: "Workday Integration Specialist",
  company: "Gartner",
  location: "Gurugram, India",
  email: "vanshbajaj705@gmail.com",
  linkedin: "https://www.linkedin.com/in/vanshbajaj13/",
  github: "https://github.com/vanshbajaj13",
  resume: "./Vansh-Bajaj-Resume.pdf",
  tagline: "I make enterprise systems talk to each other — cleanly, reliably, at scale.",
};

// Chapters drive the side rail + the 3D camera stations (order matters).
export const chapters = [
  { id: "prologue", kanji: "序", label: "Prologue" },
  { id: "academy", kanji: "学", label: "Academy" },
  { id: "awakening", kanji: "覚", label: "Awakening" },
  { id: "missions", kanji: "任", label: "Missions" },
  { id: "seals", kanji: "印", label: "Seals" },
  { id: "newworld", kanji: "新", label: "New World" },
  { id: "jutsu", kanji: "術", label: "Arsenal" },
  { id: "epilogue", kanji: "道", label: "Epilogue" },
];

export const academy = {
  arc: "Arc I",
  kanji: "第一章",
  title: "The Academy",
  place: "Vellore Institute of Technology",
  degree: "B.Tech, Computer Engineering",
  period: "2020 — 2024",
  location: "Vellore, Tamil Nadu",
  story: [
    "Every journey starts with a first step. Mine was a website called Orange — plain HTML and CSS, built just to see if I could.",
    "Four years at VIT turned curiosity into craft. I went from static pages to full MERN apps people could actually log into, and learned the thing that would define my career: the magic is in how systems connect.",
  ],
  sideQuests: [
    {
      title: "Orange",
      year: "The first step",
      blurb: "My first website ever. Pure HTML & CSS — the spark that started everything.",
      image: "Images/orange.png",
      live: "https://vanshbajaj13.github.io/ORANGE",
      github: "https://github.com/vanshbajaj13/ORANGE",
      tags: ["HTML", "CSS"],
    },
    {
      title: "Mercury Classes",
      year: "First client",
      blurb: "A full website for an education institute — showcasing programs in a clean, engaging way.",
      image: "Images/MercuryClasses.png",
      live: "https://hgclasses.onrender.com/",
      github: "https://github.com/vanshbajaj13/Mercury-Classes",
      tags: ["React", "Node"],
    },
    {
      title: "Peaky Parcel",
      year: "Full-stack",
      blurb: "Too busy to collect your parcel? Post a request and someone nearby picks it up. Built on MERN.",
      image: "Images/peakParcel.png",
      live: "https://peakyparcel.onrender.com/",
      github: "https://github.com/vanshbajaj13/PeakyParsel",
      tags: ["MongoDB", "Express", "React", "Node"],
    },
    {
      title: "Inventory Management",
      year: "Real-time",
      blurb: "Track stock, sales and purchases in real time with reporting and authentication.",
      image: "Images/inventoryManagement.png",
      live: "https://inventory-management-jtz4.onrender.com",
      github: "https://github.com/vanshbajaj13/Inventory-Management",
      tags: ["MERN", "Chart.js", "JWT"],
    },
  ],
};

export const awakening = {
  arc: "Arc II",
  kanji: "第二章",
  title: "The Awakening",
  company: "Deloitte USI",
  role: "Workday Integration Developer",
  period: "Sep 2024 — Jul 2026",
  location: "Gurugram, Haryana",
  story: [
    "Then came the real world. At Deloitte I stepped into enterprise HR tech — where one wrong field mapping can hold up payroll for thousands of people.",
    "I learned Workday from the inside out: Studio, EIBs, Core Connectors, PECI, BIRT. I sat with clients, turned messy requirements into clean integration designs, and kept production running when things broke.",
  ],
  stats: [
    { value: 100, suffix: "+", label: "custom reports & integrations shipped" },
    { value: 40, suffix: "%", label: "faster HR document turnaround with BIRT" },
    { value: 10, suffix: "", label: "employee event types in one Studio integration" },
    { value: 1000, suffix: "≈", label: "associates paid through one Orchestrate build" },
  ],
  highlights: [
    "Designed, built and deployed 100+ custom reports and integrations across Workday HCM — Studio, EIBs, Core Connectors and PECI payroll.",
    "Worked directly with clients to gather requirements, assess feasibility and support the full delivery lifecycle.",
    "Built calculated fields that made reporting more accurate and unlocked automated processing across modules.",
    "Troubleshot production issues in EIBs, Core Connectors and PECI — keeping data intact and operations running.",
    "Designed and validated inbound & outbound integrations with SOAP, RaaS and Workday Web Services.",
  ],
};

// Rank system: S = highest complexity / impact.
export const missions = [
  {
    id: "otp",
    rank: "S",
    title: "Orchestrate — One-Time Payments",
    period: "Feb 2026 — Jun 2026",
    route: ["Workday", "Orchestrate", "ADP"],
    tags: ["Workday Orchestrate", "Workday Reports", "Error Handling", "ADP"],
    summary: "Sent one-time payments for 2 pay groups (~500 associates each) from Workday to ADP.",
    details: [
      "Built the report and Orchestrate integration end to end.",
      "Owned requirement gathering, design documentation, build, unit testing and migration to production.",
      "Engineered error handling for every corner case — future-dated, past-dated and corrected OTPs all land correctly.",
    ],
  },
  {
    id: "adp",
    rank: "S",
    title: "Workforce Data — ADP → Workday",
    period: "Oct 2025 — Feb 2026",
    route: ["ADP", "SFTP · CSV", "Studio", "Workday"],
    tags: ["Workday Studio", "Web Services", "Cloud Log", "CSV / SFTP"],
    summary: "One unified Studio integration migrating workforce data for newly acquired entities.",
    details: [
      "Processes 10 different employee change events — personal data, names, job, compensation, LOA, termination, service dates, government IDs and more.",
      "Validations, transformations and robust error handling with Cloud Log and Workday Web Services.",
      "Delivered end to end: requirements, data mapping, development, UT/UAT, deployment and stakeholder coordination.",
    ],
  },
  {
    id: "csod",
    rank: "A",
    title: "Inbound Studio — Cornerstone API",
    period: "Aug 2025 — Oct 2025",
    route: ["Cornerstone API", "Studio", "Custom Objects"],
    tags: ["Workday Studio", "SOAP", "RaaS", "REST", "XML"],
    summary: "Pulled employee data from Cornerstone's API straight into Workday custom objects.",
    details: [
      "Built a Studio inbound integration against the Cornerstone third-party REST API.",
      "Cross-system validation with Workday reports over SOAP / RaaS — eliminating manual data entry.",
    ],
  },
  {
    id: "birt",
    rank: "A",
    title: "Offer Letters with Workday BIRT",
    period: "Mar 2025 — Jul 2025",
    route: ["Workday Report", "BIRT", "PDF"],
    tags: ["Workday BIRT", "Reports", "PDF Automation", "HCM"],
    summary: "Dynamic offer & promotion letters generated as PDFs from live Workday data — 40% faster turnaround.",
    details: [
      "Designed multiple promotion and offer letter templates in BIRT.",
      "Owned the full lifecycle — requirements, design, build, testing and deployment — for consistent, automated HR documents.",
    ],
  },
];

export const seals = [
  {
    name: "Workday Pro",
    sub: "Integrations",
    kanji: "統",
    meaning: "to unite",
    text: "Studio, EIBs, Core Connectors, web services — the full integration toolkit, certified.",
  },
  {
    name: "Workday",
    sub: "Orchestrate",
    kanji: "律",
    meaning: "rhythm, order",
    text: "Low-code orchestration of multi-step flows across Workday and the systems around it.",
  },
];

export const newWorld = {
  arc: "Arc IV",
  kanji: "第四章",
  title: "The New World",
  company: "Gartner",
  role: "Workday Integration Specialist",
  period: "Jul 2026 — Present",
  location: "Gurugram, Haryana",
  story: [
    "A new crew, bigger seas. At Gartner I own integrations across multiple platforms — enhancing what exists and building what doesn't yet.",
  ],
  // Each link maps to a glowing route in the 3D hub (index order matters).
  links: [
    {
      from: "Workday",
      to: "ServiceNow",
      status: "Shipped",
      text: "Added localization logic for address mapping & transformation across multiple countries.",
    },
    {
      from: "Cornerstone",
      to: "Microsoft Teams",
      status: "Current quest",
      text: "Building a VILT integration over APIs to automate the meeting lifecycle and keep training updates in sync.",
    },
    {
      from: "Workday",
      to: "Many platforms",
      status: "Ongoing",
      text: "Enhancing existing integrations and implementing new ones across the landscape.",
    },
  ],
};

export const arsenal = [
  {
    element: "雷",
    name: "Workday Integration",
    color: "#19f5aa",
    skills: ["Workday Studio", "EIB", "Core Connectors", "PECI", "BIRT", "Orchestrate", "Custom Reports", "Calculated Fields", "RaaS", "SOAP", "WWS"],
  },
  {
    element: "水",
    name: "Data & Standards",
    color: "#62d8ff",
    skills: ["XML", "XSLT", "JSON", "REST APIs", "OAuth 2.0", "JWT"],
  },
  {
    element: "風",
    name: "Workday Functional",
    color: "#b69cff",
    skills: ["HCM Core", "Business Process Framework", "Report Writer"],
  },
  {
    element: "炎",
    name: "Platforms Connected",
    color: "#ff7a8a",
    skills: ["ServiceNow", "ADP", "Cornerstone", "Microsoft Teams"],
  },
  {
    element: "土",
    name: "Code & Tools",
    color: "#f6edbd",
    skills: ["JavaScript", "SQL", "React", "Node.js", "Git", "Postman"],
  },
];
