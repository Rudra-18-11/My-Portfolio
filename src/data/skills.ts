export interface SkillGroup {
  category: string
  description: string
  skills: {
    name: string
    level: number // 0 - 100
    experience: string
    featured?: boolean
  }[]
}

export const skillsData: SkillGroup[] = [
  {
    category: "Languages",
    description: "Core programming languages for robust backends and interactive web apps.",
    skills: [
      { name: "Java (Core, Collections, OOP)", level: 92, experience: "Academic & Projects", featured: true },
      { name: "JavaScript (ES6+)", level: 90, experience: "Projects & Internships", featured: true },
      { name: "TypeScript", level: 86, experience: "Projects", featured: true },
      { name: "SQL", level: 88, experience: "Academic & Projects", featured: true },
      { name: "Python (HackerRank 5-Star)", level: 90, experience: "Problem Solving", featured: true }
    ]
  },
  {
    category: "Backend & Frameworks",
    description: "Layered enterprise architectures, MVC design, and RESTful API endpoints.",
    skills: [
      { name: "Spring Boot", level: 88, experience: "Full Stack Projects", featured: true },
      { name: "Hibernate / JPA", level: 84, experience: "ORM Persistence" },
      { name: "Node.js & Express.js", level: 88, experience: "Projects & Internships", featured: true },
      { name: "NestJS (Modular Architecture)", level: 85, experience: "LMS Platform Project", featured: true },
      { name: "RESTful API Design", level: 90, experience: "Full Stack Design", featured: true }
    ]
  },
  {
    category: "Frontend Development",
    description: "Responsive user interfaces, state management, and modern component design.",
    skills: [
      { name: "React", level: 88, experience: "Full Stack Projects", featured: true },
      { name: "HTML5 & CSS3", level: 92, experience: "Web Development", featured: true },
      { name: "Tailwind CSS & Modern UI", level: 88, experience: "Portfolio & Apps" },
      { name: "EJS Server-Side Templating", level: 82, experience: "Job Portal Project" }
    ]
  },
  {
    category: "Databases & ORM",
    description: "Relational and document database design, schemas, and object-relational mapping.",
    skills: [
      { name: "PostgreSQL", level: 88, experience: "Relational Schemas", featured: true },
      { name: "MongoDB", level: 86, experience: "Document Schemas", featured: true },
      { name: "Prisma ORM", level: 85, experience: "Type-Safe DB Access", featured: true },
      { name: "Mongoose ODM", level: 85, experience: "Schema Validation" }
    ]
  },
  {
    category: "Cloud, DevOps & Core CS",
    description: "Version control, foundational cloud concepts, and algorithms.",
    skills: [
      { name: "Data Structures & Algorithms", level: 88, experience: "Core CS", featured: true },
      { name: "Object-Oriented Programming (OOP)", level: 92, experience: "Core CS", featured: true },
      { name: "Git & GitHub", level: 90, experience: "Version Control", featured: true },
      { name: "AWS Cloud Basics", level: 78, experience: "Cloud Deployment" },
      { name: "CI/CD Basics & Agile Collaboration", level: 80, experience: "Team Workflows" }
    ]
  },
  {
    category: "Spoken Languages",
    description: "Languages for communication, technical writing, and collaborative teamwork.",
    skills: [
      { name: "English", level: 100, experience: "Fluent", featured: true },
      { name: "Hindi", level: 100, experience: "Fluent", featured: true },
      { name: "Odia", level: 100, experience: "Native / Fluent", featured: true }
    ]
  }
]
