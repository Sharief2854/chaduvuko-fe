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
  AutoAwesome,
  CheckCircle,
  OpenInNew,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import HeroInteractiveMockup from "./HeroInteractiveMockup";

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
        minHeight: { xs: "auto", md: "85vh" },
        display: "flex",
        alignItems: "center",
        background: isDark
          ? "linear-gradient(180deg, #070B14 0%, #0F172A 100%)"
          : "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
        position: "relative",
        overflow: "hidden",
        pt: { xs: 12, sm: 14, md: 16 },
        pb: { xs: 7, sm: 8, md: 10 },
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      {/* Subtle Ambient Background Glow */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 300, md: 550 },
          height: { xs: 300, md: 550 },
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(0, 86, 210, 0.15) 0%, rgba(0, 0, 0, 0) 70%)"
            : "radial-gradient(circle, rgba(0, 86, 210, 0.08) 0%, rgba(0, 0, 0, 0) 70%)",
          top: "-100px",
          left: "25%",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* Left Column: Clear Value Proposition */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ maxWidth: { xs: "100%", md: 540 }, textAlign: { xs: "center", md: "left" } }}>
              {/* Feature Pill */}
              <Chip
                icon={<AutoAwesome sx={{ fontSize: "14px !important", color: "#FFFFFF !important" }} />}
                label="Next-Gen Learning Platform & AI Resume Studio"
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  borderRadius: 2,
                  mb: 2.5,
                  py: 0.3,
                  background: "linear-gradient(135deg, #0056D2 0%, #7C3AED 100%)",
                  color: "#FFFFFF",
                  boxShadow: "0 2px 8px rgba(0, 86, 210, 0.25)",
                }}
              />

              {/* Bold Headline */}
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 900,
                  letterSpacing: "-0.035em",
                  fontSize: { xs: "2.2rem", sm: "2.85rem", md: "3.4rem" },
                  lineHeight: 1.15,
                  mb: 2.5,
                  color: isDark ? "#FFFFFF" : "#0F172A",
                }}
              >
                Learn to Code. Build Real Projects.{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(135deg, #0056D2 0%, #7C3AED 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Get Hired with AI.
                </Box>
              </Typography>

              {/* Clean 2-Line Subheading */}
              <Typography
                variant="body1"
                sx={{
                  color: isDark ? "rgba(255,255,255,0.75)" : "#475569",
                  fontSize: { xs: "0.98rem", sm: "1.08rem" },
                  lineHeight: 1.7,
                  mb: 4,
                  maxWidth: 500,
                  mx: { xs: "auto", md: 0 },
                }}
              >
                Master modern software engineering through structured videos, sequential 70%+ quiz benchmarks, and a free AI ATS Resume Studio tailored to your target job.
              </Typography>

              {/* Action Buttons */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent={{ xs: "center", md: "flex-start" }}
                mb={4}
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate("/login")}
                  sx={{
                    px: 3.5,
                    py: 1.35,
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    borderRadius: 2.5,
                    background: "linear-gradient(135deg, #0056D2 0%, #003C96 100%)",
                    boxShadow: "0 6px 20px rgba(0, 86, 210, 0.3)",
                    textTransform: "none",
                    "&:hover": {
                      background: "linear-gradient(135deg, #0045A8 0%, #002D72 100%)",
                      transform: "translateY(-2px)",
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
                    py: 1.35,
                    fontSize: "0.94rem",
                    fontWeight: 800,
                    borderRadius: 2.5,
                    textTransform: "none",
                    borderColor: isDark ? "rgba(124, 58, 237, 0.4)" : alpha("#7C3AED", 0.35),
                    color: isDark ? "#DDD6FE" : "#6D28D9",
                    bgcolor: isDark ? "rgba(124, 58, 237, 0.06)" : "rgba(124, 58, 237, 0.04)",
                    "&:hover": {
                      borderColor: "#7C3AED",
                      bgcolor: isDark ? "rgba(124, 58, 237, 0.12)" : "rgba(124, 58, 237, 0.08)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  AI Resume Studio (Free)
                </Button>
              </Stack>

              {/* Minimal 3-Point Proof Checklist */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 1.5, sm: 2.5 }}
                justifyContent={{ xs: "center", md: "flex-start" }}
                alignItems="center"
                flexWrap="wrap"
                gap={1}
              >
                <Stack direction="row" spacing={0.8} alignItems="center">
                  <CheckCircle sx={{ fontSize: 16, color: "#10B981" }} />
                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    70%+ Quiz Benchmarks
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.8} alignItems="center">
                  <CheckCircle sx={{ fontSize: 16, color: "#10B981" }} />
                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    Live GitHub Capstones
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.8} alignItems="center">
                  <CheckCircle sx={{ fontSize: 16, color: "#10B981" }} />
                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    100% Free AI Resume Builder
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </Grid>

          {/* Right Column: Clean LMS Preview Card */}
          <Grid size={{ xs: 12, md: 6 }}>
            <HeroInteractiveMockup />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
