import type { Skill } from "@/types";
import { 
  SiHtml5, SiCss, SiJavascript, SiReact,
  SiNodedotjs, SiExpress, SiPhp,
  SiMysql, SiMongodb,
  SiPython, SiPandas, SiNumpy, SiScikitlearn, SiTensorflow,
  SiGit, SiGithub, SiPostman, SiFlutter
} from "react-icons/si";
import { FaServer, FaBrain, FaFileExcel, FaChartSimple, FaChartLine, FaDatabase } from "react-icons/fa6";

export const skills: Skill[] = [
  // ─── Frontend ────────────────────────────────────────
  { name: "React.js", icon: SiReact, category: "Frontend", proficiency: 92, yearsOfExperience: 2, color: "#61DAFB" },
  { name: "JavaScript", icon: SiJavascript, category: "Frontend", proficiency: 90, yearsOfExperience: 3, color: "#F7DF1E" },
  { name: "HTML", icon: SiHtml5, category: "Frontend", proficiency: 95, yearsOfExperience: 4, color: "#E34F26" },
  { name: "CSS", icon: SiCss, category: "Frontend", proficiency: 92, yearsOfExperience: 4, color: "#1572B6" },

  // ─── Backend ─────────────────────────────────────────
  { name: "Node.js", icon: SiNodedotjs, category: "Backend", proficiency: 88, yearsOfExperience: 2, color: "#339933" },
  { name: "Express.js", icon: SiExpress, category: "Backend", proficiency: 86, yearsOfExperience: 2, color: "#000000" },
  { name: "PHP", icon: SiPhp, category: "Backend", proficiency: 85, yearsOfExperience: 3, color: "#777BB4" },
  { name: "REST API", icon: FaServer, category: "Backend", proficiency: 90, yearsOfExperience: 3, color: "#009688" },

  // ─── Database ────────────────────────────────────────
  { name: "MySQL", icon: SiMysql, category: "Database", proficiency: 90, yearsOfExperience: 3, color: "#4479A1" },
  { name: "SQL", icon: FaDatabase, category: "Database", proficiency: 90, yearsOfExperience: 3, color: "#CC292B" },
  { name: "MongoDB", icon: SiMongodb, category: "Database", proficiency: 85, yearsOfExperience: 2, color: "#47A248" },

  // ─── AI & ML & Data Science ──────────────────────────
  { name: "Python", icon: SiPython, category: "AI & ML", proficiency: 94, yearsOfExperience: 3, color: "#3776AB" },
  { name: "Scikit-Learn", icon: SiScikitlearn, category: "AI & ML", proficiency: 88, yearsOfExperience: 2, color: "#F7931E" },
  { name: "TensorFlow", icon: SiTensorflow, category: "AI & ML", proficiency: 82, yearsOfExperience: 2, color: "#FF6F00" },
  { name: "Machine Learning", icon: FaBrain, category: "AI & ML", proficiency: 90, yearsOfExperience: 2, color: "#FF4081" },
  { name: "Pandas", icon: SiPandas, category: "AI & ML", proficiency: 92, yearsOfExperience: 2, color: "#150458" },
  { name: "NumPy", icon: SiNumpy, category: "AI & ML", proficiency: 90, yearsOfExperience: 2, color: "#013243" },
  { name: "Statistical Analysis & EDA", icon: FaChartLine, category: "AI & ML", proficiency: 88, yearsOfExperience: 2, color: "#9C27B0" },

  // ─── Mobile ──────────────────────────────────────────
  { name: "Flutter", icon: SiFlutter, category: "Mobile", proficiency: 85, yearsOfExperience: 2, color: "#02569B" },

  // ─── Tools & Analytics ───────────────────────────────
  { name: "Power BI", icon: FaChartSimple, category: "Tools", proficiency: 88, yearsOfExperience: 2, color: "#F2C811" },
  { name: "Microsoft Excel", icon: FaFileExcel, category: "Tools", proficiency: 90, yearsOfExperience: 3, color: "#217346" },
  { name: "Postman", icon: SiPostman, category: "Tools", proficiency: 88, yearsOfExperience: 2, color: "#FF6C37" },
  { name: "Git", icon: SiGit, category: "Cloud & DevOps", proficiency: 90, yearsOfExperience: 3, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, category: "Cloud & DevOps", proficiency: 90, yearsOfExperience: 3, color: "#181717" },
];
