import { assetUrl } from '../utils/assetUrl'

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: "Fullstack" | "AI / ML" | "Systems" | "Frontend"
  year: string
  image: string
  description: string
  highlights: string[]
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  metrics?: { label: string; value: string }[]
  featured: boolean
}

export const projectsData: ProjectItem[] = [
  {
    id: "university-management",
    title: "University Management System",
    subtitle: "Enterprise Academic & Administrative Management System",
    category: "Fullstack",
    year: "2024",
    image: assetUrl("assets/projects/project1.svg"),
    description:
      "Architected a University Management System backend using Java and PostgreSQL, integrated with an interactive React front-end for comprehensive student, course, and faculty management.",
    highlights: [
      "Architected a University Management System backend using Java and PostgreSQL.",
      "Built and integrated a React front-end for the system.",
      "Modeled relational database schemas to handle student enrollment, course registration, and faculty assignments efficiently."
    ],
    techStack: ["Java", "PostgreSQL", "React", "RESTful API", "Spring Boot", "SQL"],
    githubUrl: "https://github.com",
    metrics: [
      { label: "Backend", value: "Java / SQL" },
      { label: "Frontend", value: "React" },
      { label: "Database", value: "PostgreSQL" }
    ],
    featured: true
  },
  {
    id: "lms-platform",
    title: "Learning Management System (LMS) Platform",
    subtitle: "Enterprise-grade Modular Layered Full-Stack Platform",
    category: "Fullstack",
    year: "2024",
    image: assetUrl("assets/projects/project2.svg"),
    description:
      "Designed and built a full-stack LMS end-to-end as a solo project, applying backend architecture principles using NestJS's modular, layered structure that mirrors enterprise Java/Spring design patterns.",
    highlights: [
      "Designed and built a full-stack LMS end-to-end as a solo project, applying backend architecture principles using NestJS's modular, layered structure that mirrors enterprise Java/Spring design patterns.",
      "Developed RESTful APIs with Express.js and structured services within a controller-service-module architecture.",
      "Modeled the relational database schema and integrated Prisma ORM with PostgreSQL for reliable data persistence."
    ],
    techStack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Express.js", "TypeScript"],
    githubUrl: "https://github.com",
    metrics: [
      { label: "Architecture", value: "Modular Layered" },
      { label: "ORM", value: "Prisma" },
      { label: "Database", value: "PostgreSQL" }
    ],
    featured: true
  },
  {
    id: "job-portal",
    title: "Job Portal System",
    subtitle: "Full-Stack Recruitment & Application Tracking Platform",
    category: "Fullstack",
    year: "2023",
    image: assetUrl("assets/projects/project3.svg"),
    description:
      "Built a full-stack job portal connecting job seekers and employers, featuring role-based authentication, interactive job search, application tracking, and an end-to-end hiring workflow.",
    highlights: [
      "Built a full-stack job portal connecting job seekers and employers, with role-based registration for each user type.",
      "Implemented features for job search, application tracking, and job posting to streamline the hiring workflow.",
      "Used EJS for server-side templating and Mongoose ODM for MongoDB data modeling."
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JavaScript", "HTML5", "CSS3", "EJS"],
    githubUrl: "https://github.com",
    metrics: [
      { label: "Access Control", value: "Role-Based" },
      { label: "Data Modeling", value: "Mongoose ODM" },
      { label: "Database", value: "MongoDB" }
    ],
    featured: true
  },
  {
    id: "spring-microservices",
    title: "Distributed Spring Boot REST Backend",
    subtitle: "Scalable Java microservices with Hibernate & PostgreSQL",
    category: "Systems",
    year: "2024",
    image: assetUrl("assets/projects/project4.svg"),
    description:
      "A high-availability backend service built with Spring Boot, Hibernate ORM, and PostgreSQL. Demonstrates clean OOP design patterns, connection pooling, and RESTful API endpoints.",
    highlights: [
      "Structured MVC backend with robust service layer and repository abstractions",
      "Designed connection pooling and optimized SQL queries with relational indexes",
      "Implemented JWT authentication and role-based route guards"
    ],
    techStack: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "RESTful API", "AWS"],
    githubUrl: "https://github.com",
    metrics: [
      { label: "Pattern", value: "MVC / Service Layer" },
      { label: "ORM", value: "Hibernate" }
    ],
    featured: true
  },
  {
    id: "portfolio-os",
    title: "Portfolio macOS Interactive OS",
    subtitle: "Desktop Web Operating System with Interactive Apps",
    category: "Frontend",
    year: "2024",
    image: assetUrl("assets/projects/project5.svg"),
    description:
      "A responsive, desktop-class web operating system portfolio built with modern React, TypeScript, and Tailwind CSS. Features window management, terminal emulator, audio synth, and custom themes.",
    highlights: [
      "Draggable, resizable multi-window manager with active z-index stacking",
      "Interactive terminal emulator with command parser and system info",
      "Accessible, fluid UI with light/dark glassmorphic color themes"
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Web Audio API", "Vite"],
    githubUrl: "https://github.com",
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Performance", value: "98+" }
    ],
    featured: true
  }
]
