import React from "react";
import { Box, Typography, Stack } from "@mui/material";

export default function MinimalistTemplate({ data }) {
  const { personalInfo = {}, summary = "", education = [], skills = [], projects = [], experience = [] } = data;

  return (
    <Box
      sx={{
        width: "100%",
        p: "14mm 12mm",
        bgcolor: "#FFFFFF",
        color: "#0F172A",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        fontSize: "12.5px",
        lineHeight: 1.5,
        boxSizing: "border-box",
      }}
    >
      {/* Top Header */}
      <Box className="resume-section" sx={{ mb: 2.5, pb: 2, borderBottom: "2px solid #2563EB", pageBreakInside: "avoid" }}>
        <Typography variant="h4" sx={{ fontWeight: 900, color: "#0F172A", fontSize: "24px", letterSpacing: "-0.02em" }}>
          {personalInfo.fullName || "Your Full Name"}
        </Typography>

        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#2563EB", fontSize: "13px", mb: 1, textTransform: "uppercase" }}>
          {personalInfo.title || "Full Stack Web Developer"}
        </Typography>

        <Stack direction="row" flexWrap="wrap" gap={2} sx={{ fontSize: "11px", color: "#475569", fontWeight: 600 }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.github && <span>• GitHub: {personalInfo.github}</span>}
          {personalInfo.linkedin && <span>• LinkedIn: {personalInfo.linkedin}</span>}
        </Stack>
      </Box>

      {/* Summary */}
      {summary && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#2563EB", letterSpacing: "0.1em", fontSize: "11px", display: "block", mb: 0.5 }}>
            01. ABOUT & SUMMARY
          </Typography>
          <Typography variant="body2" sx={{ color: "#334155", fontSize: "12px", lineHeight: 1.6 }}>
            {summary}
          </Typography>
        </Box>
      )}

      {/* Technical Stack */}
      {skills.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#2563EB", letterSpacing: "0.1em", fontSize: "11px", display: "block", mb: 0.5 }}>
            02. SKILLS & COMPETENCIES
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
            {skills.map((s) => (
              <Box key={s} sx={{ bgcolor: "#F8FAFC", px: 1, py: 0.3, borderRadius: "4px", border: "1px solid #E2E8F0", fontSize: "11px", fontWeight: 600, color: "#0F172A", fontFamily: "monospace" }}>
                {s}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#2563EB", letterSpacing: "0.1em", fontSize: "11px", display: "block", mb: 1 }}>
            03. FEATURED PROJECTS
          </Typography>

          <Stack spacing={1.75}>
            {projects.map((proj) => (
              <Box key={proj.id} sx={{ pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "13px" }}>
                    {proj.title}
                  </Typography>
                  {proj.techStack && (
                    <Typography variant="caption" sx={{ color: "#2563EB", fontWeight: 700, fontFamily: "monospace", fontSize: "10.5px" }}>
                      [{proj.techStack}]
                    </Typography>
                  )}
                </Stack>

                {proj.description && (
                  <Typography variant="body2" sx={{ fontSize: "12px", color: "#475569", mt: 0.3, lineHeight: 1.5 }}>
                    • {proj.description}
                  </Typography>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#2563EB", letterSpacing: "0.1em", fontSize: "11px", display: "block", mb: 1 }}>
            04. WORK EXPERIENCE
          </Typography>

          <Stack spacing={1.75}>
            {experience.map((exp) => (
              <Box key={exp.id} sx={{ pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "13px" }}>
                    {exp.role} <span style={{ color: "#2563EB" }}>@ {exp.company}</span>
                  </Typography>
                  {exp.duration && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontSize: "11px" }}>{exp.duration}</Typography>}
                </Stack>

                {exp.description && (
                  <Typography variant="body2" sx={{ fontSize: "12px", color: "#475569", mt: 0.3, lineHeight: 1.5 }}>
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
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#2563EB", letterSpacing: "0.1em", fontSize: "11px", display: "block", mb: 1 }}>
            05. ACADEMIC EDUCATION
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
                {edu.gpa && <Typography variant="caption" sx={{ color: "#2563EB", fontWeight: 700, fontSize: "11px", display: "block" }}>{edu.gpa}</Typography>}
              </Box>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
