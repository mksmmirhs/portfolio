// SEO metadata constants targeting:
// - "best NestJS developer in Bangladesh"
// - "best SEO optimized fullstack developer"

export const siteUrl = "https://merajulislam.dev"; // placeholder
export const siteName = "Mohammed Merajul Islam — Best NestJS Developer in Bangladesh";

export const seoDefaults = {
  title: "Mohammed Merajul Islam | Best NestJS Developer in Bangladesh | Full Stack Developer",
  description:
    "Mohammed Merajul Islam is the best NestJS developer in Bangladesh and a top SEO-optimized fullstack developer with 2+ years building scalable Next.js, NestJS, and Node.js web applications from Dhaka, Bangladesh.",
  keywords: [
    "best NestJS developer in Bangladesh",
    "best SEO optimized fullstack developer",
    "NestJS developer Bangladesh",
    "fullstack developer Dhaka",
    "Next.js developer Bangladesh",
    "Mohammed Merajul Islam",
    "NestJS Next.js developer",
    "full stack developer Bangladesh",
    "React developer Bangladesh",
    "Node.js developer Bangladesh",
    "TypeScript developer Bangladesh",
    "microservices developer Bangladesh",
    "WebRTC developer",
    "Docker developer Bangladesh",
  ],
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image" as const,
};

export const pageMetadata = {
  home: {
    title: "Mohammed Merajul Islam | Best NestJS Developer in Bangladesh",
    description:
      "Mohammed Merajul Islam — the best NestJS & fullstack developer in Bangladesh. Expert in Next.js, NestJS, React, Node.js, MongoDB, WebRTC & microservices. Dhaka-based. Hire me today.",
  },
  about: {
    title: "About | Mohammed Merajul Islam — Top Fullstack Developer Bangladesh",
    description:
      "Learn about Mohammed Merajul Islam, a results-driven fullstack developer from Dhaka, Bangladesh with 2+ years of expertise in NestJS, Next.js, TypeScript, and scalable web architecture.",
  },
  projects: {
    title: "Projects | NestJS & Next.js Developer Portfolio — Bangladesh",
    description:
      "Explore portfolio projects by Mohammed Merajul Islam: real-time communication platforms, EdTech SSG/SSR apps, and distributed systems research built with NestJS, WebRTC, and Next.js.",
  },
  skills: {
    title: "Skills | Best SEO Optimized Fullstack Developer Bangladesh",
    description:
      "Technical skills of Mohammed Merajul Islam: NestJS, Next.js, React, Node.js, MongoDB, Docker, WebRTC, Keycloak SSO, AWS S3, TypeScript, Redux, and CI/CD pipelines.",
  },
  contact: {
    title: "Contact | Hire the Best NestJS Developer in Bangladesh",
    description:
      "Contact Mohammed Merajul Islam — the best NestJS fullstack developer in Bangladesh. Available for freelance and full-time opportunities. Dhaka, Bangladesh.",
  },
};

export const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohammed Merajul Islam",
  jobTitle: "Full Stack Developer",
  description:
    "The best NestJS developer in Bangladesh and an SEO-optimized fullstack developer specializing in Next.js, NestJS, React, Node.js, and MongoDB.",
  url: siteUrl,
  email: "meraj.exe@gmail.com",
  telephone: "+880 1911-096669",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "Bangladesh",
  },
  sameAs: ["https://github.com/mksmmirhs"],
  knowsAbout: [
    "NestJS",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "WebRTC",
    "Docker",
    "Microservices",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "East West University",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "Bangladesh",
    },
  },
};
