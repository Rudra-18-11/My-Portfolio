export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  period: string
  type: string
  summary: string
  achievements: string[]
  technologies: string[]
}

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Web Development Intern",
    company: "RINEX Education",
    location: "India (Remote)",
    period: "Summer Internship",
    type: "Internship",
    summary:
      "Completed a summer internship focused on web development, gaining hands-on practical experience with front-end and back-end technologies.",
    achievements: [
      "Built interactive web interfaces using HTML5, CSS3, JavaScript, and modern front-end design techniques.",
      "Developed and consumed RESTful API endpoints for dynamic client-server communication.",
      "Collaborated in an agile setting, utilizing Git and GitHub for version control and iterative project milestones."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "RESTful API", "Git", "GitHub"]
  },
  {
    id: "exp-2",
    role: "Web Development Intern",
    company: "ACMEGRADE",
    location: "India (Remote)",
    period: "Internship",
    type: "Internship",
    summary:
      "Completed an internship applying full-stack web development skills to real-world tasks and collaborative software delivery.",
    achievements: [
      "Applied full-stack web engineering concepts to build dynamic components and database-backed workflows.",
      "Gained practical experience with server-side logic, routing, and data modeling in real-world scenarios.",
      "Participated in collaborative team sprints, problem-solving sessions, and code optimization tasks."
    ],
    technologies: ["JavaScript", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Git"]
  }
]
