import React from "react";
import {
  VideoLibrary,
  Quiz,
  Assignment,
  EmojiEvents,
  BarChart,
  SupportAgent,
  Person,
  SupervisorAccount,
  AdminPanelSettings,
  Description,
  Psychology,
  AutoAwesome,
  PictureAsPdf,
  CheckCircle,
  Speed,
} from "@mui/icons-material";

export const HERO_STATS = [
  { label: "Quiz Benchmark", value: "70%+", sub: "Topic Unlock Required" },
  { label: "AI Resume Studio", value: "5 Templates", sub: "100% ATS Optimized" },
  { label: "AI JD Tailor", value: "1-Click", sub: "Gemini Precision Match" },
  { label: "Practical Tasks", value: "100%", sub: "GitHub & Vercel Links" },
];

export const CORE_FEATURES = [
  {
    icon: <Psychology sx={{ fontSize: 28 }} />,
    title: "AI Job Description (JD) Tailor",
    desc: "Paste any target Job Description and Google Gemini AI automatically extracts key frameworks, refines your summary, and tailors project bullet points for ATS compliance.",
    color: "#7C3AED",
    badge: "AI Powered",
  },
  {
    icon: <Description sx={{ fontSize: 28 }} />,
    title: "AI ATS Resume Studio & Realtime PDF",
    desc: "Choose from 5 recruiter-approved templates with real-time native PDF preview, instant ATS compatibility audit, and AI optimization instructions.",
    color: "#0056D2",
    badge: "New Feature",
  },
  {
    icon: <Quiz sx={{ fontSize: 28 }} />,
    title: "Sequential Quiz Benchmarks",
    desc: "Automated MCQ assessments requiring a strict 70%+ score threshold to unlock advanced course topics and prevent skipping.",
    color: "#059669",
  },
  {
    icon: <Assignment sx={{ fontSize: 28 }} />,
    title: "Real Project Submissions",
    desc: "Trainer-assigned practical tasks. Submit your Git repositories and live cloud deployments directly for evaluation.",
    color: "#D97706",
  },
  {
    icon: <EmojiEvents sx={{ fontSize: 28 }} />,
    title: "Public Student Showcase",
    desc: "Top-rated student capstone projects are featured live on our public portfolio for recruiters, hiring managers, and peers.",
    color: "#0284C7",
  },
  {
    icon: <SupportAgent sx={{ fontSize: 28 }} />,
    title: "Trainer Grading & Feedback",
    desc: "Direct trainer evaluation, code reviews, personalized feedback comments, and automated Excel/Sheets task importing.",
    color: "#DC2626",
  },
];

export const AI_RESUME_STUDIO_HIGHLIGHTS = [
  {
    icon: <Psychology sx={{ fontSize: 24, color: "#7C3AED" }} />,
    title: "AI Job Description (JD) Tailoring Engine",
    desc: "Paste any frontend, backend, or full-stack JD (e.g. Python, Django, React, AWS). Gemini AI extracts technical frameworks, generates custom summary sentences, and aligns your project bullet points.",
  },
  {
    icon: <AutoAwesome sx={{ fontSize: 24, color: "#0056D2" }} />,
    title: "Live Gemini AI ATS Audit (0 - 100)",
    desc: "Run deep ATS scans to detect strengths, identify missing keywords, and receive step-by-step AI instructions to achieve a 95+ recruiter match score.",
  },
  {
    icon: <PictureAsPdf sx={{ fontSize: 24, color: "#DC2626" }} />,
    title: "Real-Time Embedded Native PDF Studio",
    desc: "Edit your resume on the left while the right-hand panel renders the authentic binary PDF document in real-time with native print, zoom, and download.",
  },
  {
    icon: <Speed sx={{ fontSize: 24, color: "#059669" }} />,
    title: "5 Recruiter-Approved Resume Templates",
    desc: "Switch instantly between Classic Single Column, Modern 2-Column Sidebar, Minimalist Tech Stack, Executive Corporate, and Creative Developer templates.",
  },
];

export const ROLE_WORKFLOWS = [
  {
    icon: <Person sx={{ fontSize: 32 }} />,
    role: "Student Portal",
    badge: "Learn & Build",
    color: "#0056D2",
    highlights: [
      "Watch topic video lessons on demand",
      "Pass 70%+ quiz benchmarks to unlock topics",
      "Build ATS resumes & tailor to target JDs with AI",
      "Submit GitHub & Vercel project URLs to Showcase",
    ],
  },
  {
    icon: <SupervisorAccount sx={{ fontSize: 32 }} />,
    role: "Trainer Dashboard",
    badge: "Teach & Grade",
    color: "#7C3AED",
    highlights: [
      "Assign custom submission forms & tasks",
      "Import tasks directly via Excel or Google Sheets",
      "Grade student submissions with feedback",
      "Approve top projects for the Public Showcase",
    ],
  },
  {
    icon: <AdminPanelSettings sx={{ fontSize: 32 }} />,
    role: "Admin Control",
    badge: "Moderate & Manage",
    color: "#059669",
    highlights: [
      "Manage courses, topics, and batches",
      "Moderate student project showcase items",
      "Track system activity & user accounts",
      "Configure platform-wide settings",
    ],
  },
];

export const FOOTER_LINKS = {
  platform: [
    { label: "All Courses", path: "/courses" },
    { label: "Public Showcase", path: "/showcase" },
    { label: "AI Resume Studio", path: "/resume-templates" },
    { label: "Online Compiler", path: "/student/coding-practice" },
  ],
  roles: [
    { label: "Student Login", path: "/login" },
    { label: "Trainer Portal", path: "/login" },
    { label: "Admin Access", path: "/login" },
    { label: "Register Account", path: "/register" },
  ],
  company: [
    { label: "About Chaduvuko", path: "/about" },
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms of Service", path: "/terms" },
    { label: "Help & Support", path: "/contact" },
  ],
};
