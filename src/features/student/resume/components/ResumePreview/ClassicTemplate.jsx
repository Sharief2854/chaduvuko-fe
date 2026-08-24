import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { Email, Phone, LocationOn, GitHub, LinkedIn, Language } from "@mui/icons-material";

export default function ClassicTemplate({ data }) {
  const { personalInfo = {}, summary = "", education = [], skills = [], projects = [], experience = [] } = data;

  return (
    <Box
      sx={{
        width: "100%",
        p: "15mm",
        bgcolor: "#FFFFFF",
        color: "#1E293B",
        fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', sans-serif",
        fontSize: "13px",
        lineHeight: 1.45,
        boxSizing: "border-box",
      }}
    >
      {/* Header Section */}
      <Box className="resume-section" sx={{ textAlign: "center", pb: 1.5, borderBottom: "2px solid #0F172A", mb: 2, pageBreakInside: "avoid" }}>
        <Typography variant="h4" sx={{ fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", color: "#0F172A", fontSize: "22px", mb: 0.25 }}>
          {personalInfo.fullName || "Your Full Name"}
        </Typography>

        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#2563EB", mb: 1, textTransform: "uppercase", fontSize: "13px" }}>
          {personalInfo.title || "Full Stack Web Developer"}
        </Typography>

        <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1.5} sx={{ fontSize: "11px", color: "#475569" }}>
          {personalInfo.email && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Email sx={{ fontSize: 13, color: "#2563EB" }} />
              {personalInfo.email}
            </Box>
          )}
          {personalInfo.phone && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Phone sx={{ fontSize: 13, color: "#2563EB" }} />
              {personalInfo.phone}
            </Box>
          )}
          {personalInfo.location && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <LocationOn sx={{ fontSize: 13, color: "#2563EB" }} />
              {personalInfo.location}
            </Box>
          )}
          {personalInfo.github && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <GitHub sx={{ fontSize: 13, color: "#2563EB" }} />
              {personalInfo.github}
            </Box>
          )}
          {personalInfo.linkedin && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <LinkedIn sx={{ fontSize: 13, color: "#2563EB" }} />
              {personalInfo.linkedin}
            </Box>
          )}
          {personalInfo.portfolio && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Language sx={{ fontSize: 13, color: "#2563EB" }} />
              {personalInfo.portfolio}
            </Box>
          )}
        </Stack>
      </Box>

      {/* Professional Summary */}
      {summary && (
        <Box className="resume-section" sx={{ mb: 2, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11px", display: "block", borderBottom: "1px solid #CBD5E1", pb: 0.2, mb: 0.75 }}>
            Professional Summary
          </Typography>
          <Typography variant="body2" sx={{ color: "#334155", textAlign: "justify", fontSize: "12px", lineHeight: 1.5 }}>
            {summary}
          </Typography>
        </Box>
      )}

      {/* Technical Skills */}
      {skills.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11px", display: "block", borderBottom: "1px solid #CBD5E1", pb: 0.2, mb: 0.75 }}>
            Technical Skills & Tools
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {skills.map((skill) => (
              <Box key={skill} sx={{ bgcolor: "#F1F5F9", px: 1, py: 0.25, borderRadius: "3px", border: "1px solid #CBD5E1", fontSize: "11px", fontWeight: 600, color: "#1E293B" }}>
                {skill}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Box className="resume-section" sx={{ mb: 2, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11px", display: "block", borderBottom: "1px solid #CBD5E1", pb: 0.2, mb: 1 }}>
            Projects & Portfolio Work
          </Typography>

          <Stack spacing={1.5}>
            {projects.map((proj) => (
              <Box key={proj.id} sx={{ pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "13px" }}>
                    {proj.title}{" "}
                    {proj.techStack && (
                      <Typography component="span" sx={{ fontSize: "11px", color: "#2563EB", fontWeight: 600 }}>
                        | {proj.techStack}
                      </Typography>
                    )}
                  </Typography>
                </Stack>

                {(proj.githubUrl || proj.liveUrl) && (
                  <Stack direction="row" spacing={2} sx={{ fontSize: "10.5px", color: "#64748B", my: 0.2 }}>
                    {proj.githubUrl && <span>Code: {proj.githubUrl}</span>}
                    {proj.liveUrl && <span>Demo: {proj.liveUrl}</span>}
                  </Stack>
                )}

                {proj.description && (
                  <Typography variant="body2" sx={{ fontSize: "12px", color: "#334155", mt: 0.25, lineHeight: 1.45 }}>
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
        <Box className="resume-section" sx={{ mb: 2, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11px", display: "block", borderBottom: "1px solid #CBD5E1", pb: 0.2, mb: 1 }}>
            Work & Internship Experience
          </Typography>

          <Stack spacing={1.5}>
            {experience.map((exp) => (
              <Box key={exp.id} sx={{ pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "13px" }}>
                    {exp.role} — <span style={{ color: "#2563EB" }}>{exp.company}</span>
                  </Typography>
                  {exp.duration && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontSize: "11px" }}>{exp.duration}</Typography>}
                </Stack>

                {exp.description && (
                  <Typography variant="body2" sx={{ fontSize: "12px", color: "#334155", mt: 0.25, lineHeight: 1.45 }}>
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
        <Box className="resume-section" sx={{ mb: 1, pageBreakInside: "avoid" }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11px", display: "block", borderBottom: "1px solid #CBD5E1", pb: 0.2, mb: 1 }}>
            Education
          </Typography>

          <Stack spacing={1.25}>
            {education.map((edu) => (
              <Box key={edu.id} sx={{ pageBreakInside: "avoid" }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0F172A", fontSize: "12px" }}>
                    {edu.degree} — <span style={{ color: "#475569" }}>{edu.institution}</span>
                  </Typography>
                  {edu.year && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontSize: "11px" }}>{edu.year}</Typography>}
                </Stack>
                {edu.gpa && <Typography variant="caption" sx={{ color: "#2563EB", fontWeight: 600, display: "block", fontSize: "11px" }}>{edu.gpa}</Typography>}
              </Box>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
