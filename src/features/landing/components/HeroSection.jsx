import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Stack,
  useTheme,
  alpha,
} from "@mui/material";
import {
  ArrowForward,
  EmojiEvents,
  AutoAwesome,
  Psychology,
  Verified,
  OpenInNew,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import HeroInteractiveMockup from "./HeroInteractiveMockup";
import { HERO_STATS } from "../data/landingData.jsx";

export default function HeroSection() {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDark = theme.palette.mode === "dark";

  const handleOpenResumeStudio = () => {
    window.open("/resume-templates", "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      sx={{
        minHeight: { xs: "auto", md: "92vh" },
        display: "flex",
        alignItems: "center",
        background: isDark
          ? "linear-gradient(135deg, #070B14 0%, #0F172A 50%, #0A1120 100%)"
          : "linear-gradient(135deg, #EFF6FF 0%, #E0EDFF 50%, #FFFFFF 100%)",
        position: "relative",
        overflow: "hidden",
        pt: { xs: 12, sm: 13, md: 14 },
        pb: { xs: 7, sm: 8, md: 9 },
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      {/* Decorative Gradient Background Glows */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 350, md: 650 },
          height: { xs: 350, md: 650 },
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(0, 86, 210, 0.2) 0%, rgba(0, 0, 0, 0) 70%)"
            : "radial-gradient(circle, rgba(0, 86, 210, 0.12) 0%, rgba(0, 0, 0, 0) 70%)",
          top: "-150px",
          left: "-150px",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: { xs: 300, md: 550 },
          height: { xs: 300, md: 550 },
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(124, 58, 237, 0.18) 0%, rgba(0, 0, 0, 0) 70%)"
            : "radial-gradient(circle, rgba(124, 58, 237, 0.09) 0%, rgba(0, 0, 0, 0) 70%)",
          bottom: "-100px",
          right: "-100px",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, lg: 6 }} alignItems="center">
          {/* Left Column: Value Proposition & Hero CTAs */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ maxWidth: { xs: "100%", lg: 620 }, textAlign: { xs: "center", lg: "left" } }}>
              {/* Top Feature Pill */}
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                justifyContent={{ xs: "center", lg: "flex-start" }}
                mb={2.5}
                flexWrap="wrap"
                gap={1}
              >
                <Chip
                  icon={<AutoAwesome sx={{ fontSize: "14px !important", color: "#FFFFFF !important" }} />}
                  label="Gemini AI Integrated LMS"
                  size="small"
                  sx={{
                    fontWeight: 900,
                    fontSize: "0.74rem",
                    borderRadius: 2,
                    py: 0.4,
                    background: "linear-gradient(135deg, #0056D2 0%, #7C3AED 100%)",
                    color: "#FFFFFF",
                    boxShadow: "0 2px 10px rgba(0, 86, 210, 0.3)",
                  }}
                />
                <Chip
                  icon={<Verified sx={{ fontSize: "14px !important", color: "#059669 !important" }} />}
                  label="100% Practical & Verified"
                  size="small"
                  variant="outlined"
                  sx={{
                    fontWeight: 800,
                    fontSize: "0.74rem",
                    borderRadius: 2,
                    borderColor: alpha(theme.palette.success.main, 0.3),
                    bgcolor: isDark ? "rgba(5,150,105,0.08)" : "rgba(5,150,105,0.06)",
                    color: isDark ? "#6EE7B7" : "#059669",
                  }}
                />
              </Stack>

              {/* Main Headline */}
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 900,
                  letterSpacing: "-0.035em",
                  fontSize: { xs: "2.35rem", sm: "3.2rem", md: "3.9rem" },
                  lineHeight: 1.12,
                  mb: 2.5,
                  color: isDark ? "#FFFFFF" : "#0F172A",
                }}
              >
                Learn. Build.{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(135deg, #0056D2 0%, #7C3AED 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Showcase.
                </Box>{" "}
                Accelerate with AI.
              </Typography>

              {/* Supporting Subheading */}
              <Typography
                variant="body1"
                sx={{
                  color: isDark ? "rgba(255,255,255,0.75)" : "#475569",
                  fontSize: { xs: "1rem", sm: "1.12rem" },
                  lineHeight: 1.7,
                  mb: 4,
                  maxWidth: 560,
                  mx: { xs: "auto", lg: 0 },
                }}
              >
                The unified learning platform for developers. Master video lessons, pass strict <strong>70%+ quiz benchmarks</strong> to unlock topics, build <strong>ATS-ready resumes tailored to any Job Description with AI</strong>, and showcase deployed capstones to top recruiters.
              </Typography>

              {/* Action Buttons */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent={{ xs: "center", lg: "flex-start" }}
                mb={4.5}
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate("/login")}
                  sx={{
                    px: 3.8,
                    py: 1.45,
                    fontSize: "0.98rem",
                    fontWeight: 900,
                    borderRadius: 3,
                    background: "linear-gradient(135deg, #0056D2 0%, #003C96 100%)",
                    boxShadow: "0 8px 24px rgba(0, 86, 210, 0.35)",
                    textTransform: "none",
                    "&:hover": {
                      background: "linear-gradient(135deg, #0045A8 0%, #002D72 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 12px 30px rgba(0, 86, 210, 0.45)",
                    },
                  }}
                >
                  Get Started Free
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<AutoAwesome sx={{ color: "#7C3AED !important" }} />}
                  endIcon={<OpenInNew sx={{ fontSize: "15px !important" }} />}
                  onClick={handleOpenResumeStudio}
                  sx={{
                    px: 3,
                    py: 1.45,
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    borderRadius: 3,
                    textTransform: "none",
                    borderColor: isDark ? "rgba(124, 58, 237, 0.4)" : alpha("#7C3AED", 0.35),
                    color: isDark ? "#DDD6FE" : "#6D28D9",
                    bgcolor: isDark ? "rgba(124, 58, 237, 0.08)" : "rgba(124, 58, 237, 0.04)",
                    "&:hover": {
                      borderColor: "#7C3AED",
                      bgcolor: isDark ? "rgba(124, 58, 237, 0.15)" : "rgba(124, 58, 237, 0.08)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  AI Resume Studio (Instant Free)
                </Button>

                <Button
                  variant="text"
                  size="large"
                  onClick={() => navigate("/showcase")}
                  sx={{
                    px: 2,
                    py: 1.45,
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    borderRadius: 3,
                    textTransform: "none",
                    color: "text.secondary",
                    "&:hover": {
                      color: "primary.main",
                      bgcolor: "transparent",
                    },
                  }}
                >
                  View Showcase →
                </Button>
              </Stack>

              {/* Quick Metric Badges Grid (2x2 on Mobile, 4x1 on Desktop) */}
              <Grid container spacing={1.5}>
                {HERO_STATS.map((stat, i) => (
                  <Grid size={{ xs: 6, sm: 3 }} key={i}>
                    <Box
                      sx={{
                        p: 1.75,
                        borderRadius: 3,
                        bgcolor: isDark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.8)",
                        border: 1,
                        borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,86,210,0.1)",
                        backdropFilter: "blur(10px)",
                        textAlign: { xs: "center", lg: "left" },
                        transition: "transform 0.2s ease, border-color 0.2s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          borderColor: "primary.main",
                        },
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight={900}
                        sx={{
                          color: i === 1 || i === 2 ? "secondary.main" : "primary.main",
                          fontSize: "1.15rem",
                          lineHeight: 1.1,
                          mb: 0.3,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        variant="caption"
                        fontWeight={800}
                        sx={{ display: "block", color: "text.primary", fontSize: "0.76rem" }}
                      >
                        {stat.label}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontSize: "0.68rem", fontWeight: 500 }}
                      >
                        {stat.sub}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>

          {/* Right Column: Live Interactive Mockup Frame */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <HeroInteractiveMockup />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
