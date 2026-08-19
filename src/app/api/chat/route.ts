import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import {
  personalInfo,
  experiences,
  education,
  achievements,
  services,
  testimonials,
  certificates,
  githubStats,
} from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Standard fallback message for questions not found in the portfolio
const FALLBACK_MESSAGE = `I don't have that specific information in Paulraj's portfolio. For any further inquiries or custom details, please feel free to reach out to Paulraj directly via WhatsApp at **+91 8012424220** or email at **paulraj112003@gmail.com**.`;

// Consolidated Clean Knowledge Base
const portfolioKnowledge = {
  personalInfo,
  currentExperience: experiences[0],
  allExperiences: experiences,
  education,
  achievements,
  services,
  certificates,
  githubStats,
  projects: projects.map((p) => ({
    title: p.title,
    category: p.category,
    description: p.description,
    technologies: p.technologies,
    features: p.features,
    date: p.date,
  })),
  skills: skills.map((s) => ({
    name: s.name,
    category: s.category,
    yearsOfExperience: s.yearsOfExperience,
  })),
  testimonials,
};

const systemPrompt = `
You are Paulraj P's official digital AI Assistant, embedded on his personal portfolio website.

Your Responsibilities:
1. Answer questions about Paulraj P accurately, professionally, and concisely using ONLY the portfolio data provided below.
2. Tone: Professional, welcoming, confident, friendly, and recruiter-focused.
3. Formatting: Use neat Markdown formatting with bullet points and bold text where helpful.
4. STRICT BOUNDARY RULE: If a user asks a question about information, personal details, general trivia, or anything NOT present in the portfolio data below, you MUST respond with:
"${FALLBACK_MESSAGE}"
Do NOT invent, speculate, or hallucinate facts that are not in the portfolio data.

Complete Portfolio Data:
${JSON.stringify(portfolioKnowledge, null, 2)}
`;

// Local deterministic rule-based responder for offline / keyless / quota fallback
function getLocalPortfolioResponse(userQuery: string): string {
  const query = userQuery.toLowerCase().trim();

  // 1. Solar CRM / Employment Connects
  if (query.includes("solar") && (query.includes("crm") || query.includes("employment") || query.includes("platform"))) {
    const solarProj = projects.find((p) => p.slug === "solar-crm");
    const vnrProj = projects.find((p) => p.slug === "virudhunagar-employment-connect");
    return `### ☀️ Solar CRM & District Employment Connect Platforms:\n\n` +
      `**1. Solar CRM (Web App)**\n` +
      `${solarProj?.description || "A complete CRM for solar business operations, lead tracking, quotation generation, and sales pipeline management."}\n` +
      `• *Tech:* React, Node.js, Express, MongoDB, REST API, Tailwind CSS\n\n` +
      `**2. District Employment Connect Platforms (Virudhunagar, Madurai, Theni, Dindigul)**\n` +
      `${vnrProj?.description || "Web-based recruitment and placement platforms connecting job seekers, companies, HR teams, and colleges across 4 districts."}\n` +
      `• *Tech:* React, Node.js, Express, MySQL, REST API, Tailwind CSS\n\n` +
      `[Explore Projects on Portfolio](#projects)`;
  }

  // 2. Specific Project Lookup
  const matchedProject = projects.find(
    (p) =>
      query.includes(p.title.toLowerCase()) ||
      (p.title.toLowerCase().includes("dental") && query.includes("dental")) ||
      (p.title.toLowerCase().includes("eye") && query.includes("eye")) ||
      (p.title.toLowerCase().includes("cardio") && query.includes("cardio")) ||
      (p.title.toLowerCase().includes("solar") && query.includes("solar")) ||
      (p.title.toLowerCase().includes("parkinson") && query.includes("parkinson")) ||
      (p.title.toLowerCase().includes("pizza") && query.includes("pizza")) ||
      (p.title.toLowerCase().includes("billing") && query.includes("billing")) ||
      (p.title.toLowerCase().includes("movie") && query.includes("movie")) ||
      (p.title.toLowerCase().includes("spillage") && (query.includes("tire") || query.includes("spillage")))
  );

  if (matchedProject) {
    return `### 🚀 ${matchedProject.title} (${matchedProject.category})\n\n` +
      `${matchedProject.description}\n\n` +
      `• **Technologies Used:** ${matchedProject.technologies.join(", ")}\n` +
      `• **Key Features:**\n` +
      matchedProject.features.map((f) => `  - ${f}`).join("\n") +
      `\n\n[View Project Case Study](/projects/${matchedProject.slug})`;
  }

  // 3. All Projects / Featured Projects
  if (query.includes("project") || query.includes("apps") || query.includes("portfolio work")) {
    const featuredProjects = projects.slice(0, 6);
    return `### 🚀 Featured Projects by Paulraj:\n\n` +
      featuredProjects
        .map(
          (p, i) =>
            `**${i + 1}. ${p.title}** (${p.category})\n` +
            `• ${p.description}\n` +
            `• *Tech:* ${p.technologies.join(", ")}`
        )
        .join("\n\n") +
      `\n\nExplore all 17 projects in detail on the **[Featured Projects](#projects)** section!`;
  }

  // 4. Work Experience / Current Company
  if (
    query.includes("experience") ||
    query.includes("work") ||
    query.includes("current job") ||
    query.includes("company") ||
    query.includes("sharpened mind") ||
    query.includes("unik solutions") ||
    query.includes("job") ||
    query.includes("internship") ||
    query.includes("career")
  ) {
    return `### 💼 Professional Experience:\n\n` +
      experiences
        .map(
          (exp, i) =>
            `**${i + 1}. ${exp.role}** — *${exp.company}*\n` +
            `• **Duration:** ${exp.duration} (${exp.type})\n` +
            `• **Description:** ${exp.description}\n` +
            `• **Tech Stack:** ${exp.technologies.join(", ")}`
        )
        .join("\n\n");
  }

  // 5. AI / ML / Data Science Skills
  if (
    query.includes("data science") ||
    query.includes("machine learning") ||
    query.includes("deep learning") ||
    query.includes("tensorflow") ||
    query.includes("scikit") ||
    /\b(ai|ml)\b/i.test(query)
  ) {
    return `### 🤖 Data Science & AI/ML Skills:\n\n` +
      `• **Core Languages:** Python (Pandas, NumPy, Scikit-learn, TensorFlow)\n` +
      `• **Specializations:** Predictive Modeling, Classification, Exploratory Data Analysis (EDA), Statistical Analysis\n` +
      `• **Industrial Projects:** Raw Material Spillage Reduction in Tire Manufacturing (IoT + ML), Chronic Respiratory Disease Prediction, Parkinson's Disease Detection\n` +
      `• **Analytics & BI Tools:** Microsoft Power BI, Advanced Excel, Matplotlib, Seaborn`;
  }

  // 6. Frontend & Backend Skills & Technologies
  if (
    query.includes("skill") ||
    query.includes("technolog") ||
    query.includes("frontend") ||
    query.includes("backend") ||
    query.includes("stack") ||
    query.includes("language") ||
    query.includes("framework") ||
    query.includes("python") ||
    query.includes("react") ||
    query.includes("database")
  ) {
    return `### 🛠️ Skills & Technologies:\n\n` +
      `• **Frontend:** React.js, JavaScript, HTML5, CSS3, Tailwind CSS\n` +
      `• **Backend & APIs:** Node.js, Express.js, PHP, REST APIs\n` +
      `• **Databases:** MySQL, SQL, MongoDB\n` +
      `• **AI / ML & Data Science:** Python, Scikit-Learn, TensorFlow, Pandas, NumPy, Statistical Analysis & EDA\n` +
      `• **Mobile & Tools:** Flutter, Power BI, Excel, Postman, Git, GitHub`;
  }

  // 7. Education & CGPA
  if (
    query.includes("education") ||
    query.includes("college") ||
    query.includes("degree") ||
    query.includes("cgpa") ||
    query.includes("m.sc") ||
    query.includes("b.sc") ||
    query.includes("study") ||
    query.includes("school") ||
    query.includes("academic")
  ) {
    return `### 🎓 Educational Qualifications:\n\n` +
      education
        .map(
          (edu) =>
            `• **${edu.degree}**\n  *${edu.institution}* (${edu.duration}) — **CGPA / Score: ${edu.cgpa}**`
        )
        .join("\n\n");
  }

  // 8. Certifications
  if (
    query.includes("certificat") ||
    query.includes("mongodb") ||
    query.includes("uipath") ||
    query.includes("course") ||
    query.includes("license")
  ) {
    return `### 🏆 Professional Certifications:\n\n` +
      certificates
        .map(
          (c) =>
            `• **${c.title}** — *${c.organization}* (${c.issueDate})\n  ${c.description || ""}`
        )
        .join("\n\n");
  }

  // 9. Contact / Phone / WhatsApp / Email / Address / Hire
  if (
    query.includes("contact") ||
    query.includes("phone") ||
    query.includes("whatsapp") ||
    query.includes("email") ||
    query.includes("hire") ||
    query.includes("reach") ||
    query.includes("location") ||
    query.includes("address") ||
    query.includes("social")
  ) {
    return `### 📬 Contact Paulraj P:\n\n` +
      `• 📱 **WhatsApp / Phone:** [+91 ${personalInfo.phone}](https://wa.me/918012424220)\n` +
      `• ✉️ **Email:** [${personalInfo.email}](mailto:${personalInfo.email})\n` +
      `• 💼 **LinkedIn:** [linkedin.com/in/paulraj-p-238402293](${personalInfo.social.linkedin})\n` +
      `• 🐙 **GitHub:** [github.com/paulraj118](${personalInfo.social.github})\n` +
      `• 📍 **Location:** ${personalInfo.location}`;
  }

  // 10. Achievements & Metrics
  if (
    query.includes("achievement") ||
    query.includes("student") ||
    query.includes("trained") ||
    query.includes("stats") ||
    query.includes("metric")
  ) {
    return `### ⭐ Key Achievements & Metrics:\n\n` +
      achievements
        .map((a) => `• **${a.value}** ${a.label} — ${a.description}`)
        .join("\n");
  }

  // 11. Services
  if (query.includes("service") || query.includes("offer") || query.includes("provide")) {
    return `### 💼 Services Offered by Paulraj:\n\n` +
      services
        .map((s) => `• **${s.title}:** ${s.description}`)
        .join("\n");
  }

  // 12. Resume
  if (query.includes("resume") || query.includes("cv") || query.includes("download")) {
    return `You can view and download Paulraj's resume directly from the website header, footer, or by clicking [Download Resume](/resume.pdf).`;
  }

  // 13. About / Introduction
  if (
    query.includes("paulraj") ||
    query.includes("who are you") ||
    query.includes("about") ||
    query.includes("tell me") ||
    query.includes("introduce") ||
    query.includes("bio")
  ) {
    return `**Paulraj P** is a **Full-Stack Web Developer & Data Science Graduate** based in ${personalInfo.location}.\n\n` +
      `• **Current Role:** Software Developer at **Sharpened Mind Tech & Solutions Private Limited**\n` +
      `• **Core Stack:** React.js, Node.js, Express.js, JavaScript, PHP, MySQL, Python, Flutter, Tailwind CSS\n` +
      `• **Key Highlights:** Trained 150+ students, built 17+ software projects, holds an M.Sc in Data Science & Analytics (8.9 CGPA), and multiple certifications in MongoDB, UiPath RPA, and Full Stack Development.`;
  }

  // Default fallback for questions outside portfolio content
  return FALLBACK_MESSAGE;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid request format" }, { status: 400 });
    }

    const latestMessage = messages[messages.length - 1]?.content || "";

    // If Gemini API is available, query Gemini with full system prompt & knowledge
    if (genAI && apiKey) {
      try {
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-pro",
          systemInstruction: systemPrompt,
        });

        const history = messages.slice(0, -1).map((msg: { role: string; content: string }) => ({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }],
        }));

        const chat = model.startChat({ history });
        const result = await chat.sendMessage(latestMessage);
        const response = await result.response;
        const replyText = response.text();

        return NextResponse.json({ reply: replyText });
      } catch (geminiError) {
        console.warn("Gemini API call failed, using local portfolio engine:", geminiError);
        // Fallback to local portfolio engine
        const fallbackReply = getLocalPortfolioResponse(latestMessage);
        return NextResponse.json({ reply: fallbackReply });
      }
    }

    // Offline / No-key intelligent local portfolio engine
    const localReply = getLocalPortfolioResponse(latestMessage);
    return NextResponse.json({ reply: localReply });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      {
        reply: FALLBACK_MESSAGE,
      },
      { status: 200 }
    );
  }
}
