import { assetUrl } from '../utils/assetUrl'

export interface AboutData {
  avatar: string
  name: string
  roleAndYear: string
  bioParagraphs: string[]
  currentWork: {
    labName: string
    labUrl: string
    appName: string
    appUrl: string
  }
}

export const aboutData: AboutData = {
  avatar: assetUrl("assets/avatar.jpg"),
  name: "Rudra Narayana Behera",
  roleAndYear: "Software Engineer (Fresher) | Java Full Stack Developer",
  bioParagraphs: [
    "I am a Computer Science and Engineering graduate from GIET University, Gunupur with hands-on experience building full-stack web applications using Java, Spring Boot, React, and Node.js.",
    "I have completed two internships at RINEX Education and ACMEGRADE, gaining practical experience in both front-end and back-end web development, API integration, and collaborative problem-solving.",
    "Independently, I have delivered three end-to-end full-stack projects: an enterprise-patterned Learning Management System (LMS) using NestJS and Prisma ORM, a University Management System using Java and PostgreSQL, and a role-based Job Portal System in Node.js, Express, and MongoDB.",
    "I hold a 5-Star rating in Python on HackerRank, certifications in IoT, Machine Learning, and Full Stack development, and I am actively seeking a Software Engineer role to build scalable, production-quality software."
  ],
  currentWork: {
    labName: "GIET University",
    labUrl: "https://www.giet.edu",
    appName: "Java Full Stack Projects",
    appUrl: "https://github.com"
  }
}
