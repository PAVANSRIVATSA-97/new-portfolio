// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "Pavansrivatsa",
  lastName: "Meka", // rendered in the accent colour in the hero
  shortName: "Pavan",
  headline: "Software Engineer & Salesforce Developer",
  tagline: "I build software that solves real problems for the people around me.",
  shortBio:
    "I'm a software engineer and Salesforce developer with an M.S. in Computer Science from George Mason University. I build full-stack web and mobile apps, REST APIs, and Salesforce solutions, and I've shipped two Android apps used by real people.",
  longBio: [
    "I'm Pavansrivatsa Meka, a software engineer based in Fairfax, Virginia. I earned my M.S. in Computer Science from George Mason University in December 2025, after a B.E. in Information Technology from Matrusri Engineering College in Hyderabad, India.",
    "I work across two worlds. On the software side, I build full-stack applications with Python, TypeScript, React, React Native, Node.js, and FastAPI, deploy them with Docker and CI/CD, and test them thoroughly. On the Salesforce side, I'm a certified Platform Administrator, currently working toward Platform Developer I, who builds Flows, Apex, and Lightning Web Components to automate business processes.",
    "What ties it together is that I like building applications for the people around me, not just for myself. I enjoy taking on real-world problems, talking with the people who have them, and seeing how technology can make their work easier. I also use AI tools like Claude Code every day, and I review and test everything they produce.",
  ],
  location: "Fairfax, VA",
  // Put your photo at public/images/portrait.jpg. Until then, the hero
  // shows your initials drawn in dots.
  photo: "/images/portrait.jpg",
  photoAlt: "Portrait of Pavansrivatsa Meka",
  initials: "PM",
  resume: "/resume.pdf",
  focus: ["Full-stack apps", "Salesforce solutions", "Android apps"],
};

export const contact = {
  email: "pavansrivatsameka@gmail.com",
  linkedin: "https://linkedin.com/in/pavansrivatsa-meka",
  github: "https://github.com/PAVANSRIVATSA-97",
  location: "Fairfax, VA",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: {
  software: SkillGroup[];
  salesforce: SkillGroup[];
  practices: string[];
} = {
  software: [
    {
      label: "Languages",
      items: ["Python", "TypeScript", "JavaScript (ES6+)", "Java", "C#", "SQL", "PHP", "HTML5", "CSS3"],
    },
    {
      label: "Front end and mobile",
      items: ["React", "React Native", "Expo", "Expo Router", "Tailwind CSS", "WordPress"],
    },
    {
      label: "Back end and APIs",
      items: ["Node.js", "Express.js", "FastAPI", ".NET", "REST APIs", "Serverless functions", "JWT authentication"],
    },
    {
      label: "Cloud and DevOps",
      items: [
        "AWS (Lambda, S3, EC2, RDS, IAM)",
        "Docker",
        "Kubernetes",
        "GitHub Actions CI/CD",
        "Vercel",
        "Render",
        "Git",
        "Linux (SSH)",
      ],
    },
    {
      label: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB (geospatial queries)", "Supabase"],
    },
    {
      label: "Testing",
      items: ["Unit and integration testing", "Automated API testing", "Postman", "Selenium"],
    },
    {
      label: "AI and ML",
      items: [
        "Claude Code",
        "MCP tool connections",
        "LLM APIs",
        "Tool calling",
        "PyTorch",
        "TensorFlow",
        "Hugging Face",
        "BERT",
        "RoBERTa",
      ],
    },
  ],
  salesforce: [
    {
      label: "Development",
      items: [
        "Apex (triggers, batch, queueable, test classes)",
        "Lightning Web Components",
        "SOQL",
        "SOSL",
        "Visualforce",
        "Salesforce CLI",
      ],
    },
    {
      label: "Administration",
      items: [
        "Flows (record-triggered, scheduled)",
        "Approval Processes",
        "Validation rules",
        "Custom objects and fields",
        "Page layouts",
        "Profiles",
        "Roles",
        "Permission sets",
        "Sharing rules",
      ],
    },
    {
      label: "Data and reporting",
      items: [
        "Salesforce reports and dashboards",
        "Power BI",
        "Excel",
        "Qualtrics",
        "Data validation",
        "Data migration",
      ],
    },
  ],
  practices: ["Agile", "Code reviews", "Requirements gathering", "Technical documentation", "User training"],
};

export type Experience = {
  role: string;
  org: string;
  dates: string;
  location: string;
  summary: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Website Developer Intern",
    org: "Humane Action Pennsylvania",
    dates: "Jun 2026 – Present",
    location: "Remote",
    summary: "I develop and maintain responsive WordPress pages and site features for a nonprofit.",
    bullets: [
      "Build and update pages, testing functionality and mobile layouts before each release.",
      "Debug page and third-party integration issues in the browser and verify every fix before deploying.",
      "Turn the team's feature requests and feedback into website updates.",
    ],
  },
  {
    role: "University Life Data Assistant",
    org: "George Mason University",
    dates: "Sep 2026 – Dec 2026",
    location: "Arlington, VA",
    summary: "I turned program data into reports that leadership used to make decisions.",
    bullets: [
      "Collected, cleaned, and validated program data on attendance, event trends, and marketing reach.",
      "Built Power BI, Qualtrics, and Excel reports and dashboards for program leadership.",
      "Troubleshot technology issues during live campus events and documented outcomes.",
    ],
  },
  {
    role: "Salesforce & Web Developer Intern",
    org: "WoMen of Connections Ministry",
    dates: "Feb 2026 – May 2026",
    location: "Remote",
    summary: "I combined Salesforce automation with web development for a nonprofit.",
    bullets: [
      "Gathered requirements from staff and automated manual work with Record-Triggered and Scheduled Flows and Approval Processes.",
      "Configured custom objects, fields, page layouts, and validation rules, and supported Lightning Web Components backed by Apex.",
      "Wrote SOQL queries and Apex triggers on a trigger-handler framework.",
      "Built a WordPress plugin that pulls events from the Google Calendar API, with English and Yoruba support, replacing manual updates.",
    ],
  },
  {
    role: "Full Stack Web Developer",
    org: "Codekaro",
    dates: "Jan 2022 – Jan 2023",
    location: "Remote",
    summary: "I built and supported THREEE, a Node.js entertainment app used by 40+ people.",
    bullets: [
      "Built REST APIs with Node.js, Express.js, and MongoDB, reducing API response times by 35%.",
      "Deployed services as Vercel serverless functions and configured database connections and environment variables.",
      "Supported Git and CI/CD deployments and validated endpoints after each release.",
    ],
  },
];

export type Project = {
  title: string;
  featured?: boolean; // large row with preview; otherwise listed under "More work"
  kind: string; // short label shown on the card, e.g. "Android"
  status?: string; // e.g. "In progress"
  description?: string;
  stack: string[];
  highlights: string[];
  github?: string;
  demo?: { label: string; url: string }; // e.g. a Hugging Face Space
  art?: "rescunet" | "polyfile" | "emotion"; // illustrated cover (src/components/ProjectArt.tsx), used when there's no image
  // Add a screenshot later: put the file in public/images/projects/ and set
  // e.g. image: "/images/projects/polyfile.png"
  image?: string;
};

// Order here = order on the page. `featured: true` gets a large row with a
// preview; everything else is listed under "More work".
export const projects: Project[] = [
  {
    title: "RescuNet",
    featured: true,
    art: "rescunet",
    kind: "Community Emergency Response App · Android",
    description:
      "An app that connects people in an emergency (medical, flood, fire, power outage, blocked road) with volunteers within 10 km.",
    stack: ["React Native (Expo)", "TypeScript", "Vercel serverless", "MongoDB Atlas", "Firebase"],
    highlights: [
      "Safety-first closing: only the person who asked for help can close an emergency, after fingerprint, face, or PIN confirmation, enforced on the server.",
      "TypeScript serverless APIs with MongoDB geospatial queries to find nearby helpers.",
      "Push notifications through Expo and Firebase that arrive even when the app is closed and update to \"Resolved\" in place.",
      "Account security with email verification, JWT sessions, scrypt-hashed PINs, lockout, and rate limits.",
      "Live map built with Leaflet and OpenStreetMap, plus offline drafts that send once the phone reconnects.",
      "116 automated API tests running in GitHub Actions CI/CD on every change.",
    ],
    github: "https://github.com/PAVANSRIVATSA-97/RescueNet-APK",
  },
  {
    title: "PolyFile",
    featured: true,
    art: "polyfile",
    kind: "File Conversion App · Android",
    description:
      "A free, ad-free Android app with 25 file tools, built so anyone can convert and edit files without paying or seeing ads.",
    stack: ["React Native (Expo)", "TypeScript", "Python FastAPI", "Docker", "GitHub Actions"],
    highlights: [
      "Image conversion and resizing, plus PDF signing, cropping, unlocking, page removal, and page numbers.",
      "Drag-and-resize signatures on any PDF page with exact pixel sizing, saved to the gallery or any folder.",
      "Python FastAPI backend in Docker that validates every input with clear error messages, deployed on Render with automatic redeploys.",
      "GitHub Actions pipeline that builds a signed APK and publishes it to GitHub Releases on every version tag.",
    ],
    github: "https://github.com/PAVANSRIVATSA-97/PolyFile",
  },
  {
    title: "Invoice & Billing Automation App",
    kind: "Salesforce",
    description:
      "A custom Salesforce invoicing app that automates billing totals, payments, and follow-ups.",
    stack: ["Apex", "Lightning Web Components", "SOQL", "Salesforce Flows"],
    highlights: [
      "Invoice, Line Item, and Payment objects with master-detail relationships, roll-up summaries, and formula fields.",
      "Bulkified Apex triggers on a trigger-handler framework for line totals, payments, and business rules.",
      "Scheduled Batch Apex job that flags overdue invoices nightly, plus a Queueable job that creates follow-up tasks.",
      "Lightning Web Component on the Account page showing invoice status and outstanding balances.",
      "Apex test classes with a reusable test data factory, reaching over 90% code coverage.",
    ],
  },
  {
    title: "Emotional Analysis Using Deep Learning",
    featured: true,
    art: "emotion",
    kind: "Research",
    description:
      "An AI-powered app that detects 28 emotions in text using a fine-tuned RoBERTa transformer model.",
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "RoBERTa", "Gradio"],
    highlights: [
      "Fine-tuned RoBERTa-base on Google's GoEmotions dataset using Python, PyTorch, and Hugging Face Transformers.",
      "Multi-label classification with sigmoid probabilities, so a single sentence can carry several emotions at once.",
      "Achieved 60.61% Micro F1, 46.54% Macro F1, and 66.55% recall on the GoEmotions test set.",
      "Interactive Gradio app showing predicted emotions with confidence scores, deployed on Hugging Face Spaces with ZeroGPU for public real-time use.",
      "Published research on transformer-based emotion classification in IJCEACE (2023).",
    ],
    demo: { label: "Live demo on Hugging Face", url: "https://huggingface.co/spaces/Pavan97/emotion_analysis_latest" },
  },
  {
    title: "GuideHere",
    kind: "International Student Guide Agent",
    status: "In progress",
    description: "An AI agent that answers international students' questions about OPT, visas, and housing.",
    stack: ["Python", "LLM APIs", "Tool calling", "Claude Code"],
    highlights: [
      "Uses tool calls such as an OPT date calculator and a document lookup.",
      "Multi-step workflows with conversation memory.",
      "An evaluation set of real student questions to measure answer accuracy and diagnose failures.",
    ],
  },
  {
    title: "Library Management Console App",
    kind: "C# .NET",
    stack: ["C#", ".NET", "Visual Studio", "MongoDB .NET driver"],
    highlights: [
      "Create, read, update, and delete book records with async/await data access and a strongly typed model class.",
    ],
  },
];

export const education = [
  {
    degree: "M.S., Computer Science",
    school: "George Mason University",
    place: "Fairfax, VA",
    dates: "Graduated Dec 2025",
  },
  {
    degree: "B.E., Information Technology",
    detail: "GPA 3.83",
    school: "Matrusri Engineering College",
    place: "Hyderabad, India",
    dates: "2019 – 2023",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  inProgress?: boolean;
};

export const certifications: Certification[] = [
  { issuer: "Salesforce", name: "Certified Platform Developer I", inProgress: true },
  { issuer: "Salesforce", name: "Certified Platform Administrator", date: "September 2026" },
  { issuer: "Salesforce", name: "Certified Platform Foundations" },
  { issuer: "AWS", name: "Certified Cloud Practitioner", date: "February 2026" },
  { issuer: "AWS", name: "Certified Solutions Architect – Associate", inProgress: true },
  { issuer: "IEEE", name: "Advanced Python Programming", date: "June 2022" },
  { issuer: "Cisco Networking Academy", name: "CCNAv7: Introduction to Networks", date: "February 2022" },
];

export const publication = {
  title: "Emotional Analysis of Online Text Using Deep Learning",
  venue: "IJCEACE",
  year: "2023",
  role: "Co-author",
  // Self-hosted copy: the journal's site (ijceace.net) shows a certificate warning in Chrome.
  url: "/emotional-analysis-paper.pdf",
  summary:
    "The paper studies BERT and RoBERTa transformer models for classifying emotion in online text.",
};
