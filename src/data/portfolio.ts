import type {
  PersonalInfo,
  Experience,
  Education,
  Achievement,
  Service,
  Testimonial,
  Certificate,
  GitHubStats,
  TechStackItem,
} from "@/types";

// ─── Personal Info ───────────────────────────────────────────
export const personalInfo: PersonalInfo = {
  name: "PAULRAJ P",
  firstName: "Paulraj",
  lastName: "P",
  title: "Full-Stack Web Developer & Data Science Graduate",
  roles: [
    "Full-Stack Developer",
    "Data Science Graduate",
    "Machine Learning Enthusiast",
    "Flutter App Developer",
  ],
  description:
    "Motivated Full-Stack Web Developer and Data Science Graduate with expertise in HTML, CSS, JavaScript, PHP, MySQL, and React. Skilled in Frontend & Backend Development, Database Management, API Integration, and building Responsive Web Applications with strong problem-solving and teamwork abilities.",
  email: "paulraj112003@gmail.com",
  phone: "8012424220",
  location: "Mallanginar, Virudhunagar, Tamilnadu, India",
  website: "https://paulraj118.github.io/Portfolio/",
  avatar: "/avatar.jpg",
  resume: "/resume.pdf",
  social: {
    github: "https://github.com/paulraj118",
    linkedin: "https://www.linkedin.com/in/paulraj-p-238402293",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    email: "mailto:paulraj112003@gmail.com",
  },
};

// ─── Experience ──────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "Sharpened Mind Tech & Solutions Private Limited",
    role: "Software Developer",
    duration: "01/06/2026 – Present",
    startDate: "2026-06-01",
    endDate: "Present",
    description:
      "Currently working as a Software Developer designing, developing, and deploying full-stack web applications, CRM solutions, and custom enterprise software with robust database architectures and modern responsive user interfaces.",
    responsibilities: [
      "Architect and develop end-to-end full-stack web and enterprise software applications",
      "Design and integrate RESTful APIs, manage relational databases (MySQL), and implement secure user authentication",
      "Collaborate on specialized business solutions including Clinic Management systems, CRMs, and employment platforms",
      "Optimize application performance, lead code reviews, debugging, and continuous deployment workflows",
    ],
    achievements: [
      "Actively developing enterprise-grade software products and high-impact web applications",
      "Transitioned to Software Developer role leading end-to-end frontend and backend feature engineering",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "JavaScript",
      "PHP",
      "MySQL",
      "REST API",
      "Tailwind CSS",
      "Python",
    ],
    type: "work",
  },
  {
    id: "exp-2",
    company: "Unik Solutions",
    role: "Junior Developer Internship",
    duration: "17/02/2026 – 17/05/2026",
    startDate: "2026-02-17",
    endDate: "2026-05-17",
    description:
      "Completed a 3-month Full Stack Developer Internship with hands-on experience in developing web and cross-platform mobile applications using Flutter. Worked on frontend and backend development, REST API integration, database management, authentication, and responsive UI design.",
    responsibilities: [
      "Developed web and cross-platform mobile applications using Flutter and modern frameworks",
      "Worked on frontend and backend development, REST API integration, and database management",
      "Implemented secure user authentication systems and responsive, user-friendly UI designs",
      "Contributed to comprehensive application testing, debugging, deployment, and ongoing maintenance",
    ],
    achievements: [
      "Gained end-to-end practical experience in full stack and mobile application development",
      "Successfully integrated complex REST APIs and streamlined database management workflows",
    ],
    technologies: ["Flutter", "Dart", "JavaScript", "React.js", "Node.js", "Express.js", "REST API", "MySQL", "PHP"],
    type: "internship",
  },
  {
    id: "exp-3",
    company: "Sharpened Mind Tech & Solutions Private Limited",
    role: "Data Science Intern",
    duration: "30/12/2024 – 28/03/2025",
    startDate: "2024-12-30",
    endDate: "2025-03-28",
    description:
      "Successfully completed a 3-month Data Science Internship with hands-on development on industrial IoT and healthcare analytics projects, applying machine learning algorithms and data-driven methodologies.",
    responsibilities: [
      "Contributed to Predictive Analysis for Raw Material Spillage Reduction in Tire Manufacturing using Machine Learning and IoT",
      "Developed Chronic Respiratory Disease Prediction Analysis models using statistical techniques and classification algorithms",
      "Conducted extensive data preprocessing, exploratory data analysis (EDA), and predictive modeling using Python and Scikit-learn",
      "Demonstrated strong analytical skills, problem-solving abilities, and proficiency in data-driven methodologies",
    ],
    achievements: [
      "Successfully delivered two core predictive analytics projects in industrial IoT and healthcare domains",
      "Commended by Managing Director & CEO for dedication, enthusiasm, and strong analytical problem-solving skills",
    ],
    technologies: [
      "Python",
      "Data Science",
      "Machine Learning",
      "IoT",
      "Scikit-learn",
      "Pandas",
      "Matplotlib",
      "EDA",
    ],
    type: "internship",
  },
];

// ─── Education ───────────────────────────────────────────────
export const education: Education[] = [
  {
    id: "edu-1",
    degree: "M.Sc Data Science",
    institution: "The American College Madurai",
    duration: "2023 – 2025",
    year: "2025",
    cgpa: "8.9",
    achievements: [
      "Graduated with 8.9 CGPA specializing in Data Science and Analytics",
      "Key coursework: Machine Learning, Statistical Analysis, Big Data, and Deep Learning",
    ],
  },
  {
    id: "edu-2",
    degree: "B.Sc Physics",
    institution: "VHNSN College Virudhunagar",
    duration: "2020 – 2023",
    year: "2023",
    cgpa: "8.7",
    achievements: [
      "Graduated with 8.7 CGPA with strong foundations in analytical thinking and quantitative problem solving",
      "Excellence in computational physics and mathematical modeling",
    ],
  },
];

// ─── Achievements ────────────────────────────────────────────
export const achievements: Achievement[] = [
  {
    id: "ach-1",
    label: "Students Trained",
    value: 150,
    suffix: "+",
    icon: "GraduationCap",
    description: "Students mentored across web development & programming",
  },
  {
    id: "ach-2",
    label: "Projects Built",
    value: 5,
    suffix: "+",
    icon: "FolderGit2",
    description: "Full-Stack, Mobile, AI/ML and IoT applications",
  },
  {
    id: "ach-3",
    label: "Technologies",
    value: 15,
    suffix: "+",
    icon: "Code2",
    description: "React, Node, Python, Flutter, MySQL, Power BI, etc.",
  },
  {
    id: "ach-4",
    label: "Certifications",
    value: 3,
    suffix: "",
    icon: "Award",
    description: "MongoDB (ICT Academy), UiPath & Full Stack (TN Skills)",
  },
  {
    id: "ach-5",
    label: "M.Sc CGPA",
    value: 8.9,
    suffix: "",
    icon: "Sparkles",
    description: "M.Sc Data Science at The American College Madurai",
  },
  {
    id: "ach-6",
    label: "Code Commits",
    value: 500,
    suffix: "+",
    icon: "Briefcase",
    description: "Hands-on projects and open source contributions",
  },
];

// ─── Services ────────────────────────────────────────────────
export const services: Service[] = [
  {
    id: "svc-1",
    title: "Full-Stack Web Development",
    description:
      "Modern, responsive web applications built with React.js, Node.js, Express.js, PHP, and MySQL. Scalable architectures with seamless API integrations.",
    icon: "Globe",
    features: [
      "React.js & Modern Frontend",
      "Node.js & Express.js Backends",
      "PHP & MySQL Database Systems",
      "RESTful API Integration",
    ],
    color: "#2563EB",
  },
  {
    id: "svc-2",
    title: "Mobile App Development",
    description:
      "Cross-platform mobile applications developed using Flutter and Dart with fluid responsive UI, database connectivity, and smooth authentication flows.",
    icon: "Palette",
    features: [
      "Flutter Cross-Platform Apps",
      "Responsive & Intuitive UI/UX",
      "User Authentication & Security",
      "Real-Time Database Sync",
    ],
    color: "#02569B",
  },
  {
    id: "svc-3",
    title: "Data Science & Analytics",
    description:
      "Transforming raw data into meaningful insights through data preprocessing, exploratory data analysis (EDA), statistical analysis, and interactive dashboarding.",
    icon: "BarChart3",
    features: [
      "Power BI & Excel Dashboards",
      "Data Preprocessing & EDA",
      "Statistical Analysis",
      "Matplotlib Data Visualization",
    ],
    color: "#06B6D4",
  },
  {
    id: "svc-4",
    title: "Machine Learning & AI",
    description:
      "Predictive machine learning models including Regression, Classification, and Clustering algorithms using Scikit-learn and TensorFlow for real-world automation.",
    icon: "Brain",
    features: [
      "Regression & Classification Models",
      "Clustering & Anomaly Detection",
      "Scikit-learn & TensorFlow",
      "IoT & Predictive Analytics",
    ],
    color: "#7C3AED",
  },
];

// ─── Testimonials ────────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Internship Mentor",
    role: "Senior Engineering Lead",
    company: "Unik Solutions",
    image: "/testimonials/sarah.jpg",
    rating: 5,
    review:
      "Paulraj demonstrated excellent problem-solving skills and full-stack capabilities during his internship. He quickly grasped Flutter and API integrations, delivering high-quality responsive features.",
    type: "colleague",
  },
  {
    id: "test-2",
    name: "Academic Guide",
    role: "Professor & Head of Department",
    company: "The American College Madurai",
    image: "/testimonials/michael.jpg",
    rating: 5,
    review:
      "Paulraj's grasp of Data Science concepts and Machine Learning algorithms is top-notch. His 8.9 CGPA reflects his consistent dedication and analytical rigor.",
    type: "colleague",
  },
  {
    id: "test-3",
    name: "Project Collaborator",
    role: "Software Developer",
    company: "Madurai Tech Circle",
    image: "/testimonials/priya.jpg",
    rating: 5,
    review:
      "Working with Paulraj on software and web development projects has been great. He pays keen attention to database optimization, user authentication, and responsive UI design.",
    type: "client",
  },
];

// ─── Certificates ────────────────────────────────────────────
export const certificates: Certificate[] = [
  {
    id: "cert-1",
    title: "MongoDB",
    organization: "ICT Academy",
    issueDate: "2024",
    credentialId: "ICT-MDB-2024",
    credentialUrl: "#",
    image: "/certificates/mongodb.jpg",
    category: "Database",
    description:
      "Certified in MongoDB NoSQL database fundamentals including document modeling, CRUD operations, indexing strategies, aggregation pipelines, and database administration through ICT Academy's industry-recognized program.",
  },
  {
    id: "cert-2",
    title: "Diploma in Completion in UiPath",
    organization: "UiPath",
    issueDate: "2024",
    credentialId: "UIPATH-RPA-2024",
    credentialUrl: "#",
    image: "/certificates/scrum.jpg",
    category: "Automation / RPA",
    description:
      "Completed comprehensive Robotic Process Automation (RPA) training covering UiPath Studio, workflow design, process automation, bot development, and enterprise-grade automation solutions for business processes.",
  },
  {
    id: "cert-3",
    title: "Full Stack Web Development",
    organization: "TN Skills",
    issueDate: "2025 – 2026",
    credentialId: "TNSKILLS-FS-2026",
    credentialUrl: "#",
    image: "/certificates/meta.jpg",
    category: "Web Development",
    description:
      "Intensive Full Stack Web Development certification covering HTML, CSS, JavaScript, React.js, Node.js, Express.js, PHP, MySQL, REST API design, authentication, and end-to-end responsive web application development.",
  },
];

// ─── GitHub Stats ────────────────────────────────────────────
export const githubStats: GitHubStats = {
  repositories: 31,
  followers: 2,
  following: 5,
  stars: 0,
  contributions: 915,
  topLanguages: [
    { name: "Python", percentage: 38, color: "#3572A5" },
    { name: "JavaScript", percentage: 28, color: "#F7DF1E" },
    { name: "Dart", percentage: 16, color: "#00B4AB" },
    { name: "PHP", percentage: 10, color: "#777BB4" },
    { name: "HTML/CSS", percentage: 8, color: "#E34F26" },
  ],
  contributionGraph: generateContributionData(),
  recentActivity: [
    {
      type: "push",
      repo: "paulraj118/smart-event-booking-madurai",
      date: "Recent",
      message: "feat: Implement Flutter booking workflow and auth",
    },
    {
      type: "push",
      repo: "paulraj118/pharmacy-management-system",
      date: "Recent",
      message: "feat: Add inventory tracking & billing integration",
    },
    {
      type: "push",
      repo: "paulraj118/smart-restaurant-billing",
      date: "Recent",
      message: "feat: Complete responsive order management system",
    },
    {
      type: "push",
      repo: "paulraj118/tire-manufacturing-spillage-ml",
      date: "Recent",
      message: "feat: ML model for raw material spillage reduction",
    },
  ],
};

function generateContributionData() {
  const data: { date: string; count: number }[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const baseActivity = isWeekend ? 2 : 5;
    const count = Math.floor(Math.random() * (baseActivity + 8));
    data.push({
      date: date.toISOString().split("T")[0],
      count,
    });
  }
  return data;
}

// ─── Tech Stack ──────────────────────────────────────────────
export const techStack: TechStackItem[] = [
  { name: "Python", icon: "python", category: "AI/ML", color: "#3776AB", url: "https://python.org" },
  { name: "React", icon: "react", category: "Frontend", color: "#61DAFB", url: "https://react.dev" },
  { name: "JavaScript", icon: "javascript", category: "Frontend", color: "#F7DF1E", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "Node.js", icon: "nodejs", category: "Backend", color: "#339933", url: "https://nodejs.org" },
  { name: "Express", icon: "express", category: "Backend", color: "#000000", url: "https://expressjs.com" },
  { name: "PHP", icon: "php", category: "Backend", color: "#777BB4", url: "https://php.net" },
  { name: "MySQL", icon: "mysql", category: "Database", color: "#4479A1", url: "https://mysql.com" },
  { name: "MongoDB", icon: "mongodb", category: "Database", color: "#47A248", url: "https://mongodb.com" },
  { name: "Flutter", icon: "flutter", category: "Mobile", color: "#02569B", url: "https://flutter.dev" },
  { name: "TensorFlow", icon: "tensorflow", category: "AI/ML", color: "#FF6F00", url: "https://tensorflow.org" },
  { name: "Scikit-Learn", icon: "scikitlearn", category: "AI/ML", color: "#F7931E", url: "https://scikit-learn.org" },
  { name: "Power BI", icon: "powerbi", category: "Tools", color: "#F2C811", url: "https://powerbi.microsoft.com" },
  { name: "HTML5", icon: "html5", category: "Frontend", color: "#E34F26", url: "https://html.spec.whatwg.org" },
  { name: "CSS3", icon: "css3", category: "Frontend", color: "#1572B6", url: "https://www.w3.org/Style/CSS" },
  { name: "Git", icon: "git", category: "Tools", color: "#F05032", url: "https://git-scm.com" },
  { name: "GitHub", icon: "github", category: "Tools", color: "#181717", url: "https://github.com" },
];
