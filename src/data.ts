import { Project, Skill, Education } from './types';

export const PERSONAL_INFO = {
  name: "Bhavya Sree Kandur",
  title: "B.Tech Computer Science Student",
  college: "KLH (Koneru Lakshmaiah Education Foundation, Hyderabad)",
  email: "bhavyasree.kandur@klh.edu.in",
  phone: "9876543210",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  about: "I am a passionate B.Tech Computer Science student with a strong interest in software engineering and web development. I love building practical projects, coding algorithms, and designing clean interfaces. Currently, I am mastering HTML, CSS, React, and modern programming languages, with future aspirations to explore Artificial Intelligence and Machine Learning (AI & ML).",
};

export const SKILLS: Skill[] = [
  { name: "Java Coding", category: "Languages", level: 85, iconName: "Coffee" },
  { name: "C Programming", category: "Languages", level: 80, iconName: "Cpu" },
  { name: "HTML5 / Semantic Web", category: "Frontend", level: 90, iconName: "Html5" },
  { name: "CSS3 & Modern Layouts", category: "Frontend", level: 85, iconName: "Palette" },
  { name: "JavaScript (ES6+)", category: "Frontend", level: 75, iconName: "Code" },
  { name: "React.js", category: "Frontend", level: 70, iconName: "Atom" },
  { name: "Tailwind CSS", category: "Frontend", level: 80, iconName: "Wind" },
  { name: "Git & Version Control", category: "Tools & Platforms", level: 75, iconName: "GitMerge" },
  { name: "VS Code Editor", category: "Tools & Platforms", level: 85, iconName: "SquareCode" },
  { name: "C++ & DSA", category: "Future Goals", level: 50, iconName: "BookOpen" },
  { name: "AI & Machine Learning", category: "Future Goals", level: 40, iconName: "BrainCircuit" },
];

export const PROJECTS: Project[] = [
  {
    id: "portfolio",
    title: "Student Portfolio Website",
    description: "A professional and responsive personal showcase built using React, Tailwind CSS, and Framer Motion. Features custom stateful tab navigation, skill ratings, interactive project highlights, and a client-validated contact system.",
    tags: ["React", "Tailwind CSS", "Motion", "TypeScript"],
    category: "web",
    liveUrl: "#",
    githubUrl: "https://github.com",
  },
  {
    id: "restaurant",
    title: "Simple Restaurant Webpage",
    description: "A delightful single-page eatery showcase designed with structured HTML5, custom styled table layouts, inline menus, and a neat submission booking mock interface suitable for local food joints.",
    tags: ["HTML5", "CSS3", "Responsive Design"],
    category: "web",
    liveUrl: "#",
    githubUrl: "https://github.com",
  },
  {
    id: "blog",
    title: "Tech & Media Blog Page",
    description: "A content-driven editorial layout constructed with custom Typography, responsive grids, and clean scroll anchors. Demonstrates clean web semantics and styled media galleries.",
    tags: ["HTML5", "CSS3", "Typography"],
    category: "web",
    liveUrl: "#",
    githubUrl: "https://github.com",
  },
];

export const EDUCATION_ITEMS: Education[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "KLH (Koneru Lakshmaiah Education Foundation), Hyderabad",
    year: "2024 - 2028 (Expected)",
    score: "CGPA: 8.9 / 10.0 (Ongoing)",
  },
  {
    degree: "Senior Secondary Education (Class XII)",
    institution: "Sri Chaitanya Junior College, Hyderabad",
    year: "2022 - 2024",
    score: "Percentage: 96%",
  },
];
