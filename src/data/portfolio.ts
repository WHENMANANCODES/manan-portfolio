export const profile = {
  name: "Manan Jain",
  firstName: "Manan",
  lastName: "Jain",
  role: "Final-year Computer Science student",
  location: "Jaipur, Rajasthan, India",
  status: "Open to internships and entry-level roles",
  currentFocus: "Full-stack development and problem solving",
  intro:
    "I build full-stack apps and AI features, from API design through deployment.",
  email: "mananjain564@gmail.com",
  resumeUrl: "/Manan_Jain_Resume.pdf",
};

// Leave a URL as "" and the link is hidden automatically.
export const links = {
  github: "https://github.com/WHENMANANCODES",
  linkedin: "https://www.linkedin.com/in/manan-jain-80263828b/",
  leetcode: "https://leetcode.com/u/JainManan/",
};
export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "JECRC University, Jaipur",
  years: "2023 – 2027",
  cgpa: "8.55",
};

export const dsa = {
  solved: "250+",
  platforms: ["LeetCode", "GeeksforGeeks"],
  language: "C++",
  topics: ["Arrays", "Linked Lists", "Trees", "Recursion", "Greedy Algorithms", "Dynamic Programming", "Graphs", "Hashing"],
  philosophy:
    "Understand the pattern, not just the solution. Break the problem down, solve the smallest version, then build back up.",
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  role: string;
  period: string;
  stack: string[];
  features: string[];
  github: string;
  live: string;
  screenshots: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    id: "dsa-prep-dashboard",
    title: "DSA Prep Dashboard",
    tagline: "A full-stack tracker for DSA practice, streaks and progress.",
    problem:
      "Practice progress is scattered across platforms and notebooks. This keeps problem logs, streaks and topic-wise stats in one personal dashboard.",
    role: "Solo developer: design, frontend, backend, deployment",
    period: "Dec 2025 – Feb 2026",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas", "JWT"],
    features: [
      "Problem logging and streak monitoring",
      "JWT authentication with bcrypt hashing, multi-user",
      "Topic-wise analytics and difficulty tracking",
      "Automated streak calculation",
      "Deployed on Vercel (frontend) and Render (backend)",
    ],
   github: "https://github.com/WHENMANANCODES/Interview-Prep-Dashboard",
live: "https://dsa-prep-dashboard.vercel.app/login", 
    screenshots: [
      { src: "/projects/dsa-prep-login.png", alt: "DSA Tracker sign in screen" },
      { src: "/projects/dsa-prep-dashboard.png", alt: "DSA Tracker dashboard with problem totals, sheet progress, and recent activity" },
      { src: "/projects/dsa-prep-sheets.png", alt: "DSA Tracker practice sheets with progress across four DSA sheets" },
      { src: "/projects/dsa-prep-problems.png", alt: "DSA Tracker problem list with topic filters and solving history" },
      { src: "/projects/dsa-prep-weekly.png", alt: "DSA Tracker weekly performance charts" },
      { src: "/projects/dsa-prep-streak.png", alt: "DSA Tracker streak statistics and difficulty breakdown" },
      { src: "/projects/dsa-prep-logout.png", alt: "DSA Tracker logout confirmation dialog" },
    ],
  },
  {
    id: "perfect-post",
    title: "Perfect Post",
    tagline: "An AI content studio that turns a photo into a ready-to-post caption.",
    problem:
      "Writing a good caption and picking a matching sound takes longer than taking the photo. Perfect Post reads the image and drafts both.",
    role: "Solo developer: full stack and deployment",
    period: "Apr 2026 – Jun 2026",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "Gemini AI API", "Cloudinary", "Multer", "iTunes Search API"],
    features: [
      "Image analysis with the Gemini API",
      "Platform-specific captions and hashtags for Instagram, LinkedIn and Twitter",
      "Mood-based 30-second soundtrack previews via the iTunes Search API",
      "Image uploads handled with Multer and Cloudinary",
      "Deployed on Vercel (frontend) and Render (backend)",
    ],
    github: "https://github.com/WHENMANANCODES/Perfect-Post",
live: "https://perfect-post.vercel.app/",
    screenshots: [
      { src: "/projects/perfect-post.png", alt: "Perfect Post content creation screen with upload canvas and destination options" },
      { src: "/projects/perfect-post-result.png", alt: "Perfect Post generated caption and soundtrack recommendations for a palace photo" },
    ],
  },
];

export type JourneyEntry = { when: string; title: string; detail: string };

export const journey: JourneyEntry[] = [
  { when: "2023", title: "Started B.Tech in CSE", detail: "JECRC University, Jaipur. Current CGPA 8.55." },
  { when: "Dec 2025", title: "Built DSA Prep Dashboard", detail: "First full MERN product, deployed to production." },
  { when: "Apr 2026", title: "Built Perfect Post", detail: "Worked with the Gemini API, Cloudinary and the iTunes Search API." },
];

export const skills = [
  { group: "Languages", items: ["C++", "JavaScript (ES6+)", "SQL"] },
  { group: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Database", items: ["MongoDB", "MySQL"] },
  { group: "CS fundamentals", items: ["DSA", "OOP", "Operating Systems", "DBMS"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Vercel", "Render"] },
];

export const certifications = [
  "DSA Certification, Apna College",
  "Salesforce Developer Workshop, ID8 DevHub",
  "Claude 101, Anthropic",
  "Soft Skills, NPTEL",
];

export const currentFocus = [
  "Strengthening core CS fundamentals",
  "Practicing DSA in C++",
  "Building full-stack applications",
  "Exploring AI-powered products",
  "Preparing for software engineering opportunities",
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const about = {
  statement: "I build full-stack products that make everyday work easier.",
  paragraphs: [
    "I'm a final-year Computer Science student at JECRC University in Jaipur. I like understanding how things work underneath, then using that to build something people can actually use.",
    "Most of my learning happens by building. The DSA Prep Dashboard is a full MERN app for tracking practice, and Perfect Post uses the Gemini API to turn a photo into captions and a matching soundtrack. Both are deployed on Vercel and Render.",
    "Alongside projects I practice data structures and algorithms in C++.",
  ],
  facts: [
    { label: "Studying", value: "B.Tech in Computer Science & Engineering, 2023 – 2027" },
    { label: "Building", value: "MERN apps and AI-powered tools" },
    { label: "Learning", value: "Core CS fundamentals, DSA in C++, and how to ship AI features" },
    { label: "Away from the screen", value: "Badminton and reading" },
  ],
};
