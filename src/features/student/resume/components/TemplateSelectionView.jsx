import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
  Paper,
  useTheme,
  alpha,
} from "@mui/material";
import {
  CheckCircle,
  ArrowForward,
  Verified,
  Description,
  ViewSidebar,
  Code,
  AccountBalance,
  Palette,
} from "@mui/icons-material";
import ClassicTemplate from "./ResumePreview/ClassicTemplate";
import ModernTemplate from "./ResumePreview/ModernTemplate";
import MinimalistTemplate from "./ResumePreview/MinimalistTemplate";
import ExecutiveTemplate from "./ResumePreview/ExecutiveTemplate";
import CreativeTemplate from "./ResumePreview/CreativeTemplate";

const SAMPLE_RESUME_DATA = {
  personalInfo: {
    fullName: "Alex Rivera",
    title: "Full Stack Web Developer",
    email: "alex.rivera@gmail.com",
    phone: "+91 98765 43210",
    location: "Hyderabad, India",
    github: "github.com/alexrivera",
    linkedin: "linkedin.com/in/alexrivera",
    portfolio: "alexrivera.dev",
  },
  summary:
    "Results-driven Full Stack Web Developer skilled in React.js, Node.js, Express, and MongoDB. Experienced in building responsive web applications, designing RESTful APIs, and optimizing database performance in Agile sprints.",
  education: [
    {
      id: "edu-1",
      degree: "B.Tech in Computer Science",
      institution: "JNTU Hyderabad",
      location: "Hyderabad",
      year: "2021 - 2025",
      gpa: "8.5 CGPA",
    },
  ],
  skills: [
    "JavaScript (ES6+)",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Git / GitHub",
    "SQL / PostgreSQL",
    "Material UI",
  ],
  projects: [
    {
      id: "proj-1",
      title: "Chaduvuko LMS Platform",
      techStack: "React, Node.js, Express, MongoDB",
      description:
        "Engineered an interactive learning platform with automated code compiler, quiz benchmarking, and role-based access control.",
    },
    {
      id: "proj-2",
      title: "AI Resume & Portfolio Studio",
      techStack: "React, Vite, Gemini AI API",
      description:
        "Developed an ATS-compliant resume builder featuring real-time PDF generation and AI-powered job description tailoring.",
    },
  ],
  experience: [
    {
      id: "exp-1",
      role: "Web Development Intern",
      company: "Codegnan IT Solutions",
      duration: "Jun 2024 - Present",
      description:
        "Engineered responsive React UI components, integrated RESTful APIs, and collaborated with senior engineers to optimize client-side load times.",
    },
  ],
};

export const RESUME_TEMPLATES_METADATA = [
  {
    id: "classic",
    name: "Classic ATS Standard",
    subtitle: "Recruiter Standard Single Column",
    description: "The gold standard for ATS keyword parsers. Clean, highly readable, and favored by corporate recruiters.",
    badge: "100% ATS Pass Rate",
    badgeColor: "success",
    bestFor: "Software Engineers, Freshers, IT Roles",
    icon: <Description fontSize="small" />,
    component: (data) => <ClassicTemplate data={data} />,
    highlights: ["Single-column structure", "Recruiter favorite layout", "Zero formatting errors in ATS scanners"],
  },
  {
    id: "modern",
    name: "Modern 2-Column Sidebar",
    subtitle: "Navy Tech Split View",
    description: "Features a dark navy sidebar for contact & skills with a crisp white main column for projects and experience.",
    badge: "Most Popular",
    badgeColor: "primary",
    bestFor: "Full Stack Developers, Frontend Engineers",
    icon: <ViewSidebar fontSize="small" />,
    component: (data) => <ModernTemplate data={data} />,
    highlights: ["Dark navy sidebar column", "Sky blue tech highlights", "Compact high-density layout"],
  },
  {
    id: "minimalist",
    name: "Minimalist Tech Stack",
    subtitle: "Clean Monospaced Technical Design",
    description: "Engineered with subtle monospaced badges and clean numbered section dividers (01. About, 02. Skills, etc.).",
    badge: "Developer Choice",
    badgeColor: "info",
    bestFor: "Backend Devs, DevOps, Data Engineers",
    icon: <Code fontSize="small" />,
    component: (data) => <MinimalistTemplate data={data} />,
    highlights: ["Monospaced skill pills", "Numbered section index", "Clean high-contrast borders"],
  },
  {
    id: "executive",
    name: "Executive Corporate",
    subtitle: "Georgia Serif & Navy Header Banner",
    description: "A commanding layout with an executive navy header banner, formal Georgia serif typography, and elegant dividers.",
    badge: "Executive",
    badgeColor: "secondary",
    bestFor: "Senior Engineers, Tech Leads, Managers",
    icon: <AccountBalance fontSize="small" />,
    component: (data) => <ExecutiveTemplate data={data} />,
    highlights: ["Corporate navy header banner", "Georgia serif typography", "Refined formal styling"],
  },
  {
    id: "creative",
    name: "Creative Developer",
    subtitle: "Modern Purple Gradient Cards",
    description: "Eye-catching design with a dark purple gradient profile banner and rounded skill chips for modern portfolios.",
    badge: "Creative",
    badgeColor: "secondary",
    bestFor: "UI/UX Designers, Frontend & Web Developers",
    icon: <Palette fontSize="small" />,
    component: (data) => <CreativeTemplate data={data} />,
    highlights: ["Vibrant gradient header card", "Modern pill skill tags", "Interactive portfolio styling"],
  },
];

export default function TemplateSelectionView({
  selectedTemplate,
  onSelectTemplate,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box sx={{ py: { xs: 2, sm: 3 } }}>
      {/* Top Hero Banner */}
      <Box sx={{ textAlign: "center", mb: 4, maxWidth: 750, mx: "auto" }}>
        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} mb={1}>
          <Chip
            icon={<Verified sx={{ fontSize: "14px !important" }} />}
            label="ATS Optimized Templates"
            size="small"
            color="primary"
            sx={{ fontWeight: 800, fontSize: "0.75rem", borderRadius: 1.5, py: 0.2 }}
          />
        </Stack>
        <Typography variant="h4" fontWeight={900} letterSpacing="-0.02em" gutterBottom>
          Select Your Resume Template
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
          Choose a professional template below to start building. Each template renders a live A4 preview that updates in real-time. You can switch templates anytime.
        </Typography>
      </Box>

      {/* Templates Grid with Live Mini Previews */}
      <Grid container spacing={3.5} justifyContent="center">
        {RESUME_TEMPLATES_METADATA.map((tpl) => {
          const isSelected = selectedTemplate === tpl.id;
          const templateData = { ...SAMPLE_RESUME_DATA, template: tpl.id };

          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={tpl.id}>
              <Card
                elevation={0}
                onClick={() => onSelectTemplate(tpl.id)}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 3.5,
                  cursor: "pointer",
                  bgcolor: isDark ? "#131b2e" : "#FFFFFF",
                  border: `2px solid ${
                    isSelected
                      ? theme.palette.primary.main
                      : isDark
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(0,0,0,0.08)"
                  }`,
                  boxShadow: isSelected
                    ? `0 14px 36px ${alpha(theme.palette.primary.main, 0.3)}`
                    : isDark
                    ? "0 4px 20px rgba(0,0,0,0.25)"
                    : "0 4px 16px rgba(0,0,0,0.04)",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  overflow: "hidden",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: isDark
                      ? "0 16px 40px rgba(0,0,0,0.5)"
                      : "0 12px 32px rgba(0, 86, 210, 0.18)",
                    borderColor: theme.palette.primary.main,
                  },
                }}
              >
                {/* Active Selection Badge */}
                {isSelected && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 14,
                      right: 14,
                      bgcolor: "primary.main",
                      color: "#FFFFFF",
                      borderRadius: "50%",
                      width: 30,
                      height: 30,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 3,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 20 }} />
                  </Box>
                )}

                {/* Live Real Mini Document Preview Frame */}
                <Box
                  sx={{
                    height: 280,
                    bgcolor: isDark ? "#0B1120" : "#475569",
                    borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    pt: 1.5,
                  }}
                >
                  {/* Category Pill Badge */}
                  <Chip
                    label={tpl.badge}
                    size="small"
                    color={tpl.badgeColor}
                    sx={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      fontWeight: 800,
                      fontSize: "0.68rem",
                      height: 22,
                      zIndex: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                    }}
                  />

                  {/* Scaled-down Actual Live Template Document */}
                  <Paper
                    elevation={4}
                    sx={{
                      width: "210mm",
                      minHeight: "297mm",
                      transform: "scale(0.32)",
                      transformOrigin: "top center",
                      bgcolor: "#FFFFFF",
                      color: "#000000",
                      pointerEvents: "none",
                      userSelect: "none",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
                    }}
                  >
                    {tpl.component(templateData)}
                  </Paper>
                </Box>

                {/* Card Content */}
                <CardContent sx={{ p: 2.5, flex: 1, display: "flex", flexDirection: "column" }}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                    <Box sx={{ color: "primary.main", display: "flex" }}>{tpl.icon}</Box>
                    <Typography variant="h6" fontWeight={800} sx={{ fontSize: "1.05rem" }}>
                      {tpl.name}
                    </Typography>
                  </Stack>

                  <Typography variant="caption" color="primary" fontWeight={700} sx={{ display: "block", mb: 1 }}>
                    {tpl.subtitle}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.82rem", lineHeight: 1.5, mb: 2 }}>
                    {tpl.description}
                  </Typography>

                  {/* Highlights List */}
                  <Stack spacing={0.6} sx={{ mb: 2.5, mt: "auto" }}>
                    {tpl.highlights.map((hl, i) => (
                      <Typography key={i} variant="caption" color="text.secondary" sx={{ fontSize: "0.74rem", display: "flex", alignItems: "center", gap: 0.5 }}>
                        <span style={{ color: theme.palette.success.main, fontWeight: 900 }}>✓</span> {hl}
                      </Typography>
                    ))}
                  </Stack>

                  {/* Select & Use Button */}
                  <Button
                    variant={isSelected ? "contained" : "outlined"}
                    color="primary"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTemplate(tpl.id);
                    }}
                    endIcon={<ArrowForward />}
                    sx={{
                      borderRadius: 2.5,
                      fontWeight: 800,
                      textTransform: "none",
                      py: 1,
                      fontSize: "0.84rem",
                      background: isSelected
                        ? "linear-gradient(135deg, #0056D2 0%, #003C96 100%)"
                        : "transparent",
                    }}
                  >
                    {isSelected ? "Use Selected Template" : "Select & Start Building"}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
