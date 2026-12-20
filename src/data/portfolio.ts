export const profile = {
  name: "Milan Chaulagain",
  eyebrow: "SOFTWARE ENGINEERING · AI · DATA",
  headline: {
    lead: "Engineering ideas into",
    accent: "intelligent digital experiences."
  },
  introduction:
    "I explore backend engineering, artificial intelligence, and data systems to build meaningful solutions and understand the technology shaping our future.",
  location: "Kathmandu, Nepal",
  email: "mchaulagain57@gmail.com",
  education: {
    degree: "BSc.CSIT",
    institution: "NIST College, Banepa",
    period: "2022–2026",
    focus: "Data Structures, Web Programming, Database Systems, Software Engineering"
  },
  links: {
    github: "https://github.com/MilanChaulagain",
    linkedin: "https://www.linkedin.com/in/milan-chaulagain-b49440248/",
    youtube: "https://www.youtube.com/@MilanChaulagainOfficial",
    facebook: "https://www.facebook.com/Milan.Chaulagain.np/"
  }
};

export const expertiseAreas = [
  {
    number: "01",
    icon: "server",
    title: "Backend Engineering",
    description:
      "Interested in the systems behind useful products: APIs, data models, and dependable application logic.",
    profileTools: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    exploration: ["Python", "Django", "Django REST Framework", "PostgreSQL"]
  },
  {
    number: "02",
    icon: "cpu",
    title: "AI Engineering",
    description:
      "Exploring how machine learning and language models can support practical, human-centered software.",
    profileTools: [],
    exploration: ["Machine learning", "LLM applications", "RAG", "Agentic workflows"]
  },
  {
    number: "03",
    icon: "database",
    title: "Data Engineering",
    description:
      "Curious about the pipelines and platforms that move, transform, and make data useful.",
    profileTools: [],
    exploration: ["SQL", "PySpark", "Databricks", "Airflow", "AWS"]
  },
  {
    number: "04",
    icon: "research",
    title: "Applied Research",
    description:
      "Interested in learning through focused experiments, documenting what works, and sharing useful findings.",
    profileTools: [],
    exploration: ["Software architecture", "Technical writing", "Applied experiments"]
  }
] as const;

export const currentToolkit = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "C, C++, C#", "Java"]
  },
  {
    category: "Frontend",
    skills: ["HTML, CSS, JavaScript", "React.js", "Next.js", "Tailwind CSS"]
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"]
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman"]
  }
] as const;

export const projects = [
  {
    slug: "yatra-nepal",
    title: "Yatra Nepal",
    category: "Travel · Full-stack",
    description:
      "A tourism platform for discovering destinations, exploring accommodation, reading reviews, and planning travel in Nepal.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Google Maps API"],
    features: [
      "Explore tourist attractions with descriptions and visitor tips.",
      "Browse accommodation, reviews, and reservations.",
      "View location details and nearby attractions with map integration.",
      "Manage places and reservations through an admin dashboard."
    ],
    repository: "https://github.com/MilanChaulagain/yatranepal"
  },
  {
    slug: "learning-management-system",
    title: "Learning Management System",
    category: "Education · Full-stack",
    description:
      "A learning platform for students and instructors, with course management, lesson modules, and dedicated dashboards.",
    technologies: ["React", "Express", "Tailwind CSS", "MongoDB", "Clerk"],
    features: [
      "Authentication for students and instructors.",
      "Course creation, management, browsing, and enrollment.",
      "Dynamic lesson content with video and downloadable resources.",
      "Separate dashboards for students and instructors."
    ],
    repository: "https://github.com/MilanChaulagain/LMS"
  }
] as const;

export const explorationTopics = [
  {
    title: "AI agents and workflows",
    description: "How tool use, planning, and orchestration can make AI applications more useful.",
    icon: "cpu"
  },
  {
    title: "Django backend architecture",
    description: "Patterns for structuring APIs, application logic, and data access.",
    icon: "server"
  },
  {
    title: "LLM-powered applications",
    description: "Practical ways to connect language models with useful product experiences.",
    icon: "network"
  },
  {
    title: "Data pipelines",
    description: "The systems and transformations behind reliable, reusable data.",
    icon: "database"
  },
  {
    title: "Software architecture",
    description: "Trade-offs that shape maintainable systems as they grow.",
    icon: "research"
  }
] as const;

export const publishedInsights: Array<{
  title: string;
  category: string;
  href: string;
}> = [];
