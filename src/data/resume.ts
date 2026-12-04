export interface ResumeExperience {
  role: string
  company: string
  period: string
  location: string
  points: string[]
}

export interface ResumeProject {
  title: string
  technologies: string
  period?: string
  points: string[]
}

export interface ResumeEducationItem {
  degree: string
  school: string
  year: string
  score: string
}

export interface ResumeCertificationItem {
  title: string
  issuer: string
}

export interface ResumeSkillCategory {
  category: string
  items: string[]
}

export interface ResumeLeadership {
  title: string
  organization: string
  period: string
  description: string
  highlights?: string[]
}

export interface ResumeData {
  name: string
  title: string
  email: string
  phone: string
  website?: string
  location: string
  summary: string
  technicalSkills: ResumeSkillCategory[]
  projects: ResumeProject[]
  experience: ResumeExperience[]
  education: ResumeEducationItem[]
  certifications: ResumeCertificationItem[]
  achievements: string[]
  // Legacy compatibility fields
  leadership: ResumeLeadership[]
  skills: {
    category: string
    items: string[]
  }[]
}

export const resumeData: ResumeData = {
  name: "RUDRA NARAYANA BEHERA",
  title: "Software Engineer (Fresher) | Java Full Stack Developer",
  email: "rbbehera0487@gmail.com",
  phone: "+91-9938358160",
  website: "github.com",
  location: "Deogarh, Odisha, India",
  summary:
    "Computer Science and Engineering graduate with hands-on experience building full-stack web applications using Java, Spring Boot, React, and Node.js. Completed two internships and independently delivered three end-to-end projects covering backend architecture, RESTful API design, and relational database modeling. Seeking a Software Engineer role to apply strong programming fundamentals and problem-solving skills to build scalable, production-quality software.",
  technicalSkills: [
    {
      category: "Languages",
      items: ["Java", "JavaScript", "TypeScript", "SQL"]
    },
    {
      category: "Backend & Frameworks",
      items: ["Spring Boot", "Hibernate", "Node.js", "Express.js", "NestJS", "RESTful API Design"]
    },
    {
      category: "Frontend",
      items: ["React", "HTML5", "CSS3", "JavaScript"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Prisma ORM", "Mongoose ODM"]
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "Git", "GitHub", "CI/CD basics", "Agile Collaboration"]
    },
    {
      category: "Core Concepts",
      items: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Backend Architecture",
        "API Development"
      ]
    },
    {
      category: "Spoken Languages",
      items: ["English (Fluent)", "Hindi (Fluent)", "Odia (Fluent)"]
    }
  ],
  projects: [
    {
      title: "University Management System",
      technologies: "Java, PostgreSQL, React",
      points: [
        "Architected a University Management System backend using Java and PostgreSQL.",
        "Built and integrated a React front-end for the system."
      ]
    },
    {
      title: "Learning Management System (LMS) Platform",
      technologies: "NestJS, Next.js, Prisma, PostgreSQL",
      points: [
        "Designed and built a full-stack LMS end-to-end as a solo project, applying backend architecture principles using NestJS's modular, layered structure that mirrors enterprise Java/Spring design patterns.",
        "Developed RESTful APIs with Express.js and structured services within a controller-service-module architecture.",
        "Modeled the relational database schema and integrated Prisma ORM with PostgreSQL for reliable data persistence."
      ]
    },
    {
      title: "Job Portal System",
      technologies: "HTML, CSS, JavaScript, Node.js, Express.js, MongoDB",
      points: [
        "Built a full-stack job portal connecting job seekers and employers, with role-based registration for each user type.",
        "Implemented features for job search, application tracking, and job posting to streamline the hiring workflow.",
        "Used EJS for server-side templating and Mongoose ODM for MongoDB data modeling."
      ]
    }
  ],
  experience: [
    {
      role: "Web Development Intern",
      company: "RINEX Education",
      period: "Summer Internship",
      location: "India (Remote)",
      points: [
        "Completed a summer internship focused on web development, gaining practical experience with front-end and back-end technologies."
      ]
    },
    {
      role: "Web Development Intern",
      company: "ACMEGRADE",
      period: "Internship",
      location: "India (Remote)",
      points: [
        "Completed an internship applying web development skills to real-world tasks and collaborative project work."
      ]
    }
  ],
  education: [
    {
      degree: "B.Tech, Computer Science and Engineering",
      school: "GIET University, Gunupur",
      year: "2024",
      score: "CGPA: 6.88"
    },
    {
      degree: "Higher Secondary (+2 Science)",
      school: "K.V. Deogarh, CBSE",
      year: "2021",
      score: "72%"
    },
    {
      degree: "Secondary (10th)",
      school: "K.V. Deogarh, CBSE",
      year: "2019",
      score: "67.4%"
    }
  ],
  certifications: [
    {
      title: "Introduction to Internet of Things",
      issuer: "NPTEL"
    },
    {
      title: "C Certification Exam",
      issuer: "Spoken Tutorial"
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "Coursera"
    },
    {
      title: "Cambridge Capable Program Certificate",
      issuer: "Cambridge University"
    },
    {
      title: "Quantum Computing Certificate",
      issuer: "Specialized Training"
    },
    {
      title: "Wipro TalentNext — .NET Full Stack",
      issuer: "Wipro"
    }
  ],
  achievements: [
    "5-Star rating in Python Programming on HackerRank.",
    "Participated in a competitive problem-solving event."
  ],
  // Legacy compatibility mapping
  leadership: [
    {
      title: "5-Star Python Programmer",
      organization: "HackerRank",
      period: "Verified",
      description: "Achieved top 5-star competency rating in Python problem solving and programming logic."
    },
    {
      title: "Competitive Problem Solver",
      organization: "Collegiate Programming",
      period: "Active",
      description: "Participated in competitive problem-solving events solving algorithmic and data structure challenges."
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["Java", "JavaScript", "TypeScript", "SQL"]
    },
    {
      category: "Backend & Frameworks",
      items: ["Spring Boot", "Hibernate", "Node.js", "Express.js", "NestJS", "RESTful APIs"]
    },
    {
      category: "Frontend & DBs",
      items: ["React", "HTML5/CSS3", "PostgreSQL", "MongoDB", "Prisma ORM", "Mongoose"]
    },
    {
      category: "DevOps & Core",
      items: ["AWS", "Git/GitHub", "Data Structures & Algorithms", "OOP", "Relational Modeling"]
    }
  ]
}
