// Resume data — all site content as typed static constants for SSG

export const siteOwner = {
  name: "Mohammed Merajul Islam",
  title: "Full Stack Developer",
  tagline: "The Best NestJS Developer in Bangladesh",
  location: "Dhaka, Bangladesh",
  email: "meraj.exe@gmail.com",
  phone: "+880 1911-096669",
  github: "https://github.com/mksmmirhs",
  linkedin: "",
  summary:
    "Results-driven Full Stack Developer with 2+ years of hands-on experience designing and delivering scalable, high-performance web applications. Proficient in JavaScript, TypeScript, React.js, Next.js, NestJS, Node.js, and MongoDB. Demonstrated expertise in RESTful API development, SSR/SSG optimization, real-time communication systems (WebRTC, Socket.io), secure authentication (JWT, Keycloak SSO), and containerized deployments using Docker.",
};

export const skills = {
  languages: ["JavaScript (ES6+)", "TypeScript"],
  frontend: [
    "React.js",
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "Material UI",
    "HTML5",
    "CSS3",
  ],
  backend: [
    "Node.js",
    "NestJS",
    "Express.js",
    "RESTful API Design",
    "Microservices Architecture",
  ],
  databases: ["MongoDB", "MySQL", "Prisma ORM"],
  devops: ["Docker", "Git", "GitHub", "CI/CD Pipelines"],
  cloud: ["AWS S3", "AWS CloudFront"],
  realtime: [
    "WebRTC",
    "Socket.io",
    "JWT Authentication",
    "Keycloak SSO",
    "OAuth 2.0",
  ],
};

export const allSkills = [
  { name: "NestJS", category: "backend", icon: "🔷", color: "#e0234e" },
  { name: "Next.js", category: "frontend", icon: "⚡", color: "#ffffff" },
  { name: "TypeScript", category: "language", icon: "📘", color: "#3178c6" },
  { name: "React.js", category: "frontend", icon: "⚛️", color: "#61dafb" },
  { name: "Node.js", category: "backend", icon: "🟢", color: "#68a063" },
  { name: "MongoDB", category: "database", icon: "🍃", color: "#4db33d" },
  { name: "Docker", category: "devops", icon: "🐳", color: "#0db7ed" },
  { name: "WebRTC", category: "realtime", icon: "📡", color: "#f04e23" },
  { name: "Socket.io", category: "realtime", icon: "🔌", color: "#ffffff" },
  { name: "Redux", category: "frontend", icon: "🔮", color: "#764abc" },
  { name: "AWS S3", category: "cloud", icon: "☁️", color: "#ff9900" },
  { name: "Keycloak", category: "security", icon: "🔐", color: "#4d9de0" },
  { name: "Prisma", category: "database", icon: "🔺", color: "#5a67d8" },
  { name: "JWT", category: "security", icon: "🛡️", color: "#000000" },
  { name: "Express.js", category: "backend", icon: "🚂", color: "#ffffff" },
  { name: "MySQL", category: "database", icon: "🐬", color: "#4479a1" },
];

export const experience = [
  {
    id: 1,
    role: "Junior Software Developer",
    company: "Zuviar Technologies",
    location: "Dhaka, Bangladesh",
    period: "January 2026 – Present",
    current: true,
    description: [
      "Engineered and maintained full-stack web applications using Next.js, NestJS, and MongoDB, improving feature delivery speed through modular design.",
      "Designed and implemented SEO-optimized frontend interfaces leveraging Next.js SSR and SSG, reducing page load times and improving search visibility.",
      "Built and documented RESTful APIs consumed by frontend clients and third-party integrations, ensuring clear separation of concerns.",
      "Created a library of reusable React components, increasing development consistency and reducing duplication across multiple projects.",
      "Participated in agile sprint cycles, code reviews, and Git-based collaborative workflows to ensure code quality and on-time delivery.",
    ],
  },
  {
    id: 2,
    role: "Junior Web Developer",
    company: "SpaceZee",
    location: "Remote",
    period: "February 2025 – December 2025",
    current: false,
    description: [
      "Promoted from Intern to Junior Web Developer within 3 months based on performance and technical contributions.",
      "Architected and implemented a low-latency real-time communication platform using WebRTC and Socket.io, enabling peer-to-peer audio/video and messaging.",
      "Integrated Keycloak SSO and JWT-based authentication to provide secure, role-based access control across the application.",
      "Developed modular React UI components and responsive interfaces, improving user experience and maintainability.",
      "Built backend services and REST API integrations using Node.js and Express.js, handling data flow between services.",
      "Streamlined deployment workflows by containerizing the application stack using Docker, reducing environment inconsistency issues.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Real-Time Communication Platform",
    description:
      "Built a scalable, low-latency peer-to-peer communication system supporting real-time video, audio, and text messaging. Integrated Keycloak SSO for centralized identity management and secure user authentication across communication sessions.",
    tech: ["WebRTC", "Socket.io", "React.js", "Node.js", "Keycloak SSO"],
    color: "#7c3aed",
    github: "https://github.com/mksmmirhs",
    live: "",
    highlight: "Low-latency P2P communication",
  },
  {
    id: 2,
    title: "EdTech Platform",
    description:
      "Developed a full-stack educational platform supporting course management, user authentication, and content delivery. Applied SSR and SSG strategies in Next.js to optimize performance, reduce TTFB, and improve SEO rankings.",
    tech: ["Next.js", "NestJS", "MongoDB", "REST API", "SSR", "SSG"],
    color: "#00d4ff",
    github: "https://github.com/mksmmirhs",
    live: "",
    highlight: "SEO-optimized education platform",
  },
  {
    id: 3,
    title: "Finality Zero — Distributed Systems Research",
    description:
      "Researched and designed deterministic coordination models for distributed systems focused on strict message ordering and consistency. Conceptualized low-latency synchronization strategies and fault-tolerant designs applicable to high-availability backend architectures.",
    tech: ["Distributed Systems", "Fault Tolerance", "Consensus Algorithms"],
    color: "#f59e0b",
    github: "https://github.com/mksmmirhs",
    live: "",
    highlight: "Distributed consensus research",
  },
];

export const education = [
  {
    degree: "Bachelor of Science in Electrical and Electronics Engineering",
    institution: "East West University",
    location: "Dhaka, Bangladesh",
    year: "2015",
  },
];

export const languages = [
  { language: "Bangla", level: "Native" },
  { language: "English", level: "Fluent (Professional Working Proficiency)" },
  { language: "Hindi", level: "Conversational" },
];
