/**
 * portfolioData.js
 * Single source of truth for all static content in the portfolio.
 * Import from this file in any section that needs data.
 */

// ─── PERSONAL INFO ────────────────────────────────────────────────────────────
export const personalInfo = {
  name: "Vinay Kumar",
  role: "Full Stack Web Developer (MERN)",
  tagline:
    "Full Stack Web Developer (MERN) focused on building scalable, high-performance web applications and intuitive digital experiences.",
  email: "vinayparjapati1299@gmail.com",
  phone: "+91 9289078008",
  leetcode: "https://leetcode.com/u/VINAYYKUMAR/",
};

// ─── SOCIAL LINKS ─────────────────────────────────────────────────────────────
export const socialLinks = [
  { label: "GitHub",    href: "https://github.com/vinay-kumar2" },
  { label: "LinkedIn",  href: "https://linkedin.com/in/vinaykumarr1" },
  { label: "Instagram", href: "https://instagram.com/vinaybariwal13" },
  { label: "Twitter",   href: "https://twitter.com/Vinaybariwal" },
];

// ─── SKILLS ───────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C++", "Java", "Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express", "MongoDB", "MySQL", "Firebase"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
  {
    title: "Core CS & Soft Skills",
    skills: ["Data Structures", "Algorithms", "Problem Solving", "Teamwork", "Communication"],
  },
];

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
export const experiences = [
  {
    role: "Web Development Intern (MERN Stack)",
    company: "Vanillakart (Subsidiary of Emvity Brushflicks Creative Hub Pvt. Ltd.)",
    duration: "September 2025 – November 2025",
    highlights: [
      "Developed and managed client web applications using MERN stack and WordPress",
      "Built and integrated RESTful APIs and responsive UI components",
      "Designed scalable frontend using React.js and optimized backend using Node.js and Express.js",
      "Improved website performance, UX, and deployment workflows",
    ],
    techStack: ["React", "Node.js", "MongoDB", "Express", "WordPress"],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: "NextGenSphere",
    subtitle: "Digital Services Platform",
    description:
      "A comprehensive digital services platform offering cutting-edge web solutions. Features email integration via Nodemailer, file uploads with Multer, smooth UI animations using Framer Motion — built on a fully scalable MERN architecture with Next.js.",
    impact: "Helps businesses establish a professional digital presence with scalable web solutions.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "Tailwind CSS", "Framer Motion", "Nodemailer", "Multer"],
    github: "https://github.com/vinay-kumar2/NextGenSphere",
    live: null,
  },
  {
    title: "Tech Tutorial Assistant",
    subtitle: "AI-Powered Chatbot",
    description:
      "An intelligent AI chatbot designed to assist developers with technical tutorials and programming guidance. Powered by Google's Gemini API with a custom prompt engineering pipeline for accurate, context-aware technical responses.",
    impact: "Streamlines developer learning by delivering instant, context-aware technical guidance.",
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "Gemini API"],
    github: "https://github.com/vinay-kumar2/TechTutorialAssistant",
    live: null,
  },
];

// ─── EDUCATION ────────────────────────────────────────────────────────────────
export const educationList = [
  {
    degree: "Bachelor of Technology (CSE)",
    institution: "Lovely Professional University, Punjab",
    status: "Currently pursuing",
    current: true,
  },
  {
    degree: "Class 12 (Intermediate)",
    institution: "Haryana Shakti Sr. Sec. School, Delhi",
    status: "Completed",
    current: false,
  },
  {
    degree: "Class 10",
    institution: "Siddhartha Public School, Delhi",
    status: "Completed",
    current: false,
  },
];

// ─── ACHIEVEMENTS ─────────────────────────────────────────────────────────────
export const achievements = [
  {
    number: "300+",
    title: "Problems Solved",
    platform: "LeetCode",
  },
  {
    number: "150+",
    title: "Day Streak",
    platform: "Consistency",
  },
  {
    number: "5+",
    title: "Badges Earned",
    platform: "Achievement",
  },
];
