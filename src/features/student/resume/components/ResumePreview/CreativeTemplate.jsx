import React from "react";
import { Box, Typography, Stack } from "@mui/material";

export default function CreativeTemplate({ data }) {
  const { personalInfo = {}, summary = "", education = [], skills = [], projects = [], experience = [] } = data;

  return (
    <Box
      sx={{
        width: "100%",
        p: "12mm 12mm",
        bgcolor: "#FFFFFF",
        color: "#1E293B",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "12.5px",
        lineHeight: 1.5,
        boxSizing: "border-box",
      }}
    >
      {/* Top Header Card with Purple/Blue Gradient Accent */}
      <Box
        className="resume-section"
        sx={{
          p: 3,
          borderRadius: 3,
          background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)",
          color: "#FFFFFF",
          mb: 2.5,
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.15)",
          pageBreakInside: "avoid",
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 900, color: "#FFFFFF", fontSize: "22px", mb: 0.25, letterSpacing: "-0.01em" }}>
          {personalInfo.fullName || "Your Full Name"}
        </Typography>

        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#A78BFA", fontSize: "13px", mb: 1.5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          {personalInfo.title || "Full Stack Web Developer"}
        </Typography>

        <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ fontSize: "11px", color: "#E2E8F0" }}>
          {personalInfo.email && <span>📧 {personalInfo.email}</span>}
          {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo.location && <span>📍 {personalInfo.location}</span>}
          {personalInfo.github && <span>💻 {personalInfo.github}</span>}
          {personalInfo.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
        </Stack>
      </Box>

      {/* Summary */}
      {summary && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#7C3AED", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", mb: 0.5 }}>
            ⚡ Profile Summary
          </Typography>
          <Box sx={{ p: 1.5, bgcolor: "#F5F3FF", borderRadius: 2, borderLeft: "4px solid #7C3AED" }}>
            <Typography variant="body2" sx={{ color: "#334155", fontSize: "12px", lineHeight: 1.6 }}>
              {summary}
            </Typography>
          </Box>
        </Box>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#7C3AED", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", mb: 0.75 }}>
            🛠️ Technical Stack & Skills
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
            {skills.map((s) => (
              <Box
                key={s}
                sx={{
                  bgcolor: "#7C3AED",
                  color: "#FFFFFF",
                  px: 1.25,
                  py: 0.35,
                  borderRadius: "20px",
                  fontSize: "11px",
                  fontWeight: 700,
                }}
              >
                {s}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#7C3AED", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", mb: 1 }}>
            🚀 Projects & Applications
          </Typography>

          <Stack spacing={1.5}>
            {projects.map((proj) => (
              <Box key={proj.id} sx={{ p: 1.5, borderRadius: 2, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "13px" }}>
                    {proj.title}
                  </Typography>
                  {proj.techStack && (
                    <Typography variant="caption" sx={{ color: "#7C3AED", fontWeight: 700, fontSize: "11px" }}>
                      {proj.techStack}
                    </Typography>
                  )}
                </Stack>

                {proj.description && (
                  <Typography variant="body2" sx={{ fontSize: "12px", color: "#475569", mt: 0.5, lineHeight: 1.45 }}>
                    • {proj.description}
                  </Typography>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Work Experience */}
      {experience.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#7C3AED", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", mb: 1 }}>
            💼 Experience & Internships
          </Typography>

          <Stack spacing={1.5}>
            {experience.map((exp) => (
              <Box key={exp.id} sx={{ p: 1.5, borderRadius: 2, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "13px" }}>
                    {exp.role} <span style={{ color: "#7C3AED" }}>@ {exp.company}</span>
                  </Typography>
                  {exp.duration && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 700, fontSize: "11px" }}>{exp.duration}</Typography>}
                </Stack>

                {exp.description && (
                  <Typography variant="body2" sx={{ fontSize: "12px", color: "#475569", mt: 0.5, lineHeight: 1.45 }}>
                    • {exp.description}
                  </Typography>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Box className="resume-section" sx={{ pageBreakInside: "avoid" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#7C3AED", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.08em", mb: 1 }}>
            🎓 Education
          </Typography>

          <Stack spacing={1.25}>
            {education.map((edu) => (
              <Box key={edu.id} sx={{ pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "12.5px" }}>
                    {edu.degree} — <span style={{ color: "#64748B" }}>{edu.institution}</span>
                  </Typography>
                  {edu.year && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontSize: "11px" }}>{edu.year}</Typography>}
                </Stack>
                {edu.gpa && <Typography variant="caption" sx={{ color: "#7C3AED", fontWeight: 700, fontSize: "11px", display: "block" }}>{edu.gpa}</Typography>}
              </Box>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
