export interface LinkItem {
  name: string;
  handle: string;
  url: string;
  icon: "folder" | "work" | "message";
}

export interface EarlyProject {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface NowItem {
  text: string;
  active?: boolean;
}

export interface LogEntry {
  date: string;
  text: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    fullName: string;
    role: string;
    focus: string;
    location: string;
    semester: string;
    email: string;
    githubUsername: string;
  };
  now: {
    period: string;
    items: NowItem[];
  };
  log: LogEntry[];
  projects: EarlyProject[];
  links: LinkItem[];
  footer: {
    copyright: string;
    nav: { label: string; href: string }[];
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "yubraj",
    fullName: "Yub Raj Chaudhary",
    role: "BCA Student · Full-Stack & Backend Engineering",
    focus: "Building toward TypeScript, Python, PostgreSQL, and Applied AI",
    location: "Lalitpur, Nepal",
    semester: "3rd semester · Patan Multiple Campus, TU",
    email: "yubraj.dev.np@gmail.com",
    githubUsername: "yubraj-dev",
  },
  now: {
    period: "Dec 2026",
    items: [
      {
        text: "Completing 3rd-semester BCA coursework and exams at Patan Multiple Campus, TU",
        active: true,
      },
      {
        text: "Strengthening core JavaScript, DOM state, and CSS layout fundamentals",
      },
      {
        text: "Preparing my first TypeScript and Python backend builds for January 2027",
      },
    ],
  },
  log: [
    {
      date: "Dec 15",
      text: "Went to give exam of 2nd sem UX/UI Design"
    },
    {
      date: "Dec 14",
      text: "Updated personal site on Design.how with PP Mori and live GitHub activity",
    },
    {
      date: "Nov 26",
      text: "Pushed updates to Nepali Date Converter and Focus Space on GitHub Pages",
    },
    {
      date: "Nov 15",
      text: "Built responsive UI drills and a GitHub API lookup widget in CSS Practice",
    }
  ],
  projects: [
    {
      id: "focus-space",
      title: "Focus Space",
      tags: ["HTML", "CSS", "JavaScript"],
      summary:
        "A task list and countdown timer web app built in vanilla JavaScript.",
      highlights: [
        "Preset focus timers, live task counter, and light/dark theme switching without external frameworks.",
        "Built to practice managing timer intervals, DOM event listeners, and state updates cleanly.",
      ],
      githubUrl: "https://github.com/yubraj-dev/focus-space",
      liveUrl: "https://yubraj-dev.github.io/focus-space/",
    },
    {
      id: "nepali-date-converter",
      title: "Nepali Date Converter",
      tags: ["JavaScript", "HTML", "CSS"],
      summary:
        "Browser utility for converting between Bikram Sambat (BS) and Gregorian (AD) dates.",
      highlights: [
        "Maps non-uniform Nepali month lengths across years using lookup tables and day-offset arithmetic.",
        "Focused on handling leap-year boundaries and date input validation edge cases.",
      ],
      githubUrl: "https://github.com/yubraj-dev/Nepali-Date-Converter",
      liveUrl: "https://yubraj-dev.github.io/Nepali-Date-Converter/",
    },
    {
      id: "css-practice",
      title: "CSS Practice",
      tags: ["CSS", "HTML", "JavaScript"],
      summary:
        "A sandbox of small UI and frontend exercises while building foundational layout habits.",
      highlights: [
        "Includes responsive components, a GitHub API lookup drill, a marquee, and a basic todo list.",
      ],
      githubUrl: "https://github.com/yubraj-dev/css-practice",
    },
  ],
  links: [
    {
      name: "GitHub",
      handle: "@yubraj-dev",
      url: "https://github.com/yubraj-dev",
      icon: "folder",
    },
    {
      name: "LinkedIn",
      handle: "/in/yubraj-dev",
      url: "https://www.linkedin.com/in/yubraj-dev/",
      icon: "work",
    },
    {
      name: "Email",
      handle: "yubraj.dev.np@gmail.com",
      url: "mailto:yubraj.dev.np@gmail.com",
      icon: "message",
    },
  ],
  footer: {
    copyright: "Dec 2026 · Lalitpur, Nepal",
    nav: [
      { label: "Now", href: "/#now" },
      { label: "Projects", href: "/#projects" },
      { label: "Log", href: "/log" },
      { label: "Links", href: "/#links" },
    ],
  },
};
