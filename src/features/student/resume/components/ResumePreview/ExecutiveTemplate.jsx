import React from "react";
import { Box, Typography, Stack } from "@mui/material";

export default function ExecutiveTemplate({ data }) {
  const { personalInfo = {}, summary = "", education = [], skills = [], projects = [], experience = [] } = data;

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#FFFFFF",
        color: "#1E293B",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        fontSize: "12.5px",
        lineHeight: 1.5,
        boxSizing: "border-box",
      }}
    >
      {/* Executive Navy Header Banner */}
      <Box sx={{ bgcolor: "#1E3A8A", color: "#FFFFFF", p: "12mm 10mm", textAlign: "center" }}>
        <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: "0.08em", fontSize: "24px", mb: 0.5, color: "#FFFFFF", fontFamily: "'Georgia', serif" }}>
          {personalInfo.fullName || "Your Full Name"}
        </Typography>

        <Typography variant="subtitle1" sx={{ fontWeight: 400, color: "#93C5FD", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.15em", mb: 1.5 }}>
          {personalInfo.title || "Full Stack Web Developer"}
        </Typography>

        <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={2} sx={{ fontSize: "11px", color: "#E0E7FF", fontFamily: "sans-serif" }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.github && <span>• {personalInfo.github}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
        </Stack>
      </Box>

      {/* Main Document Body */}
      <Box sx={{ p: "10mm 12mm" }}>
        {/* Executive Summary */}
        {summary && (
          <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#1E3A8A", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.1em", borderBottom: "2px solid #1E3A8A", pb: 0.25, mb: 1, fontFamily: "sans-serif" }}>
              Executive Summary
            </Typography>
            <Typography variant="body2" sx={{ color: "#334155", fontSize: "12px", lineHeight: 1.6, fontStyle: "italic" }}>
              "{summary}"
            </Typography>
          </Box>
        )}

        {/* Technical Competencies */}
        {skills.length > 0 && (
          <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#1E3A8A", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.1em", borderBottom: "2px solid #1E3A8A", pb: 0.25, mb: 1, fontFamily: "sans-serif" }}>
              Core Technical Competencies
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
              {skills.map((s) => (
                <Box key={s} sx={{ bgcolor: "#EFF6FF", px: 1.25, py: 0.3, borderRadius: "2px", border: "1px solid #BFDBFE", fontSize: "11px", fontWeight: 700, color: "#1E3A8A", fontFamily: "sans-serif" }}>
                  {s}
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* Professional Experience */}
        {experience.length > 0 && (
          <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#1E3A8A", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.1em", borderBottom: "2px solid #1E3A8A", pb: 0.25, mb: 1.5, fontFamily: "sans-serif" }}>
              Professional Experience
            </Typography>

            <Stack spacing={2}>
              {experience.map((exp) => (
                <Box key={exp.id} sx={{ pageBreakInside: "avoid" }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "13px" }}>
                      {exp.role} | <span style={{ color: "#1E3A8A", fontWeight: 800 }}>{exp.company}</span>
                    </Typography>
                    {exp.duration && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontFamily: "sans-serif", fontSize: "11px" }}>{exp.duration}</Typography>}
                  </Stack>

                  {exp.description && (
                    <Typography variant="body2" sx={{ fontSize: "12px", color: "#334155", mt: 0.4, lineHeight: 1.5 }}>
                      • {exp.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        {/* Featured Projects */}
        {projects.length > 0 && (
          <Box className="resume-section" sx={{ mb: 2.5, pageBreakInside: "avoid" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#1E3A8A", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.1em", borderBottom: "2px solid #1E3A8A", pb: 0.25, mb: 1.5, fontFamily: "sans-serif" }}>
              Key Technical Projects
            </Typography>

            <Stack spacing={1.75}>
              {projects.map((proj) => (
                <Box key={proj.id} sx={{ pageBreakInside: "avoid" }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "13px" }}>
                    {proj.title}{" "}
                    {proj.techStack && (
                      <Typography component="span" sx={{ fontSize: "11px", color: "#1E3A8A", fontWeight: 600, fontFamily: "sans-serif" }}>
                        ({proj.techStack})
                      </Typography>
                    )}
                  </Typography>

                  {proj.description && (
                    <Typography variant="body2" sx={{ fontSize: "12px", color: "#334155", mt: 0.3, lineHeight: 1.5 }}>
                      • {proj.description}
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
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#1E3A8A", textTransform: "uppercase", fontSize: "12px", letterSpacing: "0.1em", borderBottom: "2px solid #1E3A8A", pb: 0.25, mb: 1, fontFamily: "sans-serif" }}>
              Academic Background
            </Typography>

            <Stack spacing={1.25}>
              {education.map((edu) => (
                <Box key={edu.id} sx={{ pageBreakInside: "avoid" }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "12.5px" }}>
                      {edu.degree} — <span style={{ color: "#475569" }}>{edu.institution}</span>
                    </Typography>
                    {edu.year && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontFamily: "sans-serif", fontSize: "11px" }}>{edu.year}</Typography>}
                  </Stack>
                  {edu.gpa && <Typography variant="caption" sx={{ color: "#1E3A8A", fontWeight: 700, fontFamily: "sans-serif", fontSize: "11px", display: "block" }}>{edu.gpa}</Typography>}
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Box>
    </Box>
  );
}
