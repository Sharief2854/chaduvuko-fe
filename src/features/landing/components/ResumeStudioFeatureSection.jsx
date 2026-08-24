import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  Stack,
  Avatar,
  useTheme,
  alpha,
} from "@mui/material";
import {
  AutoAwesome,
  Psychology,
  PictureAsPdf,
  ArrowForward,
  Description,
  Verified,
  OpenInNew,
} from "@mui/icons-material";
import { AI_RESUME_STUDIO_HIGHLIGHTS } from "../data/landingData.jsx";

export default function ResumeStudioFeatureSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const handleOpenStudio = () => {
    window.open("/resume-templates", "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: isDark ? "#0A0F1D" : "#F0F7FF",
        position: "relative",
        overflow: "hidden",
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      {/* Decorative Gradient Background Glows */}
      <Box
        sx={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, rgba(0,0,0,0) 70%)"
            : "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(0,0,0,0) 70%)",
          top: "-100px",
          right: "-100px",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(0, 86, 210, 0.15) 0%, rgba(0,0,0,0) 70%)"
            : "radial-gradient(circle, rgba(0, 86, 210, 0.08) 0%, rgba(0,0,0,0) 70%)",
          bottom: "-100px",
          left: "-100px",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
        <Grid container spacing={{ xs: 5, lg: 7 }} alignItems="center">
          {/* Left Column: Feature Narrative & Highlights */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ maxWidth: 620 }}>
              {/* Badge */}
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <Chip
                  icon={<Psychology sx={{ fontSize: "15px !important" }} />}
                  label="AI Job Description Tailoring"
                  size="small"
                  color="secondary"
                  sx={{
                    fontWeight: 800,
                    fontSize: "0.75rem",
                    borderRadius: 2,
                    py: 0.3,
                    background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
                    color: "#FFFFFF",
                  }}
                />
                <Chip
                  icon={<Verified sx={{ fontSize: "14px !important" }} />}
                  label="100% Free • No Login Required"
                  size="small"
                  color="success"
                  variant="outlined"
                  sx={{ fontWeight: 800, fontSize: "0.75rem", borderRadius: 2 }}
                />
              </Stack>

              {/* Main Heading */}
              <Typography
                variant="h3"
                component="h2"
                fontWeight={900}
                letterSpacing="-0.02em"
                sx={{
                  fontSize: { xs: "1.85rem", sm: "2.5rem", md: "3rem" },
                  lineHeight: 1.18,
                  mb: 2.5,
                }}
              >
                Tailor Your Resume to Any Job Description with{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(135deg, #7C3AED 0%, #0056D2 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Gemini AI
                </Box>
              </Typography>

              {/* Subheading */}
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  fontSize: { xs: "0.95rem", sm: "1.05rem" },
                  lineHeight: 1.7,
                  mb: 4,
                }}
              >
                Stop submitting generic applications. Paste any Job Description, and Google Gemini AI automatically extracts key frameworks, generates tailored summaries, and audits your ATS match score in real-time.
              </Typography>

              {/* Highlight Cards */}
              <Stack spacing={2} mb={4.5}>
                {AI_RESUME_STUDIO_HIGHLIGHTS.map((item, idx) => (
                  <Paper
                    key={idx}
                    elevation={0}
                    sx={{
                      p: 2,
                      px: 2.5,
                      borderRadius: 3,
                      bgcolor: isDark ? "#131B2E" : "#FFFFFF",
                      border: 1,
                      borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                      display: "flex",
                      gap: 2,
                      alignItems: "flex-start",
                      transition: "transform 0.2s ease, border-color 0.2s ease",
                      "&:hover": {
                        transform: "translateX(4px)",
                        borderColor: alpha(theme.palette.secondary.main, 0.4),
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: 2.5,
                        bgcolor: isDark ? "rgba(255,255,255,0.06)" : "#F1F5F9",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800} sx={{ fontSize: "0.95rem", mb: 0.3 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.84rem", lineHeight: 1.55 }}>
                        {item.desc}
                      </Typography>
                    </Box>
                  </Paper>
                ))}
              </Stack>

              {/* Action Buttons */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<OpenInNew />}
                  onClick={handleOpenStudio}
                  sx={{
                    px: 3.8,
                    py: 1.35,
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    borderRadius: 2.5,
                    textTransform: "none",
                    background: "linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)",
                    boxShadow: "0 8px 24px rgba(124, 58, 237, 0.35)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #6D28D9 0%, #4338CA 100%)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Explore 5 Resume Templates
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleOpenStudio}
                  sx={{
                    px: 3,
                    py: 1.35,
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    borderRadius: 2.5,
                    textTransform: "none",
                    borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)",
                  }}
                >
                  Direct Access (No Login)
                </Button>
              </Stack>
            </Box>
          </Grid>

          {/* Right Column: Interactive AI JD Tailor & ATS Audit Interactive Frame */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 4,
                bgcolor: isDark ? "#0F172A" : "#FFFFFF",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.15)" : "rgba(0,86,210,0.15)"}`,
                boxShadow: isDark
                  ? "0 30px 90px rgba(0,0,0,0.75)"
                  : "0 24px 60px rgba(0,86,210,0.12)",
                position: "relative",
              }}
            >
              {/* Card Top Banner: AI Tailor Simulation */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: isDark
                    ? "linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)"
                    : "linear-gradient(135deg, #F5F3FF 0%, #EFF6FF 100%)",
                  border: `1px solid ${isDark ? "rgba(124, 58, 237, 0.3)" : alpha("#7C3AED", 0.2)}`,
                  mb: 2.5,
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AutoAwesome sx={{ color: "#7C3AED", fontSize: 18 }} />
                    <Typography variant="subtitle2" fontWeight={800} color="secondary.main">
                      Target Job Description (JD) Input
                    </Typography>
                  </Stack>
                  <Chip
                    label="Gemini Live Match"
                    size="small"
                    color="secondary"
                    sx={{ height: 20, fontSize: "0.68rem", fontWeight: 800 }}
                  />
                </Stack>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: isDark ? "rgba(0,0,0,0.25)" : "#FFFFFF",
                    borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                    mb: 1.5,
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontStyle: "italic", lineHeight: 1.5 }}>
                    "Looking for a Python Developer experienced in Django, FastAPI, REST APIs, PostgreSQL, and Docker containerization..."
                  </Typography>
                </Paper>

                <Typography variant="caption" fontWeight={800} color="text.secondary" sx={{ display: "block", mb: 0.75 }}>
                  Extracted Tech Keywords & Frameworks:
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
                  {["Python", "Django ORM", "FastAPI", "PostgreSQL", "REST APIs", "JWT Auth", "Docker", "AWS"].map((kw, i) => (
                    <Chip
                      key={i}
                      label={`✓ ${kw}`}
                      size="small"
                      sx={{
                        fontSize: "0.7rem",
                        height: 22,
                        fontWeight: 700,
                        bgcolor: isDark ? "rgba(124, 58, 237, 0.2)" : "#EDE9FE",
                        color: isDark ? "#DDD6FE" : "#6D28D9",
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Score & ATS Match Card */}
              <Grid container spacing={2} mb={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      bgcolor: isDark ? "rgba(16,185,129,0.06)" : "#F0FDF4",
                      borderColor: alpha(theme.palette.success.main, 0.3),
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography variant="caption" fontWeight={800} color="success.main" textTransform="uppercase">
                        ATS Match Score
                      </Typography>
                      <Typography variant="h4" fontWeight={900} color="success.main" my={0.5}>
                        92
                        <Typography component="span" variant="body1" color="text.secondary" fontWeight={700}>
                          /100
                        </Typography>
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                      Top 10% ATS Candidate Match ✓
                    </Typography>
                  </Paper>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      bgcolor: isDark ? "#131B2E" : "#F8FAFC",
                      borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography variant="caption" fontWeight={800} color="primary" textTransform="uppercase">
                        Real-Time PDF Engine
                      </Typography>
                      <Typography variant="subtitle2" fontWeight={800} my={0.5}>
                        5 A4 Pro Templates
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <PictureAsPdf sx={{ fontSize: 16, color: "error.main" }} />
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>
                        Instant Native PDF Preview
                      </Typography>
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>

              {/* Sample Mini Resume Summary Card */}
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  bgcolor: isDark ? "rgba(255,255,255,0.03)" : "#FAFAFA",
                  borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                  <Description fontSize="small" color="primary" />
                  <Typography variant="caption" fontWeight={800}>
                    AI-Generated Tailored Summary:
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", lineHeight: 1.55 }}>
                  "Results-driven Python Developer specialized in Django, FastAPI, and PostgreSQL. Experienced in designing scalable backend REST APIs, implementing JWT authentication, and deploying containerized microservices."
                </Typography>
              </Paper>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
