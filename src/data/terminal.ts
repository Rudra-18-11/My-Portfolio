export interface CommandResponse {
  type: "text" | "error" | "table" | "neofetch" | "list"
  content: string | string[]
}

export const terminalData = {
  welcomeBanner: [
    "Welcome to Rudra's PortfolioOS v15.2 (Java Full Stack Environment)",
    "Type 'help' to see available interactive commands.",
    "Try 'about', 'skills', 'projects', 'experience', 'contact', or 'neofetch'."
  ],
  promptUser: "rudra@portfolio",
  helpCommands: [
    { cmd: "help", desc: "List all available interactive terminal commands" },
    { cmd: "about", desc: "Display quick summary & background about Rudra" },
    { cmd: "projects", desc: "List featured software projects & links" },
    { cmd: "skills", desc: "Print engineering technical competencies" },
    { cmd: "experience", desc: "Show recent work history & internships" },
    { cmd: "contact", desc: "Get direct email & social contact details" },
    { cmd: "neofetch", desc: "Render portfolio system information & ASCII logo" },
    { cmd: "theme <name>", desc: "Switch theme: blue, purple, green, dark" },
    { cmd: "clear", desc: "Clear the terminal screen buffer" },
    { cmd: "date", desc: "Print current local date and time" },
    { cmd: "whoami", desc: "Print current active user handle" },
    { cmd: "echo <msg>", desc: "Print custom text string" },
    { cmd: "sudo <cmd>", desc: "Execute command as superuser" },
    { cmd: "cat <file>", desc: "Print content of virtual file" }
  ],
  neofetchInfo: {
    ascii: [
      "                    'c.          ",
      "                 ,xNMM.          ",
      "               .OMMMMo           ",
      "               OMMM0,            ",
      "     .;loddo:.  .olloddol;.      ",
      "   cKMMMMMMMMMMNWMMMMMMMMMM0:    ",
      " .KMMMMMMMMMMMMMMMMMMMMMMMWd.    ",
      " XMMMMMMMMMMMMMMMMMMMMMMMX.      ",
      ";MMMMMMMMMMMMMMMMMMMMMMMM:       ",
      ":MMMMMMMMMMMMMMMMMMMMMMMM:       ",
      ".NMMMMMMMMMMMMMMMMMMMMMMMd       ",
      " kMMMMMMMMMMMMMMMMMMMMMMMMx.     ",
      " .XMMMMMMMMMMMMMMMMMMMMMMMMK.    ",
      "   kx.O0O.              .xo      "
    ],
    details: [
      { key: "User", val: "Rudra Narayana Behera" },
      { key: "Role", val: "Java Full Stack Developer" },
      { key: "Education", val: "B.Tech CSE — GIET University" },
      { key: "OS", val: "Portfolio macOS Sequoia 15.2" },
      { key: "Host", val: "Developer Workstation (Java 21 / Node 20)" },
      { key: "Stack", val: "Java, Spring Boot, React, Node.js, PostgreSQL" },
      { key: "HackerRank", val: "5-Star Python" },
      { key: "Shell", val: "zsh 5.9 (PortfolioOS)" },
      { key: "Terminal", val: "PortfolioOS Terminal" }
    ]
  }
}
