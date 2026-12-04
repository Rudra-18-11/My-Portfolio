import { assetUrl } from '../utils/assetUrl'

export interface SocialLink {
  label: string
  url: string
  username: string
  icon: string
}

export interface PillChip {
  label: string
  icon: string
  url?: string
}

export interface LockScreenConfig {
  roleLabel: string
  unlockLabel: string
  unlockHint: string
  chips: PillChip[]
}

export interface ProfileData {
  name: string
  preferredName: string
  tagline: string
  title: string
  location: string
  status: string
  bio: string[]
  avatar: string
  email: string
  phone: string
  socials: SocialLink[]
  lockscreen: LockScreenConfig
  stats: {
    label: string
    value: string
  }[]
  interests: string[]
  quote: {
    text: string
    author: string
  }
}

export const profileData: ProfileData = {
  name: "Rudra Narayana Behera",
  preferredName: "Rudra",
  tagline: "Computer Science graduate & Java Full Stack Developer building scalable, robust web architectures.",
  title: "Software Engineer (Fresher) | Java Full Stack Developer",
  location: "Deogarh, Odisha, India",
  status: "Seeking Software Engineer & Full-Stack roles",
  bio: [
    "Computer Science and Engineering graduate with hands-on experience building full-stack web applications using Java, Spring Boot, React, and Node.js.",
    "Completed two internships at RINEX Education and ACMEGRADE, and independently delivered three end-to-end projects covering backend architecture, RESTful API design, and relational database modeling.",
    "Seeking a Software Engineer role to apply strong programming fundamentals and problem-solving skills to build scalable, production-quality software."
  ],
  avatar: assetUrl("assets/avatar.jpg"),
  email: "rbbehera0487@gmail.com",
  phone: "+91-9938358160",
  socials: [
    {
      label: "Instagram",
      url: "https://www.instagram.com/luis_here__/",
      username: "@luis_here__",
      icon: "Instagram"
    },
    {
      label: "GitHub",
      url: "https://github.com",
      username: "@rudrabehera",
      icon: "Github"
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com",
      username: "rudra-narayana-behera",
      icon: "Linkedin"
    },
    {
      label: "Email",
      url: "mailto:rbbehera0487@gmail.com",
      username: "rbbehera0487@gmail.com",
      icon: "Mail"
    }
  ],
  lockscreen: {
    roleLabel: "JAVA FULL STACK DEVELOPER",
    unlockLabel: "CLICK TO UNLOCK",
    unlockHint: "CLICK ANYWHERE TO ENTER PORTFOLIO",
    chips: [
      {
        label: "Java & Spring Boot",
        icon: "coffee"
      },
      {
        label: "React & Node.js",
        icon: "layers"
      }
    ]
  },
  stats: [
    { label: "End-to-End Projects", value: "3" },
    { label: "Internships", value: "2" },
    { label: "HackerRank Python", value: "5-Star" },
    { label: "B.Tech CGPA", value: "6.88" }
  ],
  interests: [
    "Java & Spring Boot Ecosystem",
    "Relational & Document Databases (PostgreSQL, MongoDB)",
    "Data Structures & Competitive Problem Solving",
    "Modern Full-Stack Engineering (React, Next.js, NestJS)",
    "RESTful API Architecture & Clean Code"
  ],
  quote: {
    text: "Strive for simplicity in design and robustness in code.",
    author: "Software Engineering Principle"
  }
}
