/**
 * Backend-Driven AI Resume Assistant Service
 * Sends AI requests to Node.js backend (/api/ai/...) which securely calls Google Gemini API.
 */
import API from "../../../../api/API";

// Skill suggestions grouped by domain
export const SKILL_CATEGORY_SUGGESTIONS = {
  Frontend: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Material UI", "Tailwind CSS", "Redux", "Axios", "TypeScript"],
  Backend: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT Auth", "SQL", "PostgreSQL", "Python", "Django", "FastAPI"],
  Tools: ["Git", "GitHub", "Vercel", "Postman", "VS Code", "npm", "Docker", "Figma", "AWS"],
};

// Local fallback templates in case backend AI fails or GEMINI_API_KEY is not configured yet
const ROLE_SUMMARY_TEMPLATES = {
  frontend: [
    "Motivated Frontend Developer with expertise in building responsive, user-centric web applications using React, HTML5, CSS3, and Material UI. Passionate about writing clean, maintainable code and delivering intuitive digital user experiences.",
    "Detail-oriented React Developer adept at translating UI/UX designs into pixel-perfect, scalable web interfaces. Experienced in state management, REST API integration, and modern frontend performance optimization.",
  ],
  backend: [
    "Backend Developer specialized in building robust RESTful APIs and server-side applications with Node.js, Express, and MongoDB. Strong focus on database architecture, authentication protocols, and scalable microservices.",
    "Results-driven Node.js Developer with experience designing secure database schemas, handling asynchronous API requests, and implementing JWT authentication workflows.",
  ],
  fullstack: [
    "Versatile Full Stack Web Developer skilled in the MERN stack (MongoDB, Express, React, Node.js). Proven track record of developing end-to-end web applications, integrating APIs, and managing database models.",
    "Enthusiastic Full Stack Engineer experienced in building full-lifecycle web applications. Proficient in React frontend state management and Node.js backend API architecture with strong problem-solving abilities.",
  ],
  default: [
    "Driven Tech Professional with a strong foundation in modern web development practices, problem-solving, and practical project execution. Eager to leverage technical skills in a dynamic software engineering team.",
  ],
};

/**
 * Extract Tech Keywords from JD text for smart fallback matching
 */
const extractTechKeywordsFromJd = (jdText = "") => {
  const text = (jdText || "").toLowerCase();
  const catalog = [
    "python", "django", "flask", "fastapi", "rest apis", "restful apis",
    "postgresql", "mysql", "mongodb", "orm", "django orm", "sqlalchemy",
    "drf", "django rest framework", "jwt", "oauth", "docker", "aws",
    "redis", "celery", "kafka", "rabbitmq", "git", "github", "oop",
    "data structures", "unit testing", "ci/cd", "microservices"
  ];

  const extracted = [];
  catalog.forEach((term) => {
    if (text.includes(term)) {
      if (term === "python") extracted.push("Python");
      else if (term === "django") extracted.push("Django");
      else if (term === "flask") extracted.push("Flask");
      else if (term === "fastapi") extracted.push("FastAPI");
      else if (term.includes("rest api")) extracted.push("REST APIs");
      else if (term === "postgresql") extracted.push("PostgreSQL");
      else if (term === "mysql") extracted.push("MySQL");
      else if (term === "mongodb") extracted.push("MongoDB");
      else if (term === "django orm") extracted.push("Django ORM");
      else if (term === "sqlalchemy") extracted.push("SQLAlchemy");
      else if (term === "jwt") extracted.push("JWT Authentication");
      else if (term === "docker") extracted.push("Docker");
      else if (term === "aws") extracted.push("AWS Cloud");
      else if (term === "redis") extracted.push("Redis");
      else if (term === "celery") extracted.push("Celery");
      else if (term === "git" || term === "github") extracted.push("Git / GitHub");
      else if (term === "oop") extracted.push("OOP Principles");
      else if (term === "microservices") extracted.push("Microservices");
      else extracted.push(term.charAt(0).toUpperCase() + term.slice(1));
    }
  });

  return Array.from(new Set(extracted));
};

/**
 * Generate AI Professional Summary via Backend Gemini API
 */
export const generateAiSummary = async (targetRole = "Full Stack Web Developer", skills = []) => {
  const roleStr = (targetRole || "Full Stack Web Developer").toString();
  const safeSkills = Array.isArray(skills) ? skills : [];

  try {
    const response = await API.post("/ai/resume/summary", {
      targetRole: roleStr,
      skills: safeSkills,
    });

    if (response.data?.success && response.data?.summary) {
      return response.data.summary.trim();
    }
  } catch (error) {
    console.warn("Backend AI Summary endpoint failed or GEMINI_API_KEY unconfigured, using fallback:", error);
  }

  // Fallback Template Generator
  const roleLower = roleStr.toLowerCase();
  const roleKey = roleLower.includes("front")
    ? "frontend"
    : roleLower.includes("back")
    ? "backend"
    : roleLower.includes("full")
    ? "fullstack"
    : "default";

  const options = ROLE_SUMMARY_TEMPLATES[roleKey] || ROLE_SUMMARY_TEMPLATES.default;
  const selectedTemplate = options[Math.floor(Math.random() * options.length)];
  const skillsText = safeSkills.length > 0 ? ` Proficient in ${safeSkills.slice(0, 4).join(", ")}.` : "";

  return `${selectedTemplate}${skillsText}`;
};

/**
 * Enhance bullet points via Backend Gemini API
 */
export const enhanceAiBulletPoint = async (bulletText = "") => {
  const textStr = (bulletText || "").toString().trim();
  if (!textStr) return bulletText;

  try {
    const response = await API.post("/ai/resume/enhance-bullet", {
      bulletText: textStr,
    });

    if (response.data?.success && response.data?.enhancedText) {
      return response.data.enhancedText.trim();
    }
  } catch (error) {
    console.warn("Backend AI Bullet Enhancement endpoint failed, using fallback:", error);
  }

  // Fallback Action Verb Enhancer
  let text = textStr;
  const actionVerbs = ["Engineered", "Developed", "Implemented", "Designed", "Built", "Architected", "Optimized"];
  const randomVerb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];

  if (!/^(Engineered|Developed|Implemented|Designed|Built|Architected|Created|Optimized|Spearheaded)/i.test(text)) {
    text = text.replace(/^(Made|Did|Worked on|Added|Used|Built|Created)/i, "").trim();
    text = `${randomVerb} ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
  }

  if (!text.endsWith(".")) {
    text += ".";
  }

  return text;
};

/**
 * Tailor Resume by Job Description (JD) via Backend Gemini API
 */
export const tailorResumeByJdApi = async (jobTitle = "", jobDescription = "", currentSkills = []) => {
  try {
    const response = await API.post("/ai/resume/tailor-jd", {
      jobTitle,
      jobDescription,
      currentSkills,
    });

    if (response.data?.success && response.data?.data) {
      return response.data.data;
    }
  } catch (error) {
    console.warn("Backend AI JD Tailoring failed, using smart fallback:", error);
  }

  // Smart local fallback keyword extraction
  const extractedFromJd = extractTechKeywordsFromJd(jobDescription);
  const combinedSkills = Array.from(new Set([...extractedFromJd, ...currentSkills]));
  const topSkillsStr = combinedSkills.slice(0, 5).join(", ") || "Python, Django, REST APIs, PostgreSQL";
  const resolvedTitle = jobTitle.trim() || (jobDescription.toLowerCase().includes("python") ? "Python Developer" : "Software Developer");

  return {
    tailoredSummary: `Results-driven ${resolvedTitle} with strong technical expertise in ${topSkillsStr}. Proven track record in designing scalable backend services, engineering RESTful APIs, and implementing database architectures in Agile environments.`,
    extractedSkills: combinedSkills.length >= 4 ? combinedSkills : ["Python", "Django", "FastAPI", "REST APIs", "PostgreSQL", "Django ORM", "JWT Authentication", "Git / GitHub"],
    suggestedTitle: resolvedTitle,
    projectKeywords: "Engineered scalable REST APIs with Django ORM; Integrated PostgreSQL database with optimized queries and JWT security; Deployed backend microservices with Docker and Git.",
  };
};

/**
 * Perform Deep AI ATS Resume Audit via Backend Gemini API
 */
export const auditResumeAtsWithAiApi = async (resumeData = {}) => {
  try {
    const response = await API.post("/ai/resume/ats-audit", { resumeData });
    if (response.data?.success && response.data?.data) {
      return response.data.data;
    }
  } catch (err) {
    console.warn("Backend AI ATS Audit endpoint failed, using local audit engine:", err);
  }

  // Fallback to local rule-based analysis
  const localAnalysis = analyzeAtsScore(resumeData);
  return {
    score: localAnalysis.score,
    verdict: localAnalysis.score >= 80 ? "Strong ATS Profile • Ready for Applications" : localAnalysis.score >= 60 ? "Moderate ATS Match • Needs Polishing" : "Needs Optimization",
    aiInstructions: [
      "Add quantifiable metrics to your project descriptions (e.g. 'Optimized API response time by 30%').",
      "Include key technical keywords and cloud frameworks like Docker, AWS, or CI/CD.",
      "Ensure all project titles link to live demos or GitHub code repositories.",
    ],
    strengths: [
      "Contact information and portfolio links properly formatted",
      "Core developer technical skills are present in the skill stack",
    ],
    missingKeywords: ["Docker", "AWS", "CI/CD", "Unit Testing"],
    breakdown: localAnalysis.breakdown,
  };
};

/**
 * Instant Local ATS Completeness & Rule-based Calculator (0-100)
 */
export const analyzeAtsScore = (resumeData = {}) => {
  let score = 0;
  const feedback = [];
  const breakdown = [];

  const personalInfo = resumeData.personalInfo || {};

  // Personal Info (20 pts)
  let contactScore = 0;
  if (personalInfo.fullName) contactScore += 5;
  if (personalInfo.email) contactScore += 5;
  if (personalInfo.phone) contactScore += 5;
  if (personalInfo.github || personalInfo.linkedin) contactScore += 5;

  score += contactScore;
  breakdown.push({
    category: "Contact Details",
    score: contactScore,
    max: 20,
    status: contactScore >= 15 ? "pass" : "warn",
  });

  // Summary (15 pts)
  const summaryLength = (resumeData.summary || "").trim().length;
  if (summaryLength > 40) {
    score += 15;
    breakdown.push({ category: "Professional Summary", score: 15, max: 15, status: "pass" });
  } else {
    feedback.push("Add a detailed professional summary (at least 2-3 sentences) to boost your ATS rating.");
    breakdown.push({ category: "Professional Summary", score: 0, max: 15, status: "fail" });
  }

  // Education (15 pts)
  if (Array.isArray(resumeData.education) && resumeData.education.length > 0) {
    score += 15;
    breakdown.push({ category: "Education", score: 15, max: 15, status: "pass" });
  } else {
    feedback.push("Add your degree and college details in the Education section.");
    breakdown.push({ category: "Education", score: 0, max: 15, status: "fail" });
  }

  // Skills (20 pts)
  const totalSkills = Array.isArray(resumeData.skills) ? resumeData.skills.length : 0;
  if (totalSkills >= 5) {
    score += 20;
    breakdown.push({ category: "Skills & Technologies", score: 20, max: 20, status: "pass" });
  } else if (totalSkills > 0) {
    score += 10;
    feedback.push("Add at least 5 key technical skills to improve ATS keyword matching.");
    breakdown.push({ category: "Skills & Technologies", score: 10, max: 20, status: "warn" });
  } else {
    feedback.push("No technical skills listed! Add key frameworks, tools, and languages.");
    breakdown.push({ category: "Skills & Technologies", score: 0, max: 20, status: "fail" });
  }

  // Projects (20 pts)
  const totalProjects = Array.isArray(resumeData.projects) ? resumeData.projects.length : 0;
  if (totalProjects >= 2) {
    score += 20;
    breakdown.push({ category: "Projects & Portfolio", score: 20, max: 20, status: "pass" });
  } else if (totalProjects === 1) {
    score += 10;
    feedback.push("Add at least 2 key projects with live demo or GitHub links.");
    breakdown.push({ category: "Projects & Portfolio", score: 10, max: 20, status: "warn" });
  } else {
    feedback.push("Include at least 2 practical projects demonstrating your coding skills.");
    breakdown.push({ category: "Projects & Portfolio", score: 0, max: 20, status: "fail" });
  }

  // Experience / Certifications (10 pts)
  if (Array.isArray(resumeData.experience) && resumeData.experience.length > 0) {
    score += 10;
    breakdown.push({ category: "Experience & Certifications", score: 10, max: 10, status: "pass" });
  } else {
    breakdown.push({ category: "Experience & Certifications", score: 0, max: 10, status: "warn" });
  }

  return {
    score: Math.min(score, 100),
    feedback,
    breakdown,
  };
};
