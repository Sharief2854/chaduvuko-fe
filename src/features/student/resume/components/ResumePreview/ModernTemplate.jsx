import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { Email, Phone, LocationOn, GitHub, LinkedIn, Language } from "@mui/icons-material";

export default function ModernTemplate({ data }) {
  const { personalInfo = {}, summary = "", education = [], skills = [], projects = [], experience = [] } = data;

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "297mm",
        bgcolor: "#FFFFFF",
        color: "#1E293B",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        fontSize: "12.5px",
        lineHeight: 1.45,
        display: "flex",
        boxSizing: "border-box",
      }}
    >
      {/* Left Dark Sidebar Column */}
      <Box
        sx={{
          width: "34%",
          bgcolor: "#0F172A",
          color: "#FFFFFF",
          p: "12mm 7mm",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 900, color: "#FFFFFF", fontSize: "20px", mb: 0.25, letterSpacing: "-0.01em" }}>
          {personalInfo.fullName || "Your Full Name"}
        </Typography>

        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#38BDF8", mb: 3, textTransform: "uppercase", fontSize: "11px", letterSpacing: "0.08em" }}>
          {personalInfo.title || "Full Stack Web Developer"}
        </Typography>

        {/* Contact Details */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="overline" sx={{ fontWeight: 800, color: "#94A3B8", letterSpacing: "0.1em", fontSize: "10.5px", display: "block", mb: 1, borderBottom: "1px solid #1E293B", pb: 0.25 }}>
            Contact Details
          </Typography>

          <Stack spacing={1} sx={{ fontSize: "10.5px", color: "#CBD5E1" }}>
            {personalInfo.email && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Email sx={{ fontSize: 13, color: "#38BDF8" }} />
                <span style={{ wordBreak: "break-all" }}>{personalInfo.email}</span>
              </Box>
            )}
            {personalInfo.phone && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Phone sx={{ fontSize: 13, color: "#38BDF8" }} />
                {personalInfo.phone}
              </Box>
            )}
            {personalInfo.location && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <LocationOn sx={{ fontSize: 13, color: "#38BDF8" }} />
                {personalInfo.location}
              </Box>
            )}
            {personalInfo.github && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <GitHub sx={{ fontSize: 13, color: "#38BDF8" }} />
                <span style={{ wordBreak: "break-all" }}>{personalInfo.github}</span>
              </Box>
            )}
            {personalInfo.linkedin && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <LinkedIn sx={{ fontSize: 13, color: "#38BDF8" }} />
                <span style={{ wordBreak: "break-all" }}>{personalInfo.linkedin}</span>
              </Box>
            )}
            {personalInfo.portfolio && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Language sx={{ fontSize: 13, color: "#38BDF8" }} />
                <span style={{ wordBreak: "break-all" }}>{personalInfo.portfolio}</span>
              </Box>
            )}
          </Stack>
        </Box>

        {/* Technical Skills */}
        {skills.length > 0 && (
          <Box className="resume-section" sx={{ mb: 3, pageBreakInside: "avoid" }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: "#94A3B8", letterSpacing: "0.1em", fontSize: "10.5px", display: "block", mb: 1, borderBottom: "1px solid #1E293B", pb: 0.25 }}>
              Technical Stack
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {skills.map((skill) => (
                <Box key={skill} sx={{ bgcolor: "#1E293B", px: 0.9, py: 0.3, borderRadius: "4px", border: "1px solid #334155", fontSize: "10.5px", color: "#38BDF8", fontWeight: 600 }}>
                  {skill}
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* Education */}
        {education.length > 0 && (
          <Box className="resume-section" sx={{ pageBreakInside: "avoid" }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: "#94A3B8", letterSpacing: "0.1em", fontSize: "10.5px", display: "block", mb: 1, borderBottom: "1px solid #1E293B", pb: 0.25 }}>
              Education
            </Typography>

            <Stack spacing={1.5}>
              {education.map((edu) => (
                <Box key={edu.id} sx={{ pageBreakInside: "avoid" }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#FFFFFF", fontSize: "11.5px" }}>
                    {edu.degree}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#94A3B8", display: "block", fontSize: "10.5px" }}>
                    {edu.institution}
                  </Typography>
                  {edu.year && <Typography variant="caption" sx={{ color: "#38BDF8", display: "block", fontWeight: 600, fontSize: "10.5px" }}>{edu.year}</Typography>}
                  {edu.gpa && <Typography variant="caption" sx={{ color: "#CBD5E1", display: "block", fontSize: "10.5px" }}>{edu.gpa}</Typography>}
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Box>

      {/* Right Main Content Column */}
      <Box sx={{ width: "66%", p: "12mm 9mm", boxSizing: "border-box" }}>
        {/* Professional Summary */}
        {summary && (
          <Box className="resume-section" sx={{ mb: 2.75, pageBreakInside: "avoid" }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11.5px", display: "block", borderBottom: "2px solid #0F172A", pb: 0.2, mb: 1 }}>
              Professional Profile
            </Typography>
            <Typography variant="body2" sx={{ color: "#334155", lineHeight: 1.55, fontSize: "12px", textAlign: "justify" }}>
              {summary}
            </Typography>
          </Box>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <Box className="resume-section" sx={{ mb: 2.75, pageBreakInside: "avoid" }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11.5px", display: "block", borderBottom: "2px solid #0F172A", pb: 0.2, mb: 1.25 }}>
              Featured Software Projects
            </Typography>

            <Stack spacing={1.75}>
              {projects.map((proj) => (
                <Box key={proj.id} sx={{ pageBreakInside: "avoid" }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "13px" }}>
                    {proj.title}
                  </Typography>

                  {proj.techStack && (
                    <Typography variant="caption" sx={{ color: "#0284C7", fontWeight: 700, display: "block", mb: 0.2, fontSize: "11px" }}>
                      Tech: {proj.techStack}
                    </Typography>
                  )}

                  {proj.description && (
                    <Typography variant="body2" sx={{ fontSize: "11.5px", color: "#334155", lineHeight: 1.45 }}>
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
            <Typography variant="overline" sx={{ fontWeight: 800, color: "#0F172A", letterSpacing: "0.08em", fontSize: "11.5px", display: "block", borderBottom: "2px solid #0F172A", pb: 0.2, mb: 1.25 }}>
              Work & Internship Experience
            </Typography>

            <Stack spacing={1.75}>
              {experience.map((exp) => (
                <Box key={exp.id} sx={{ pageBreakInside: "avoid" }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "13px" }}>
                      {exp.role} <span style={{ color: "#0284C7" }}>@ {exp.company}</span>
                    </Typography>
                    {exp.duration && <Typography variant="caption" sx={{ color: "#64748B", fontWeight: 600, fontSize: "11px" }}>{exp.duration}</Typography>}
                  </Stack>

                  {exp.description && (
                    <Typography variant="body2" sx={{ fontSize: "11.5px", color: "#334155", mt: 0.25, lineHeight: 1.45 }}>
                      • {exp.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Box>
    </Box>
  );
}
