import { useState, useEffect } from "react";
import API from "../../../../api/API";

const LOCAL_STORAGE_KEY = "chaduvuko_student_resume_draft";
const API_KEY_STORAGE_KEY = "chaduvuko_gemini_api_key";

const INITIAL_STATE = {
  personalInfo: {
    fullName: "",
    title: "Full Stack Web Developer",
    email: "",
    phone: "",
    location: "Hyderabad, India",
    github: "",
    linkedin: "",
    portfolio: "",
  },
  summary:
    "Motivated Full Stack Web Developer skilled in React.js, Node.js, Express, and MongoDB. Passionate about building responsive web applications and solving real-world software problems.",
  education: [
    {
      id: "edu-1",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "JNTU Hyderabad",
      location: "Hyderabad",
      year: "2021 - 2025",
      gpa: "8.2 CGPA",
    },
  ],
  skills: [
    "JavaScript (ES6+)",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "HTML5 / CSS3",
    "Material UI",
    "Git / GitHub",
    "REST APIs",
  ],
  projects: [
    {
      id: "proj-1",
      title: "Chaduvuko LMS Platform",
      techStack: "React, Node.js, Express, MongoDB, Material UI",
      githubUrl: "https://github.com/user/lms-platform",
      liveUrl: "https://chaduvuko.vercel.app",
      description:
        "Engineered an interactive Learning Management System featuring automated quiz benchmarks, task submissions, public showcase portfolio, and role-based access control.",
    },
  ],
  experience: [
    {
      id: "exp-1",
      role: "Web Development Intern",
      company: "Codegnan IT Solutions",
      duration: "Jun 2024 - Present",
      description:
        "Developed responsive user interfaces with React.js, integrated RESTful APIs, and collaborated with senior engineers to optimize web application performance.",
    },
  ],
  template: "classic",
};

export default function useResumeState() {
  const [resume, setResume] = useState(() => {
    // Check URL query parameter first for immediate template selection
    let urlTemplate = null;
    try {
      if (typeof window !== "undefined" && window.location.search) {
        urlTemplate = new URLSearchParams(window.location.search).get("template");
      }
    } catch (e) {
      console.warn("Could not read URL params:", e);
    }

    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_STATE,
          ...parsed,
          template: urlTemplate || parsed.template || INITIAL_STATE.template,
        };
      }
    } catch (e) {
      console.error("Failed to parse saved resume state:", e);
    }

    return {
      ...INITIAL_STATE,
      template: urlTemplate || INITIAL_STATE.template,
    };
  });

  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    return localStorage.getItem(API_KEY_STORAGE_KEY) || "";
  });

  const [loadingLms, setLoadingLms] = useState(false);

  // Auto-save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(resume));
    } catch (e) {
      console.error("Failed to save resume draft:", e);
    }
  }, [resume]);

  const saveGeminiKey = (key) => {
    setGeminiApiKey(key);
    localStorage.setItem(API_KEY_STORAGE_KEY, key);
  };

  const updatePersonalInfo = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const setSummary = (summaryText) => {
    setResume((prev) => ({ ...prev, summary: summaryText }));
  };

  const setTemplate = (templateName) => {
    if (!templateName) return;
    setResume((prev) => ({ ...prev, template: templateName }));
  };

  const applyJdTailoredData = ({ jobTitle, summary, skills }) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        title: jobTitle || prev.personalInfo.title,
      },
      summary: summary || prev.summary,
      skills: Array.isArray(skills) && skills.length > 0 ? Array.from(new Set([...prev.skills, ...skills])) : prev.skills,
    }));
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu = {
      id: `edu-${Date.now()}`,
      degree: "Degree / Diploma",
      institution: "University / College",
      location: "City, Country",
      year: "2022 - 2026",
      gpa: "",
    };
    setResume((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (id, field, value) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeEducation = (id) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  };

  // Skills Handlers
  const addSkill = (skill) => {
    if (!skill || !skill.trim()) return;
    const trimmed = skill.trim();
    setResume((prev) => {
      if (prev.skills.includes(trimmed)) return prev;
      return { ...prev, skills: [...prev.skills, trimmed] };
    });
  };

  const removeSkill = (skill) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  // Projects Handlers
  const addProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      title: "New Software Project",
      techStack: "React, Node.js",
      githubUrl: "",
      liveUrl: "",
      description: "Designed and implemented an application with responsive UI and backend API integrations.",
    };
    setResume((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
  };

  const updateProject = (id, field, value) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeProject = (id) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  };

  // Experience Handlers
  const addExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      role: "Software Intern",
      company: "Tech Company",
      duration: "2024 - Present",
      description: "Collaborated with development team to build features and improve software quality.",
    };
    setResume((prev) => ({ ...prev, experience: [...prev.experience, newExp] }));
  };

  const updateExperience = (id, field, value) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeExperience = (id) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  };

  // Auto-fill from LMS Profile
  const autoFillFromLms = async () => {
    setLoadingLms(true);
    try {
      const res = await API.get("/student/profile");
      if (res.data?.user) {
        const u = res.data.user;
        setResume((prev) => ({
          ...prev,
          personalInfo: {
            ...prev.personalInfo,
            fullName: u.name || prev.personalInfo.fullName,
            email: u.email || prev.personalInfo.email,
            phone: u.phone || prev.personalInfo.phone,
            github: u.githubUrl || prev.personalInfo.github,
            linkedin: u.linkedinUrl || prev.personalInfo.linkedin,
          },
        }));
      }
    } catch (err) {
      console.warn("Could not auto-fill LMS student profile:", err);
    } finally {
      setLoadingLms(false);
    }
  };

  const resetResume = () => {
    setResume(INITIAL_STATE);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return {
    resume,
    geminiApiKey,
    saveGeminiKey,
    loadingLms,
    updatePersonalInfo,
    setSummary,
    setTemplate,
    applyJdTailoredData,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addExperience,
    updateExperience,
    removeExperience,
    autoFillFromLms,
    resetResume,
  };
}
