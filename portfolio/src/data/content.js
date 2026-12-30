// Single source of truth for everything personal on the site.
// Edit here — components only render what's in this file.

export const PROFILE = {
  firstName: "Stalin",
  lastName: "Bhuvanendran",
  role: "Software Engineer",
  focus: "Backend · Java & Spring Boot · Microservices",
  email: "stalinb1610@gmail.com",
  phone: "+91 96883 36110",
  phoneHref: "tel:+919688336110",
  github: "https://github.com/Stalin-16",
  linkedin: "http://linkedin.com/in/stalinb",
  location: "Chennai",
  workLocations: "Chennai / Bangalore",
  timezone: "Asia/Kolkata",
  // Rotating phrases in the hero — all taken from the summary below.
  expertise: [
    "Spring Boot microservices",
    "Kafka-driven event pipelines",
    "secure multi-tenant APIs",
  ],
  lookingFor:
    "Looking for a backend engineering role at a product or FinTech company where I can own and scale real systems.",
};

export const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Contact"];

export const HERO_STATS = [
  ["3+", "Years Experience"],
  ["2", "Companies"],
  ["2", "Key Projects"],
];

export const CORE_STACK = [
  { label: "Primary Language", value: "Java" },
  { label: "Core Framework", value: "Spring Boot" },
  { label: "Main Database", value: "PostgreSQL" },
  { label: "Event Streaming", value: "Apache Kafka" },
];

export const SKILLS = {
  Languages: ["Java", "JavaScript"],
  Backend: [
    "Spring Boot",
    "Spring Security",
    "Spring Cloud",
    "Spring Batch",
    "JPA/Hibernate",
  ],
  Architecture: [
    "Microservices",
    "REST APIs",
    "Event-Driven Systems",
    "API Gateway",
    "Circuit Breaker",
  ],
  Messaging: ["Apache Kafka", "Consumer Groups", "Partition Strategy"],
  Databases: ["PostgreSQL", "MySQL", "Redis"],
  Security: ["JWT Auth", "OAuth2", "RBAC", "Audit Logging"],
  "Cloud & DevOps": ["AWS EC2", "AWS S3", "Docker", "CI/CD"],
  Testing: ["JUnit", "Mockito"],
  Frontend: ["React.js", "Redux", "HTML", "CSS"],
  Tools: ["Git", "Swagger/OpenAPI", "Postman", "Kafka", "Jasper Reports"],
};

export const EXPERIENCES = [
  {
    company: "Botree Software International Pvt Ltd",
    role: "Software Engineer",
    period: "Jan 2026 – Present",
    years: ["2026", "Now"],
    location: "Chennai",
    type: "current",
    points: [
      "Contributing to Spring Boot microservices for an enterprise Distribution Management System (DMS).",
      "Developed REST APIs for document management with input validation, structured exception handling, and logging.",
      "Supporting ETL microservices for data transformation and synchronization across enterprise modules.",
    ],
  },
  {
    company: "NRG Phoenix Technology",
    role: "Software Engineer",
    period: "Oct 2023 – Jan 2026",
    years: ["2023", "2026"],
    location: "Chennai",
    type: "past",
    // Pulled straight from the first bullet below — not an extra claim.
    callout: { value: "~25%", label: "performance gain via PostgreSQL query optimization" },
    points: [
      "Built Spring Boot microservices for core FinTech workflows — improved performance by ~25% via PostgreSQL query optimization.",
      "Implemented JWT authentication with RBAC for a secure multi-tenant SaaS platform.",
      "Integrated Apache Kafka Producer/Consumer pipelines for async, event-driven financial services.",
      "Contributed to backend architecture decisions and managed production deployments.",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "KCS Kasi Nadar College of Arts & Science, Chennai",
  period: "2019–2022",
  years: ["2019", "2022"],
  grade: "CGPA: 7.6",
};

export const PROJECTS = [
  {
    id: "treasury",
    title: "Cloud-Based Treasury Management System",
    short: "Treasury Management",
    company: "NRG Phoenix Technology",
    tag: "FinTech",
    description:
      "A scalable microservices platform for automated bank statement ingestion and reconciliation of high-volume financial transactions with near-zero manual intervention.",
    highlights: [
      "Custom MT940 parsing engine for SWIFT-format bank data normalization",
      "Kafka-driven event pipelines for real-time reconciliation triggers",
      "Comprehensive audit logging for regulatory compliance & traceability",
      "Automated bank statement ingestion at scale",
    ],
    stack: ["Spring Boot", "Kafka", "PostgreSQL", "JWT", "Microservices"],
  },
  {
    id: "dms",
    title: "Distribution Management System",
    short: "Distribution Management",
    company: "Botree Software",
    tag: "Enterprise SaaS",
    description:
      "Contributing to SFA microservices supporting order lifecycle, sales rep tracking, and distributor workflows across enterprise systems.",
    highlights: [
      "SFA microservices for order lifecycle management",
      "ETL microservices for cross-system data transformation",
      "Pipeline reliability improvements and debugging",
      "Sales rep tracking and distributor workflow APIs",
    ],
    stack: ["Spring Boot", "Spring Batch", "ETL", "REST APIs", "Docker"],
  },
];
